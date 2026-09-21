import { useState } from 'react'
import { AppShell } from '../components/AppShell'
import { Btn, Card, Chip } from '../components/Ui'
import { DalamRumah, Durasi, MainSekarang } from '../components/icons'
import { ACTIVITIES, ACTIVITY_EMOJI, ENERGY_META, SKILL_META, eligibleActivities } from '../data/activities'
import { bucketLabel, childBucket, monthsBetween } from '../lib/child'
import { dailyRecommendation, applyDefaults, jointPool, nextAlternative, quickPlayPicker } from '../lib/recommend'
import type { Activity, Bucket, Child } from '../lib/types'
import { getActiveChildren, getDailyOffers, getPlayedIdsLast7Days, isoToday, pushDailyOffer, toggleActiveId } from '../store/store'
import { useActiveChildren, useChildren } from '../store/useStore'

const todayPool = (): { pool: Activity[]; relaxed: boolean; constrained: boolean } => {
  const active = getActiveChildren()
  if (!active.length) return { pool: [], relaxed: false, constrained: false }
  const iso = isoToday()
  const buckets = active.map((c) => childBucket(c, iso)).filter((b): b is Bucket => !!b)
  if (!buckets.length) return { pool: [], relaxed: false, constrained: false }
  const { pool: joint, relaxed } = jointPool(buckets.map((b) => eligibleActivities(b)))
  let out = joint
  for (const c of active) {
    out = applyDefaults(out, { duration: c.defaultDuration, items: c.items }).pool
  }
  return { pool: out, relaxed, constrained: out.length < joint.length }
}

const pickToday = (): Activity | null => {
  const isoNow = isoToday()
  const { pool } = todayPool()
  return dailyRecommendation({ pool, playedIds: getPlayedIdsLast7Days(isoNow), offeredIds: getDailyOffers(isoNow), isoNow })
}

export const greetingForHour = (h: number): string => {
  if (h < 11) return 'Selamat pagi'
  if (h < 15) return 'Selamat siang'
  if (h < 19) return 'Selamat sore'
  return 'Selamat malam'
}

const IdeaCard = ({ activity, onOther }: { activity: Activity | null; onOther: (() => void) | null }) => {
  if (!activity) {
    return (
      <Card className="text-center">
        <p className="text-2xl">🌙</p>
        <p className="mt-2 font-bold">Semua aktivitas sudah dimainkan akhir-akhir ini.</p>
        <p className="mt-1 text-sm">Istirahat sebentar — besok ada ide baru!</p>
      </Card>
    )
  }
  return (
    <Card solid="yellow">
      <p className="emoji-kid text-4xl">{ACTIVITY_EMOJI[activity.id] ?? '🧸'}</p>
      <h2 className="mt-2 text-xl font-extrabold leading-tight">{activity.title}</h2>
      <div className="mt-1 flex flex-wrap items-center gap-2 text-sm font-semibold">
        <span className="inline-flex items-center gap-1">
          <Durasi className="w-4 h-4" /> {activity.durationMin} mnt
        </span>
        <span className="inline-flex items-center gap-1">
          <MainSekarang className="w-4 h-4" /> {ENERGY_META[activity.energy]?.label ?? activity.energy}
        </span>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {activity.skills.map((s) => (
          <Chip key={s}>{SKILL_META[s]?.label ?? s}</Chip>
        ))}
      </div>
      <div className="mt-4 flex gap-3">
        <Btn color="pink" href={`#/activity/${activity.id}`} className="flex-1">
          Mulai bermain
        </Btn>
        {onOther ? (
          <Btn color="white" className="px-3" onClick={onOther}>
            <span className="text-sm">Ide lain</span>
          </Btn>
        ) : null}
      </div>
    </Card>
  )
}

type QpMode = 'none' | 'household'

const pickQuickPlay = (mode: QpMode): Activity | null => {
  const { pool } = todayPool()
  const base = pool.length ? pool : ACTIVITIES
  if (mode === 'none') return quickPlayPicker({ pool: base, material: 'none', seed: Date.now() })
  const withMaterials = base.filter((a) => a.materials.length > 0)
  const target = withMaterials.length ? withMaterials : base
  return target[Math.floor(Math.random() * target.length)] ?? null
}

const namesLine = (active: Child[]): string => {
  const names = active.map((c) => c.name).join(' & ')
  const ages = active.map((c) => (c.birthDate ? `${monthsBetween(c.birthDate, isoToday())} bulan` : bucketLabel(c.bucket)))
  return `${names} · Umur ${[...new Set(ages)].join(', ')}`
}

export const Home = () => {
  const children = useChildren()
  const active = useActiveChildren()
  const [overrideId, setOverrideId] = useState<string | null>(null)
  const [changed, setChanged] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [qpResult, setQpResult] = useState<Activity | null>(null)

  if (!active.length) {
    return (
      <AppShell active="home">
        <Card className="text-center">
          <p className="font-bold">Belum ada data si kecil.</p>
          <Btn color="yellow" full className="mt-4" href="#/onboarding">
            Isi dulu yuk
          </Btn>
        </Card>
      </AppShell>
    )
  }

  const isoNow = isoToday()
  const { pool, relaxed, constrained } = todayPool()
  const rec = overrideId ? (ACTIVITIES.find((a) => a.id === overrideId) ?? null) : pickToday()
  const hasAlt = rec
    ? !!nextAlternative({
        pool,
        playedIds: getPlayedIdsLast7Days(isoNow),
        offeredIds: getDailyOffers(isoNow),
        isoNow,
        currentId: rec.id
      })
    : false
  const played7 = getPlayedIdsLast7Days(isoNow).size

  const changeIdea = () => {
    if (!rec) return
    const next = nextAlternative({
      pool,
      playedIds: getPlayedIdsLast7Days(isoNow),
      offeredIds: getDailyOffers(isoNow),
      isoNow,
      currentId: rec.id
    })
    if (next) {
      pushDailyOffer(isoNow, next.id)
      setOverrideId(next.id)
      setChanged(true)
    }
  }

  return (
    <AppShell active="home">
      <header className="mb-4">
        <p className="text-sm font-semibold text-ink/60">{greetingForHour(new Date().getHours())}, Bunda! 👋</p>
        <h1 className="text-3xl font-extrabold">Main apa hari ini?</h1>
        <p className="text-sm font-semibold text-ink/60">{namesLine(active)}</p>
      </header>

      {children.length > 1 ? (
        <div className="mb-3">
          <p className="text-xs font-extrabold uppercase tracking-wide text-ink/50 mb-1.5">Siapa yang main?</p>
          <div className="flex flex-wrap gap-2">
            {children.map((c) => {
              const on = active.some((a) => a.id === c.id)
              return (
                <button
                  key={c.id}
                  type="button"
                  data-child={c.id}
                  onClick={() => toggleActiveId(c.id)}
                  className={`checkin-option${on ? ' is-selected' : ''}`}
                >
                  {c.name}
                </button>
              )
            })}
          </div>
        </div>
      ) : null}

      <div className="flex items-center justify-between mb-2">
        <p className="text-sm font-extrabold uppercase tracking-wide text-ink/50">Ide untuk hari ini</p>
        <button
          type="button"
          onClick={() => {
            setQpResult(null)
            setModalOpen(true)
          }}
          className="inline-flex items-center gap-1 rounded-full border-2 border-ink bg-candy-peach px-2.5 py-1 text-xs font-extrabold shadow-[2px_2px_0_var(--color-ink)]"
        >
          <MainSekarang className="w-3.5 h-3.5" /> Main Sekarang
        </button>
      </div>
      <div id="idea-slot">
        {active.length > 1 ? (
          <p className="mb-2 inline-block rounded-full border-2 border-ink bg-candy-lime px-2.5 py-1 text-xs font-extrabold">
            Main bersama: {active.map((a) => a.name).join(' & ')}
          </p>
        ) : null}
        {relaxed ? (
          <p className="mb-2 text-xs font-semibold text-ink/60">
            Usia berjauhan — tidak ada yang pas untuk semuanya, ini gabungan. Dampingi sesuai umur masing-masing ya.
          </p>
        ) : constrained ? (
          <p className="mb-2 text-xs font-semibold text-ink/60">
            Menyesuaikan bawaan. <a href="#/profil" className="font-bold underline">Ubah di Profil</a>
          </p>
        ) : null}
        <IdeaCard activity={rec} onOther={!changed && hasAlt ? changeIdea : null} />
      </div>
      <Card band="mint" className="mt-4 flex items-center gap-2 text-sm font-bold">
        <DalamRumah className="w-5 h-5" />
        {played7} aktivitas dimainkan 7 hari terakhir
      </Card>

      {modalOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/50">
          <div className="card max-w-sm w-full card-enter">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <MainSekarang className="w-5 h-5" />
                <h2 className="text-lg font-extrabold">Main Sekarang</h2>
              </div>
              <Btn color="white" className="p-1.5 min-h-[36px] text-ink/60" onClick={() => setModalOpen(false)}>
                Tutup
              </Btn>
            </div>
            <p className="mt-1 text-xs font-semibold text-ink/60">Si kecil rewel atau butuh ide cepat? Pilih ketersediaan alat di sekitarmu:</p>
            <div className="mt-4 space-y-2.5">
              <Btn color="yellow" full className="py-3 text-sm" data-qp-mode="none" onClick={() => setQpResult(pickQuickPlay('none'))}>
                Tanpa Alat — langsung main pakai tubuh & suara
              </Btn>
              <Btn color="pink" full className="py-3 text-sm" data-qp-mode="household" onClick={() => setQpResult(pickQuickPlay('household'))}>
                Pakai Benda di Rumah — kardus, bantal, botol, sendok
              </Btn>
            </div>
            {qpResult ? (
              <div className="mt-4 border-t-2 border-ink/10 pt-3">
                <Card solid="yellow" className="p-3">
                  <div className="flex items-center gap-2.5">
                    <span className="emoji-kid text-3xl shrink-0">{ACTIVITY_EMOJI[qpResult.id] ?? '🧸'}</span>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-extrabold text-sm leading-snug">{qpResult.title}</h3>
                      <p className="text-xs font-semibold text-ink/60 mt-0.5">
                        {qpResult.materials.length ? `Alat: ${qpResult.materials.slice(0, 2).join(', ')}` : 'Tanpa alat sama sekali'}
                      </p>
                    </div>
                  </div>
                  <Btn color="yellow" full className="mt-3 py-2 min-h-[44px] text-xs" href={`#/activity/${qpResult.id}`}>
                    Main Ini Sekarang ({qpResult.durationMin} mnt)
                  </Btn>
                </Card>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </AppShell>
  )
}
