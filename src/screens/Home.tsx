import { useEffect, useState } from 'react'
import { AppShell } from '../components/AppShell'
import { Btn, Card } from '../components/Ui'
import { Durasi } from '../components/icons'
import { ACTIVITIES, ACTIVITY_EMOJI, ENERGY_META, SKILL_META, eligibleActivities } from '../data/activities'
import { bucketLabel, childBucket, monthsBetween } from '../lib/child'
import { dailyList, applyDefaults, jointPool, nextAlternative } from '../lib/recommend'
import type { Activity, Bucket, Child } from '../lib/types'
import { getActiveChildren, getDailyOffers, getHistoryFor, getLastPlayedId, getPlayedIdsLast7Days, getWeeklyPlayRecords, isoToday, pushDailyOffer, toggleActiveId, addChild } from '../store/store'
import { isActivityFree, PRO_PRICE_LABEL } from '../lib/pro'
import { useActiveChildren, useChildren, useHistory, useIsPro } from '../store/useStore'
import { PaywallModal } from '../components/PaywallModal'
import { InstallModal, isStandalone } from '../components/InstallModal'
import { ChildModal } from '../components/ChildModal'
import { bucketForMonths } from '../lib/child'

const todayPool = (isPro: boolean): { pool: Activity[]; relaxed: boolean; constrained: boolean } => {
  const active = getActiveChildren()
  if (!active.length) return { pool: [], relaxed: false, constrained: false }
  const iso = isoToday()
  const buckets = active.map((c) => childBucket(c, iso)).filter((b): b is Bucket => !!b)
  if (!buckets.length) return { pool: [], relaxed: false, constrained: false }
  const { pool: joint, relaxed } = jointPool(buckets.map((b) => eligibleActivities(b)))
  let out = joint
  if (!isPro) {
    const freePool = out.filter((a) => isActivityFree(a.id, false))
    if (freePool.length) out = freePool
  }
  let byDefaults = false
  for (const c of active) {
    const narrowed = applyDefaults(out, { duration: c.defaultDuration, items: c.items })
    if (narrowed.constrained) byDefaults = true
    out = narrowed.pool
  }
  return { pool: out, relaxed, constrained: byDefaults }
}

const pickTodayList = (isPro: boolean, activeKey: string, count = 5): Activity[] => {
  const isoNow = isoToday()
  const { pool } = todayPool(isPro)
  return dailyList({ pool, playedIds: getPlayedIdsLast7Days(isoNow), offeredIds: getDailyOffers(isoNow), isoNow, activeKey, count })
}

export const greetingForHour = (h: number): string => {
  if (h < 11) return 'Selamat pagi'
  if (h < 15) return 'Selamat siang'
  if (h < 19) return 'Selamat sore'
  return 'Selamat malam'
}

const namesLine = (active: Child[]): string => {
  const names = active.map((c) => c.name).join(' & ')
  const ages = active.map((c) => (c.birthDate ? `${monthsBetween(c.birthDate, isoToday())} bulan` : bucketLabel(c.bucket)))
  return `${names} · Umur ${[...new Set(ages)].join(', ')}`
}

export const Home = () => {
  const isPro = useIsPro()
  useHistory()
  const [paywallOpen, setPaywallOpen] = useState(false)
  const [installOpen, setInstallOpen] = useState(false)
  const children = useChildren()
  const active = useActiveChildren()
  const [overrideId, setOverrideId] = useState<string | null>(() => {
    try {
      const key = active.map((c) => c.id).sort().join(',')
      return sessionStorage.getItem('home_override_idea_' + isoToday() + '_' + key)
    } catch {
      return null
    }
  })

  const activeKey = active.map((c) => c.id).sort().join(',')
  const overrideKey = 'home_override_idea_' + isoToday() + '_' + activeKey

  useEffect(() => {
    try {
      setOverrideId(sessionStorage.getItem(overrideKey))
    } catch {}
  }, [overrideKey])

  useEffect(() => {
    try {
      const showGuide = sessionStorage.getItem('show_install_guide_after_onboarding')
      if (showGuide === 'true') {
        sessionStorage.removeItem('show_install_guide_after_onboarding')
        if (!isStandalone()) {
          setInstallOpen(true)
        }
      }

      const pickNext = sessionStorage.getItem('pick_next_play_idea')
      if (pickNext === 'true') {
        sessionStorage.removeItem('pick_next_play_idea')
        const iso = isoToday()
        const { pool: p } = todayPool(isPro)
        if (p.length) {
          const lastPlayed = getLastPlayedId()
          const next =
            nextAlternative({
              pool: p,
              playedIds: getPlayedIdsLast7Days(iso),
              offeredIds: getDailyOffers(iso),
              isoNow: iso,
              currentId: lastPlayed ?? undefined
            }) ||
            p.find((a) => a.id !== lastPlayed) ||
            p[0]
          if (next) {
            pushDailyOffer(iso, next.id)
            setOverrideId(next.id)
            try {
              sessionStorage.setItem(overrideKey, next.id)
            } catch {}
          }
        }
      }
    } catch {}
  }, [isPro])

  const [childModalOpen, setChildModalOpen] = useState(false)

  const handleSaveChild = (data: {
    name: string
    birthDate: string
    defaultDuration?: string
    items?: string[]
  }) => {
    const bucket = bucketForMonths(monthsBetween(data.birthDate, isoToday()))
    if (!bucket) return
    addChild({
      name: data.name,
      birthDate: data.birthDate,
      bucket,
      defaultDuration: data.defaultDuration,
      items: data.items
    })
    setChildModalOpen(false)
  }

  if (!active.length) {
    return (
      <AppShell active="home">
        <Card className="text-center py-8">
          <span className="text-4xl mb-2 inline-block">👶</span>
          <p className="text-lg font-black text-ink">Belum ada data si kecil.</p>
          <p className="text-xs font-bold text-ink/60 mt-1 mb-4">
            Tambahkan profil anak untuk mendapatkan rekomendasi bermain harian.
          </p>
          <Btn color="yellow" full onClick={() => setChildModalOpen(true)}>
            Tambah Anak
          </Btn>
        </Card>
        <ChildModal
          open={childModalOpen}
          child={null}
          onClose={() => setChildModalOpen(false)}
          onSave={handleSaveChild}
        />
      </AppShell>
    )
  }

  const isoNow = isoToday()
  const { pool, relaxed, constrained: byDefaults } = todayPool(isPro)
  const lastPlayedId = getLastPlayedId()
  const activeOverride = overrideId && overrideId !== lastPlayedId ? overrideId : null
  const activeIds = active.map((c) => c.id)
  const listKey = [...activeIds].sort().join(',')
  let daily = pickTodayList(isPro, listKey, 5)
  if (activeOverride) {
    const ov = ACTIVITIES.find((a) => a.id === activeOverride)
    if (ov) daily = [ov, ...daily.filter((a) => a.id !== ov.id)].slice(0, 5)
  }
  const rec = daily[0] ?? null
  const doneIds = new Set(getHistoryFor(activeIds).filter((r) => r.date === isoNow).map((r) => r.activityId))
  const doneCount = daily.filter((a) => doneIds.has(a.id)).length
  const ageBuckets = active.map((c) => childBucket(c, isoNow)).filter((b): b is Bucket => !!b)
  const ageLine = [...new Set(ageBuckets.map((b) => bucketLabel(b)))].join(', ')
  const hasAlt = daily.length
    ? !!nextAlternative({
        pool,
        playedIds: getPlayedIdsLast7Days(isoNow),
        offeredIds: getDailyOffers(isoNow),
        isoNow,
        currentId: daily[0].id
      })
    : false
  const weeklyRecords = getWeeklyPlayRecords(isoNow, activeIds)
  const weeklyMinutes = weeklyRecords.reduce((total, r) => {
    const act = ACTIVITIES.find((a) => a.id === r.activityId)
    return total + (act?.durationMin ?? 5)
  }, 0)

  const changeIdea = () => {
    if (!daily.length) return
    const ids = new Set(daily.map((a) => a.id))
    const next =
      nextAlternative({
        pool,
        playedIds: getPlayedIdsLast7Days(isoNow),
        offeredIds: [...getDailyOffers(isoNow), ...daily.map((a) => a.id)],
        isoNow,
        currentId: daily[0].id
      }) || pool.find((a) => !ids.has(a.id))
    if (next) {
      pushDailyOffer(isoNow, next.id)
      setOverrideId(next.id)
      try {
        sessionStorage.setItem(overrideKey, next.id)
      } catch {}
    }
  }

  return (
    <AppShell active="home">
      <header className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-ink/70">{greetingForHour(new Date().getHours())}, Bunda! 👋</p>
          <h1 className="text-2xl font-black text-ink tracking-tight">Main apa hari ini?</h1>
          <p className="text-sm font-extrabold text-ink/80 mt-0.5">{namesLine(active)}</p>
        </div>
        <img
          src="/img/logo.webp"
          alt="Logo Ide Main"
          className="w-12 h-12 rounded-2xl border-2 border-ink shadow-[2px_2px_0px_rgba(45,42,38,1)] object-cover shrink-0 bg-white"
          decoding="async"
          width={192}
          height={192}
        />
      </header>

      {children.length > 1 ? (
        <div className="mb-3">
          <p className="text-xs font-black uppercase tracking-wide text-ink/60 mb-2">Siapa yang main?</p>
          <div className="flex flex-wrap gap-2">
            {children.map((c) => {
              const on = active.some((a) => a.id === c.id)
              return (
                <button
                  key={c.id}
                  type="button"
                  data-child={c.id}
                  onClick={() => toggleActiveId(c.id)}
                  className={`checkin-option px-3.5 min-h-[46px] text-sm font-extrabold${on ? ' is-selected' : ''}`}
                >
                  {c.name}
                </button>
              )
            })}
          </div>
        </div>
      ) : null}

      <div id="idea-slot">
        {active.length > 1 ? (
          <p className="mb-2.5 inline-block rounded-full border-2 border-ink bg-candy-lime px-2.5 py-0.5 text-xs font-black">
            Main bersama: {active.map((a) => a.name).join(' & ')}
          </p>
        ) : null}
        {relaxed ? (
          <p className="mb-2.5 text-xs font-bold text-ink/70">
            Usia berjauhan — tidak ada yang pas untuk semuanya, ini gabungan. Dampingi sesuai umur masing-masing ya.
          </p>
        ) : null}
        <div className="card p-5 bg-white border border-border-subtle rounded-3xl shadow-[0_6px_24px_rgba(0,0,0,0.05)] card-enter">
          <p className="text-xs font-black uppercase tracking-wider text-amber-900 bg-candy-yellow/40 px-3.5 py-1.5 rounded-full inline-block">
            Aktivitas Hari Ini
          </p>
          {ageLine ? <p className="mt-2 text-sm font-bold text-ink/70">Untuk usia {ageLine}</p> : null}
          <p className="mt-1 text-sm font-extrabold text-ink">
            {doneCount} dari {daily.length} aktivitas selesai
          </p>
          {byDefaults ? (
            <span className="mt-2 inline-block text-xs font-black uppercase tracking-wider text-ink/70 bg-candy-lime/50 px-3 py-1.5 rounded-full border border-ink/10">
              Sesuai bawaan si kecil
            </span>
          ) : null}
          {daily.length ? (
            <ul className="mt-4 space-y-3">
              {daily.map((a, i) => {
                const done = doneIds.has(a.id)
                return (
                  <li
                    key={a.id}
                    data-testid={`daily-item-${a.id}`}
                    className="flex items-center gap-3 rounded-2xl border-2 border-ink bg-paper px-3 py-2.5"
                  >
                    <span className="w-7 h-7 shrink-0 rounded-full bg-white border-2 border-ink flex items-center justify-center text-sm font-black">
                      {i + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-black text-ink leading-tight truncate">{a.title}</p>
                      <p className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs font-bold text-ink/70">
                        <span className="inline-flex items-center gap-1">
                          <Durasi className="w-3.5 h-3.5" /> {a.durationMin} menit
                        </span>
                        <span>•</span>
                        <span>{SKILL_META[a.skills[0]]?.label ?? ENERGY_META[a.energy]?.label ?? a.energy}</span>
                        {done ? <span className="font-black text-emerald-800">• ✓ Selesai</span> : null}
                      </p>
                    </div>
                    <a
                      href={`#/activity/${a.id}`}
                      className="btn btn-yellow px-3.5 min-h-[44px] rounded-xl text-sm font-black shrink-0"
                    >
                      Mulai bermain →
                    </a>
                  </li>
                )
              })}
            </ul>
          ) : (
            <div className="mt-4 text-center py-6">
              <p className="text-3xl">🌙</p>
              <p className="mt-2 font-bold">Semua aktivitas sudah dimainkan akhir-akhir ini.</p>
              <p className="mt-1 text-sm text-ink/60">Istirahat sebentar — besok ada ide baru!</p>
            </div>
          )}
          <div className="mt-4 flex gap-2.5">
            <a
              href="#/library"
              className="checkin-option flex-1 text-center px-4 min-h-[48px] rounded-2xl text-sm font-extrabold flex items-center justify-center"
            >
              Lihat semua aktivitas hari ini
            </a>
            {hasAlt ? (
              <button
                type="button"
                onClick={changeIdea}
                className="checkin-option px-4 min-h-[48px] rounded-2xl text-sm font-extrabold"
              >
                Ide lain
              </button>
            ) : null}
          </div>
          <div className="my-3.5 flex items-center justify-center h-24 rounded-2xl bg-amber-50/60 border border-amber-100/60">
            <span className="emoji-kid text-5xl drop-shadow-sm">{ACTIVITY_EMOJI[rec?.id ?? ''] ?? '🧸'}</span>
          </div>
        </div>
      </div>
      <div className="card mt-4 p-4 bg-white border border-border-subtle rounded-2xl flex items-center justify-between shadow-[0_4px_16px_rgba(0,0,0,0.03)]">
        <div>
          <p className="text-[11px] font-black uppercase tracking-wider text-ink/45">Minggu ini</p>
          <p className="text-sm font-black text-ink mt-0.5 flex items-center gap-1.5">
            <span>🌱</span>
            <span>{weeklyRecords.length}× bermain</span>
            <span className="text-ink/30">•</span>
            <span className="text-ink/70 font-extrabold">{weeklyMinutes} menit</span>
          </p>
        </div>
        <a href="#/progress" className="text-xs font-black text-amber-900 bg-candy-yellow/40 hover:bg-candy-yellow/60 px-3 py-1.5 rounded-xl transition-colors">
          Lihat →
        </a>
      </div>

      {!isPro ? (
        <div className="card mt-4 p-4 bg-gradient-to-r from-amber-50 to-amber-100/60 border-2 border-amber-200 rounded-3xl flex items-center justify-between gap-3 shadow-xs">
          <div className="flex-1 min-w-0">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-900 bg-candy-yellow/60 px-2 py-0.5 rounded-full">
              PRO {PRO_PRICE_LABEL}
            </span>
            <p className="font-black text-sm text-ink mt-1">Buka Seluruh {ACTIVITIES.length} Ide Bermain</p>
            <p className="text-xs font-bold text-ink/65 mt-0.5">Sekali beli aktif selamanya tanpa langganan.</p>
          </div>
          <button
            type="button"
            onClick={() => setPaywallOpen(true)}
            className="btn btn-yellow text-xs font-black px-3.5 py-2 rounded-xl shrink-0 shadow-xs"
          >
            Upgrade
          </button>
        </div>
      ) : null}

      <PaywallModal
        open={paywallOpen}
        onClose={() => setPaywallOpen(false)}
      />

      <InstallModal
        open={installOpen}
        onClose={() => setInstallOpen(false)}
      />
    </AppShell>
  )
}
