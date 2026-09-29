import { useEffect, useState } from 'react'
import { AppShell } from '../components/AppShell'
import { Btn, Card } from '../components/Ui'
import { Durasi, Kalender, ParentChild } from '../components/icons'
import { ACTIVITIES, ACTIVITY_EMOJI, CATEGORIES, CATEGORY_META, SKILL_META, eligibleActivities } from '../data/activities'
import { bucketLabel, childBucket, monthsBetween } from '../lib/child'
import { dailyTopByCategory, applyDefaults, jointPool, nextAlternative } from '../lib/recommend'
import type { Activity, Bucket, Child } from '../lib/types'
import { compressPhoto } from '../lib/photo'
import { getActiveChildren, getDailyOffers, getHistoryFor, getLastPlayedId, getPlayedIdsLast7Days, getWeeklyPlayRecords, isoToday, pushDailyOffer, toggleActiveId, addChild, addPlayRecord, setDayPhoto, deleteDayPhoto } from '../store/store'
import { isActivityFree, PRO_PRICE_LABEL } from '../lib/pro'
import { useActiveChildren, useChildren, useDayPhoto, useHistory, useIsPro } from '../store/useStore'
import { PaywallModal } from '../components/PaywallModal'
import { InstallModal, isStandalone } from '../components/InstallModal'
import { ChildModal } from '../components/ChildModal'
import { ManualModal } from '../components/ManualModal'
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

const pickTodayTops = (isPro: boolean, activeKey: string): Record<string, Activity | null> => {
  const isoNow = isoToday()
  const { pool } = todayPool(isPro)
  return dailyTopByCategory({ pool, playedIds: getPlayedIdsLast7Days(isoNow), offeredIds: getDailyOffers(isoNow), isoNow, activeKey })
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

const dateLine = (iso: string): string =>
  new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(
    new Date(Number(iso.slice(0, 4)), Number(iso.slice(5, 7)) - 1, Number(iso.slice(8, 10)))
  )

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
  const homeIso = isoToday()
  const photo = useDayPhoto(homeIso)
  const [captionDraft, setCaptionDraft] = useState(photo?.caption ?? '')
  const [photoError, setPhotoError] = useState('')
  const [manualOpen, setManualOpen] = useState<{ open: boolean; category: 'belajar' | 'mandiri' | null }>({ open: false, category: null })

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
          <span className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-3xl border border-ink/10 bg-candy-sky">
            <ParentChild className="h-8 w-8" />
          </span>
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
  const { relaxed, constrained: byDefaults } = todayPool(isPro)
  const lastPlayedId = getLastPlayedId()
  const activeOverride = overrideId && overrideId !== lastPlayedId ? overrideId : null
  const activeIds = active.map((c) => c.id)
  const listKey = [...activeIds].sort().join(',')
  const tops = pickTodayTops(isPro, listKey)
  const overrideActivity = activeOverride ? (ACTIVITIES.find((a) => a.id === activeOverride) ?? null) : null
  const featured = overrideActivity ?? tops.bermain
  const todayRecords = getHistoryFor(activeIds).filter((r) => r.date === isoNow)
  const doneIds = new Set(todayRecords.map((r) => r.activityId))
  const manualToday = todayRecords.filter((r) => r.source === 'manual')
  const doneCount = (featured && doneIds.has(featured.id) ? 1 : 0) + manualToday.length
  const catDone = (cat: string): boolean =>
    cat === 'bermain' ? !!featured && doneIds.has(featured.id) : manualToday.some((r) => r.category === cat)
  const ageBuckets = active.map((c) => childBucket(c, isoNow)).filter((b): b is Bucket => !!b)
  const ageLine = [...new Set(ageBuckets.map((b) => bucketLabel(b)))].join(', ')
  const weeklyRecords = getWeeklyPlayRecords(isoNow, activeIds)
  const weeklyMinutes = weeklyRecords.reduce((total, r) => {
    const act = ACTIVITIES.find((a) => a.id === r.activityId)
    return total + (act?.durationMin ?? 5)
  }, 0)

  const checkFeatured = () => {
    if (!featured || doneIds.has(featured.id)) return
    addPlayRecord(featured.id, { source: 'ide', category: 'bermain' })
  }

  const onPhotoFile = (file: File | undefined) => {
    if (!file) return
    setPhotoError('')
    const reader = new FileReader()
    reader.onload = () => {
      void compressPhoto(String(reader.result ?? ''))
        .then((dataUrl) => setDayPhoto(isoNow, { dataUrl }))
        .catch(() => setPhotoError('Foto tidak bisa dibaca. Coba foto lain ya, Bunda.'))
    }
    reader.onerror = () => setPhotoError('Foto tidak bisa dibaca. Coba foto lain ya, Bunda.')
    reader.readAsDataURL(file)
  }

  const saveCaption = () => {
    if (!photo) return
    setDayPhoto(isoNow, { caption: captionDraft })
  }

  return (
    <AppShell active="home">
      <header className="mb-3 flex items-center gap-3">
        <span
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-candy-sky text-lg font-black"
        >
          {(active[0]?.name ?? 'B').charAt(0).toUpperCase()}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-black text-ink">
            {greetingForHour(new Date().getHours())}, Bunda!
          </p>
          <p className="mt-0.5 text-xs font-bold text-ink/50">{dateLine(isoToday())}</p>
        </div>
        <img
          src="/img/logo.webp"
          alt="Logo Ide Main"
          className="w-12 h-12 rounded-2xl border-2 border-ink object-cover shrink-0 bg-white"
          decoding="async"
          width={192}
          height={192}
        />
      </header>
      <div className="mb-3">
        <h1 className="text-2xl font-black text-ink tracking-tight">Main apa hari ini?</h1>
        <p className="text-sm font-extrabold text-ink/70 mt-0.5 truncate">{namesLine(active)}</p>
      </div>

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

      <div data-testid="momen-hari-ini" className="card card-enter border-border-subtle bg-white p-4 mb-4">
        <p className="text-sm font-black text-ink">Momen Hari Ini</p>
        {photo ? (
          <div className="mt-2.5">
            <img
              src={photo.dataUrl}
              alt={photo.caption ? `Momen hari ini: ${photo.caption}` : 'Momen hari ini'}
              className="w-full max-h-64 object-cover rounded-2xl border-2 border-ink"
            />
            {photo.caption ? <p className="mt-2 text-sm font-bold text-ink/80">{photo.caption}</p> : null}
            <div className="mt-2.5 flex gap-2">
              <input
                type="text"
                data-caption-input
                value={captionDraft}
                onChange={(e) => setCaptionDraft(e.target.value)}
                placeholder="Tulis caption singkat..."
                maxLength={140}
                className="input flex-1"
              />
              <button type="button" data-save-caption onClick={saveCaption} className="btn btn-yellow min-h-[44px] px-4 text-sm shrink-0">
                Simpan
              </button>
            </div>
            <div className="mt-2 flex gap-2">
              <label className="checkin-option flex-1 text-center min-h-[44px] text-sm font-extrabold flex items-center justify-center cursor-pointer">
                Ganti foto
                <input type="file" accept="image/*" data-photo-input hidden onChange={(e) => onPhotoFile(e.target.files?.[0])} />
              </label>
              <button type="button" data-del-photo onClick={() => deleteDayPhoto(isoNow)} className="checkin-option min-h-[44px] px-4 text-sm font-extrabold">
                Hapus
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-2.5">
            <label className="flex min-h-[96px] cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border-2 border-dashed border-ink/30 bg-paper px-4 text-ink/60">
              <span className="text-2xl">+</span>
              <span className="text-sm font-black">Tambah foto</span>
              <input type="file" accept="image/*" data-photo-input hidden onChange={(e) => onPhotoFile(e.target.files?.[0])} />
            </label>
            {photoError ? <p className="mt-2 text-xs font-bold text-red-600">{photoError}</p> : null}
          </div>
        )}
      </div>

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
        <div className="card card-enter border-border-subtle bg-cream-soft p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <h2 className="text-lg font-black text-ink">Aktivitas Hari Ini</h2>
              {ageLine ? <p className="mt-0.5 text-sm font-bold text-ink/60">Untuk usia {ageLine}</p> : null}
              {byDefaults ? (
                <span className="mt-2 inline-block rounded-full border border-ink/10 bg-candy-lime/50 px-3 py-1.5 text-xs font-black uppercase tracking-wider text-ink/70">
                  Sesuai bawaan si kecil
                </span>
              ) : null}
            </div>
          </div>
          <div
            data-testid="daily-progress"
            role="img"
            aria-label={`${doneCount} dari 3 aktivitas selesai`}
            className="mt-3 border-t border-border-subtle pt-3"
          >
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {CATEGORIES.map((c) => (
                <span
                  key={c}
                  className={`h-2.5 w-2.5 rounded-full border ${
                    catDone(c) ? 'border-ink bg-candy-mint' : 'border-ink/20 bg-white'
                  }`}
                />
              ))}
            </div>
            <p className="mt-1.5 text-xs font-extrabold text-ink/60">
              {doneCount} dari 3 aktivitas selesai
            </p>
          </div>
          <ul className="mt-4 space-y-3">
            <li data-testid="daily-cat-bermain" className="rounded-3xl border-2 border-ink bg-white px-3 py-3">
              <p className="text-xs font-black text-orange-900">Bermain</p>
              {featured ? (
                <div className="mt-1.5 flex items-center gap-3">
                  <span className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl ${CATEGORY_META.bermain.tile} border border-ink/10 text-4xl`}>
                    {ACTIVITY_EMOJI[featured.id] ?? '🧸'}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="leading-snug text-sm font-black text-ink line-clamp-2">{featured.title}</p>
                    <p className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs font-bold text-ink/60">
                      <span className="inline-flex items-center gap-1">
                        <Durasi className="w-3.5 h-3.5" /> {featured.durationMin} menit
                      </span>
                      <span aria-hidden="true">•</span>
                      <span>{SKILL_META[featured.skills[0]]?.label ?? featured.skills[0]}</span>
                      {doneIds.has(featured.id) ? <span className="font-black text-emerald-800">• ✓ Selesai</span> : null}
                    </p>
                  </div>
                </div>
              ) : (
                <p className="mt-1.5 text-xs font-bold text-ink/60">Belum ada saran bermain hari ini.</p>
              )}
              <div className="mt-2.5 flex gap-2">
                {featured ? (
                  <>
                    <a
                      href={`#/activity/${featured.id}`}
                      className="btn btn-peach min-h-[44px] flex-1 rounded-full px-5 text-sm text-center flex items-center justify-center"
                    >
                      Mulai
                    </a>
                    {!doneIds.has(featured.id) ? (
                      <button
                        type="button"
                        data-check="bermain"
                        onClick={checkFeatured}
                        className="checkin-option min-h-[44px] px-4 text-sm font-extrabold shrink-0"
                      >
                        ✓ Selesai
                      </button>
                    ) : null}
                  </>
                ) : null}
              </div>
            </li>
            {(['belajar', 'mandiri'] as const).map((cat) => {
              const entries = manualToday.filter((r) => r.category === cat)
              return (
                <li key={cat} data-testid={`daily-cat-${cat}`} className="rounded-3xl border-2 border-ink bg-white px-3 py-3">
                  <p className={`text-xs font-black ${CATEGORY_META[cat].text}`}>{CATEGORY_META[cat].label}</p>
                  {entries.length ? (
                    <ul className="mt-1.5 space-y-1.5">
                      {entries.map((r) => (
                        <li key={r.id ?? r.activityId} className="rounded-xl bg-paper px-2.5 py-2">
                          <p className="text-sm font-black text-ink leading-snug">{r.title ?? r.activityId}</p>
                          {r.note ? <p className="mt-0.5 text-xs font-bold text-ink/60">📝 {r.note}</p> : null}
                          <p className="mt-0.5 text-xs font-black text-emerald-800">✓ Selesai</p>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-1.5 text-xs font-bold text-ink/60">Belum ada catatan hari ini.</p>
                  )}
                  <button
                    type="button"
                    data-add={cat}
                    onClick={() => setManualOpen({ open: true, category: cat })}
                    className="checkin-option mt-2.5 w-full min-h-[44px] text-sm font-extrabold"
                  >
                    Catat {CATEGORY_META[cat].label}
                  </button>
                </li>
              )
            })}
          </ul>
          <button
            type="button"
            onClick={() => setManualOpen({ open: true, category: null })}
            className="checkin-option mt-3 w-full min-h-[48px] text-sm font-extrabold"
          >
            + Tambah Aktivitas
          </button>
          <a
            href="#/progress"
            className="mt-2.5 flex min-h-[48px] items-center justify-center gap-1 rounded-2xl border border-border-subtle bg-white px-4 text-sm font-extrabold text-ink/60"
          >
            Lihat semua aktivitas hari ini
            <span aria-hidden="true">›</span>
          </a>
          <a
            href="#/library"
            className="btn btn-yellow mt-2.5 w-full min-h-[52px] rounded-2xl text-base flex items-center justify-center"
          >
            Cari Ide Main
          </a>
          <p className="mt-3 text-center text-xs font-bold text-ink/50">Hari ini bersama si kecil</p>
        </div>
      </div>
      <div className="card mt-4 flex items-center justify-between gap-3 border-border-subtle bg-white p-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-ink/10 bg-candy-mint">
            <Kalender className="h-6 w-6" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-black uppercase tracking-wider text-ink/45">Minggu ini</p>
            <p className="mt-0.5 text-sm font-black text-ink">
              {weeklyRecords.length}× bermain <span className="font-extrabold text-ink/40">•</span>{' '}
              <span className="font-extrabold text-ink/70">{weeklyMinutes} menit</span>
            </p>
          </div>
        </div>
        <a href="#/progress" className="shrink-0 rounded-xl bg-candy-yellow/40 px-3 py-2 text-xs font-black text-ink">
          Lihat ›
        </a>
      </div>

      {!isPro ? (
        <div className="card card-candy-yellow mt-4 flex items-center justify-between gap-3 p-4">
          <div className="min-w-0 flex-1">
            <span className="rounded-full border border-ink/10 bg-white px-2 py-0.5 text-xs font-black uppercase tracking-wider text-ink">
              PRO {PRO_PRICE_LABEL}
            </span>
            <p className="mt-1 text-sm font-black text-ink">Buka Seluruh {ACTIVITIES.length} Ide Bermain</p>
            <p className="mt-0.5 text-xs font-bold text-ink/65">Sekali beli aktif selamanya tanpa langganan.</p>
          </div>
          <button
            type="button"
            onClick={() => setPaywallOpen(true)}
            className="btn btn-white shrink-0 rounded-xl px-3.5 py-2 text-xs"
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
      <ManualModal
        open={manualOpen.open}
        category={manualOpen.category}
        onClose={() => setManualOpen({ open: false, category: null })}
      />
    </AppShell>
  )
}
