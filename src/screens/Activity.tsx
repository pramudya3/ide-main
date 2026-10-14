import { useEffect, useRef, useState } from 'react'
import { AppShell } from '../components/AppShell'
import { BebasLayar, Chevron, DalamRumah, Durasi, LuarRumah, MainSekarang } from '../components/icons'
import { ACTIVITIES, ACTIVITY_EMOJI, CATEGORY_META, ENERGY_META, SKILL_META, categoryFor } from '../data/activities'
import { findBankActivity } from '../data/bankActivities'
import { bucketLabel, childBucket } from '../lib/child'
import { allLibraryActivities } from '../lib/filter'
import { hasInternalHistory, navigate } from '../router/useHashRoute'
import { addPlayRecord, isoToday, setLastPlayedId } from '../store/store'
import { useActiveChildren, useIsPro } from '../store/useStore'
import { isActivityFree, PRO_PRICE_LABEL } from '../lib/pro'
import { PaywallModal } from '../components/PaywallModal'
import { Gembok } from '../components/icons'
import { shareActivity } from './share'
import { SkillInfoModal } from '../components/SkillInfoModal'

const fmt = (total: number): string => {
  const m = Math.floor(total / 60).toString().padStart(2, '0')
  const s = (total % 60).toString().padStart(2, '0')
  return `${m}:${s}`
}

const cleanQuote = (text: string) => text.replace(/^["'“”«»\s]+|["'“”«»\s]+$/g, '').trim()

export const Activity = ({ id }: { id: string }) => {
  const isPro = useIsPro()
  const [paywallOpen, setPaywallOpen] = useState(false)
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null)
  const activeChildren = useActiveChildren()
  const [mode, setMode] = useState<'detail' | 'play'>('detail')
  const [remaining, setRemaining] = useState(0)
  const [running, setRunning] = useState(false)
  const recordedRef = useRef<string | null>(null)

  const bankActivity = findBankActivity(id)
  const activity = ACTIVITIES.find((a) => a.id === id) ?? (bankActivity ? {
    id: bankActivity.id,
    title: bankActivity.title,
    ageBuckets: bankActivity.buckets,
    durationMin: 5,
    energy: 'calm' as const,
    location: 'indoor' as const,
    materials: [] as string[],
    prep: 'none',
    steps: bankActivity.steps && bankActivity.steps.length > 0 ? bankActivity.steps : [bankActivity.guide],
    parentScript: bankActivity.script ?? [],
    skills: [bankActivity.category === 'belajar' ? 'bahasa' : 'kemandirian'],
    ifNotInterested: [] as string[],
    variation: ''
  } : null)

  const isFree = activity ? isActivityFree(activity.id, isPro) : bankActivity ? isActivityFree(bankActivity.id, isPro) : true
  const now = isoToday()
  const activeBuckets = activeChildren
    .map((c) => childBucket(c, now))
    .filter((b): b is NonNullable<typeof b> => !!b)

  const isAgeMatched =
    !activity ||
    activeBuckets.length === 0 ||
    activity.ageBuckets.some((b) => activeBuckets.includes(b))

  useEffect(() => {
    if (!activity) navigate('#/home')
  }, [activity])

  useEffect(() => {
    if (activity && mode === 'play' && remaining === 0 && !running) {
      setRemaining(activity.durationMin * 60)
      setRunning(true)
    }
  }, [activity, mode, remaining, running])

  useEffect(() => {
    if (!running) return
    if (remaining <= 0) {
      setRunning(false)
      if (activity && recordedRef.current !== activity.id) {
        recordedRef.current = activity.id
        addPlayRecord(activity.id, { category: categoryFor(activity) })
        setLastPlayedId(activity.id)
        try {
          sessionStorage.setItem('pick_next_play_idea', 'true')
          sessionStorage.setItem('auto_recorded_play', `${activity.id}|${isoToday()}`)
        } catch {}
      }
      return
    }
    const t = setInterval(() => setRemaining((r) => Math.max(0, r - 1)), 1000)
    return () => clearInterval(t)
  }, [activity, running, remaining])

  if (!activity) return null

  const meta = CATEGORY_META[categoryFor(activity)]
  const categoryLabel = bankActivity
    ? (bankActivity.category === 'belajar' ? 'Pagi · Belajar' : 'Malam · Kemandirian')
    : meta.label
  const emoji = ACTIVITY_EMOJI[activity.id] ?? (bankActivity ? (bankActivity.category === 'belajar' ? '📚' : '🌱') : '🧸')

  const goDone = () => {
    setRunning(false)
    navigate(`#/selesai/${activity.id}`)
  }

  const goBack = () => {
    const isInternal = typeof document !== 'undefined' && (
      (Boolean(document.referrer) && document.referrer.startsWith(window.location.origin)) ||
      hasInternalHistory()
    )
    if (isInternal && window.history.length > 1) {
      window.history.back()
    } else {
      navigate('#/home')
    }
  }

  return (
    <AppShell active="home" hideNav={true}>
      <div className="flex items-center justify-between mb-3">
        <button
          type="button"
          onClick={goBack}
          aria-label="Kembali ke halaman sebelumnya"
          className="btn btn-white min-h-[44px] px-3.5 text-xs font-extrabold inline-flex items-center gap-1.5"
        >
          <Chevron className="w-4 h-4" /> Kembali
        </button>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Bagikan aktivitas ini"
            className="btn btn-white min-h-[44px] px-3.5 text-xs font-extrabold inline-flex items-center gap-1.5"
            onClick={() => shareActivity(activity)}
          >
            Bagikan
          </button>
        </div>
      </div>

      <div className="card p-5">
        <div className={`flex items-center justify-center h-36 rounded-2xl ${meta.tile} border border-ink/10 mb-4`}>
          <span className="emoji-kid text-6xl">{emoji}</span>
        </div>

        <p className={`text-[11px] font-black ${meta.text}`}>{categoryLabel}</p>
        <h1 className="mt-0.5 text-2xl font-black leading-tight tracking-tight text-ink">{activity.title}</h1>

        {!isAgeMatched ? (
          <div className="mt-2.5 rounded-2xl border border-ink/15 bg-candy-yellow/40 px-3 py-2 text-xs font-black text-ink">
            Aktivitas untuk usia {activity.ageBuckets.map((b) => bucketLabel(b)).join(', ')}
          </div>
        ) : null}

        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-extrabold text-ink/70">
          <span className="inline-flex items-center gap-1.5 bg-paper px-3 py-1.5 rounded-2xl border border-border-subtle">
            {activity.ageBuckets.map((b) => bucketLabel(b)).join(', ')}
          </span>
          <span className="inline-flex items-center gap-1.5 bg-paper px-3 py-1.5 rounded-2xl border border-border-subtle">
            <Durasi className="w-3.5 h-3.5" /> {activity.durationMin} menit
          </span>
          <span className="inline-flex items-center gap-1.5 bg-paper px-3 py-1.5 rounded-2xl border border-border-subtle">
            {activity.location === 'outdoor' ? <LuarRumah className="w-3.5 h-3.5" /> : <DalamRumah className="w-3.5 h-3.5" />}
            {activity.location === 'outdoor' ? 'Luar rumah' : 'Dalam rumah'}
          </span>
          <span className="inline-flex items-center gap-1.5 bg-paper px-3 py-1.5 rounded-2xl border border-border-subtle">
            <MainSekarang className="w-3.5 h-3.5" /> {ENERGY_META[activity.energy]?.label ?? activity.energy}
          </span>
        </div>

        <div className="mt-5">
          <p className="text-xs font-black uppercase tracking-wide text-ink/50 mb-2">Yang dibutuhkan</p>
          <div className="flex flex-wrap gap-2">
            {activity.materials.length ? (
              activity.materials.map((m) => (
                <span key={m} className="chip py-1.5 px-3 text-xs font-extrabold">
                  {m}
                </span>
              ))
            ) : (
              <span className="chip py-1.5 px-3 text-xs font-extrabold">
                Tanpa bahan khusus
              </span>
            )}
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-center justify-between gap-2 mb-2">
            <p className="text-xs font-black uppercase tracking-wide text-ink/50">Yang dilatih</p>
            <span className="text-[11px] font-bold text-ink/50">Ketuk untuk penjelasan</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {activity.skills.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSelectedSkill(s)}
                className="chip py-1 px-3 text-xs font-extrabold cursor-pointer hover:border-ink transition-colors"
              >
                {SKILL_META[s]?.label ?? s}
              </button>
            ))}
          </div>
        </div>
      </div>

      {!isFree ? (
        <div className="card mt-4 p-5 bg-candy-yellow/40 text-center">
          <div className="mx-auto w-12 h-12 rounded-2xl flex items-center justify-center mb-2 bg-candy-yellow border border-ink/15">
            <Gembok className="w-6 h-6 text-ink" />
          </div>
          <h2 className="text-base font-black text-ink">Aktivitas Khusus Versi Pro</h2>
          <p className="mt-1 text-sm font-bold text-ink/60 leading-relaxed">
            Buka cara bermain lengkap, panduan bicara orang tua, dan {allLibraryActivities().length} ide bermain lainnya cuma {PRO_PRICE_LABEL} sekali bayar.
          </p>
          <button
            type="button"
            onClick={() => setPaywallOpen(true)}
            className="btn btn-yellow w-full min-h-[48px] text-sm mt-4 font-black"
          >
            Buka Akses Pro Sekarang
          </button>
        </div>
      ) : (
        <>
          <div className="card mt-4 p-5">
            <div className="mb-4 flex items-center gap-2 rounded-2xl border border-pine/15 bg-candy-mint/40 px-3.5 py-2.5 text-ink">
              <BebasLayar className="w-5 h-5 shrink-0" />
              <p className="text-xs font-bold text-pine-deep leading-relaxed">
                <span className="font-black">Bebas Screen Time:</span> Letakkan HP Bunda setelah membaca instruksi, selamat {bankActivity ? 'beraktivitas' : 'bermain'} penuh kehangatan!
              </p>
            </div>
            <div className="pb-3 mb-3 border-b-2 border-border-subtle">
              <h2 className="text-base font-black text-ink">{bankActivity ? 'Cara melakukan' : 'Cara bermain'}</h2>
            </div>
            {bankActivity?.guide ? (
              <p className="mt-1 text-sm font-bold text-ink/70 leading-relaxed">
                {cleanQuote(bankActivity.guide)}
              </p>
            ) : null}
            <ol className="mt-3 space-y-3">
              {activity.steps.map((s, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-candy-yellow border border-ink/15 text-sm font-black text-ink">
                    {i + 1}
                  </span>
                  <span className="text-sm font-bold text-ink leading-relaxed pt-0.5">{s}</span>
                </li>
              ))}
            </ol>
          </div>

          {activity.parentScript.length ? (
            <div className="card mt-4 p-5">
              <div className="pb-3 mb-3 border-b-2 border-border-subtle">
                <h2 className="text-base font-black text-ink">Yang bisa dikatakan</h2>
              </div>
              <ul className="space-y-2.5">
                {activity.parentScript.map((p, i) => (
                  <li key={i} className="rounded-2xl bg-paper border border-border-subtle p-3 text-sm font-bold text-ink leading-relaxed">
                    “{cleanQuote(p)}”
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </>
      )}

      {activity.ifNotInterested.length ? (
        <div className="card mt-4 p-5">
          <div className="pb-3 mb-3 border-b-2 border-border-subtle">
            <h2 className="text-base font-black text-ink">Kalau si kecil tidak mau</h2>
          </div>
          <ul className="list-disc space-y-1.5 pl-5 text-sm font-bold text-ink/70 leading-relaxed">
            {activity.ifNotInterested.map((x, i) => (
              <li key={i}>{x}</li>
            ))}
          </ul>
          {activity.variation ? (
            <p className="mt-3 text-sm font-bold text-ink/70 pt-2.5 border-t border-border-subtle">
              <span className="font-black text-ink">Variasi:</span> {activity.variation}
            </p>
          ) : null}
        </div>
      ) : null}

      <div className="h-36" aria-hidden="true" />

      {mode === 'detail' ? (
        <div className="fixed bottom-0 inset-x-0 z-30 bg-gradient-to-t from-paper via-paper/95 to-transparent pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))] pt-5 px-4 backdrop-blur-sm">
          <div className="max-w-md mx-auto flex flex-col gap-2.5">
            {isFree ? (
              bankActivity ? (
                <>
                  <button
                    type="button"
                    onClick={goDone}
                    className="btn btn-yellow w-full min-h-[52px] text-base"
                  >
                    {bankActivity.category === 'belajar' ? 'Selesai Belajar' : 'Selesai & Catat'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('play')}
                    className="checkin-option w-full min-h-[48px] text-sm"
                  >
                    Mulai dengan Timer
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setMode('play')}
                    className="btn btn-yellow w-full min-h-[52px] text-base"
                  >
                    Mulai Bermain (Fokus)
                  </button>
                  <button
                    type="button"
                    onClick={goDone}
                    className="checkin-option w-full min-h-[48px] text-sm"
                  >
                    Selesai bermain
                  </button>
                </>
              )
            ) : (
              <button
                type="button"
                onClick={() => setPaywallOpen(true)}
                className="btn btn-yellow w-full min-h-[52px] text-base"
              >
                Buka Aktivitas Ini (Versi Pro)
              </button>
            )}
          </div>
        </div>
      ) : null}

      {mode === 'play' ? (
        <div className="fixed inset-0 z-50 bg-pine-deep p-5 flex flex-col justify-between overflow-y-auto text-white">
          <div className="max-w-md mx-auto w-full pb-28">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wide text-white/80">Mode Main</span>
              <button
                type="button"
                onClick={() => { setRunning(false); setMode('detail') }}
                aria-label="Keluar mode main"
                className="w-11 h-11 rounded-full bg-white/15 text-white flex items-center justify-center font-black text-base"
              >
                ✕
              </button>
            </div>

            <div className="mt-6 text-center">
              <span className="emoji-kid text-6xl mb-2 drop-shadow-md">{emoji}</span>
              <h1 className="text-2xl font-black mt-2 tracking-tight text-white">{activity.title}</h1>
              <p className="mt-1 text-xs font-bold text-white/80">
                Letakkan HP Bunda, selamat {bankActivity ? 'beraktivitas' : 'bermain'}!
              </p>
            </div>

            <div className="mt-6 mx-auto w-52 bg-white rounded-3xl py-3 px-5 text-center">
              <span className="font-black text-4xl tracking-wider text-ink tabular-nums">{fmt(remaining)}</span>
              <div className="mt-2 flex justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setRunning((r) => !r)}
                  className="rounded-full bg-candy-mint/60 px-3.5 py-1.5 text-xs font-black text-pine-deep min-h-[44px]"
                >
                  {running ? 'Jeda' : 'Mulai'}
                </button>
                <button
                  type="button"
                  onClick={() => { setRunning(false); setRemaining(activity.durationMin * 60); recordedRef.current = null }}
                  className="rounded-2xl bg-paper px-3 py-1.5 text-xs font-black text-ink/60 min-h-[44px] border border-border-subtle"
                >
                  Reset
                </button>
              </div>
            </div>

            <div className="mt-6 p-4 bg-white text-ink rounded-3xl">
              <p className="text-xs font-black uppercase tracking-wide text-ink/50 mb-3">Langkah-langkah</p>
              <ol className="space-y-3 text-sm font-bold">
                {activity.steps.map((s, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-candy-yellow border border-ink/15 text-xs font-black text-ink">
                      {i + 1}
                    </span>
                    <span className="leading-relaxed pt-0.5">{s}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="fixed bottom-0 inset-x-0 z-50 bg-gradient-to-t from-pine-deep via-pine-deep/95 to-transparent pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))] pt-4 px-4">
            <div className="max-w-md mx-auto w-full">
              <button
                type="button"
                onClick={goDone}
                className="btn btn-yellow w-full min-h-[52px] text-base"
              >
                {bankActivity ? (bankActivity.category === 'belajar' ? 'Selesai Belajar' : 'Selesai & Catat') : 'Selesai Bermain'}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <PaywallModal
        open={paywallOpen}
        onClose={() => setPaywallOpen(false)}
      />

      <SkillInfoModal
        skillKey={selectedSkill}
        onClose={() => setSelectedSkill(null)}
      />
    </AppShell>
  )
}
