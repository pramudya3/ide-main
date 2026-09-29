import { useEffect, useRef, useState } from 'react'
import { AppShell } from '../components/AppShell'
import { Btn } from '../components/Ui'
import { DalamRumah, Durasi, LuarRumah, MainSekarang } from '../components/icons'
import { ACTIVITIES, ACTIVITY_EMOJI, CATEGORY_META, ENERGY_META, SKILL_META, categoryFor } from '../data/activities'
import { bucketLabel, childBucket } from '../lib/child'
import { navigate } from '../router/useHashRoute'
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

export const Activity = ({ id }: { id: string }) => {
  const isPro = useIsPro()
  const [paywallOpen, setPaywallOpen] = useState(false)
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null)
  const activeChildren = useActiveChildren()
  const [mode, setMode] = useState<'detail' | 'play'>('detail')
  const [remaining, setRemaining] = useState(0)
  const [running, setRunning] = useState(false)
  const recordedRef = useRef<string | null>(null)

  const activity = ACTIVITIES.find((a) => a.id === id) ?? null
  const isFree = activity ? isActivityFree(activity.id, isPro) : true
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
        addPlayRecord(activity.id)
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

  const goDone = () => {
    setRunning(false)
    navigate(`#/selesai/${activity.id}`)
  }

  const goBack = () => {
    if (window.history.length > 1) {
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
          className="inline-flex items-center gap-1.5 text-sm font-extrabold text-ink/70 hover:text-ink min-h-[44px]"
        >
          <span className="text-lg">←</span> Kembali
        </button>
        <div className="flex items-center gap-2">
          <Btn color="white" className="p-2 min-h-[40px] rounded-xl text-ink/60" onClick={() => shareActivity(activity)}>
            Bagikan
          </Btn>
        </div>
      </div>

      <div className="card p-5 bg-white border border-border-subtle rounded-3xl shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
        <div className={`flex items-center justify-center h-36 rounded-2xl ${meta.tile} border border-ink/10 mb-4`}>
          <span className="emoji-kid text-6xl">{ACTIVITY_EMOJI[activity.id] ?? '🧸'}</span>
        </div>

        <p className={`text-xs font-black ${meta.text}`}>{meta.label}</p>
        <h1 className="mt-0.5 text-2xl font-black leading-tight text-ink">{activity.title}</h1>

        {!isAgeMatched ? (
          <div className="mt-2.5 rounded-2xl bg-amber-50 border border-amber-200/80 px-3.5 py-2 text-sm font-black text-amber-900 flex items-center gap-2">
            <span>💡</span>
            <span>
              Aktivitas untuk usia {activity.ageBuckets.map((b) => bucketLabel(b)).join(', ')}
            </span>
          </div>
        ) : null}

        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm font-extrabold text-ink/75">
          <span className="inline-flex items-center gap-1.5 bg-paper px-3 py-1.5 rounded-xl border border-border-subtle">
            👶 {activity.ageBuckets.map((b) => bucketLabel(b)).join(', ')}
          </span>
          <span className="inline-flex items-center gap-1.5 bg-paper px-3 py-1.5 rounded-xl border border-border-subtle">
            <Durasi className="w-4 h-4" /> {activity.durationMin} menit
          </span>
          <span className="inline-flex items-center gap-1.5 bg-paper px-3 py-1.5 rounded-xl border border-border-subtle">
            {activity.location === 'outdoor' ? <LuarRumah className="w-4 h-4" /> : <DalamRumah className="w-4 h-4" />}
            {activity.location === 'outdoor' ? 'Luar rumah' : 'Dalam rumah'}
          </span>
          <span className="inline-flex items-center gap-1.5 bg-paper px-3 py-1.5 rounded-xl border border-border-subtle">
            <MainSekarang className="w-4 h-4" /> {ENERGY_META[activity.energy]?.label ?? activity.energy}
          </span>
        </div>

        <div className="mt-5">
          <p className="text-xs font-black uppercase tracking-wider text-ink/45 mb-2.5">Yang dibutuhkan</p>
          <div className="flex flex-wrap gap-2">
            {activity.materials.length ? (
              activity.materials.map((m) => (
                <span key={m} className="inline-flex items-center gap-1.5 bg-paper border border-border-subtle rounded-xl px-3.5 py-2 text-sm font-black text-ink">
                  <span>📦</span> {m}
                </span>
              ))
            ) : (
              <span className="inline-flex items-center gap-1.5 bg-paper border border-border-subtle rounded-xl px-3.5 py-2 text-sm font-black text-ink/75">
                ✨ Tanpa bahan khusus
              </span>
            )}
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-black uppercase tracking-wider text-ink/45">Yang dilatih</p>
            <span className="text-[11px] font-bold text-ink/40">Ketuk untuk penjelasan 💡</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {activity.skills.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSelectedSkill(s)}
                className="chip bg-paper/60 hover:bg-candy-yellow/40 border-border-subtle text-xs font-extrabold py-1 px-3 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>{SKILL_META[s]?.label ?? s}</span>
                <span className="text-[10px] text-ink/40">ℹ️</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {!isFree ? (
        <div className="card mt-4 p-5 bg-amber-50/80 border-2 border-amber-200 rounded-3xl text-center shadow-md">
          <div className="mx-auto w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-2 bg-candy-yellow/60 border border-amber-300">
            <Gembok className="w-6 h-6 text-amber-950" />
          </div>
          <h2 className="text-lg font-black text-ink">Aktivitas Khusus Versi Pro</h2>
          <p className="mt-1 text-sm font-bold text-ink/75 leading-relaxed">
            Buka cara bermain lengkap, panduan bicara orang tua, dan {ACTIVITIES.length} ide bermain lainnya cuma {PRO_PRICE_LABEL} sekali bayar.
          </p>
          <button
            type="button"
            onClick={() => setPaywallOpen(true)}
            className="btn btn-yellow w-full min-h-[48px] rounded-xl text-sm font-black mt-4 shadow-sm"
          >
            Buka Akses Pro Sekarang
          </button>
        </div>
      ) : (
        <>
          <div className="card mt-4 p-5 bg-white border border-border-subtle rounded-3xl shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
            <div className="mb-4 flex items-center gap-2.5 rounded-2xl border border-pine/20 bg-candy-mint/40 px-3.5 py-2.5 text-ink">
              <span className="text-lg shrink-0" aria-hidden="true">📵</span>
              <p className="text-xs font-bold text-pine-deep leading-relaxed">
                <span className="font-extrabold">Bebas Screen Time:</span> Letakkan HP Bunda setelah membaca instruksi, selamat bermain penuh kehangatan!
              </p>
            </div>
            <h2 className="text-lg font-black text-ink">Cara bermain</h2>
            <ol className="mt-3.5 space-y-3.5">
              {activity.steps.map((s, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-candy-yellow text-sm font-black text-ink shadow-[0_1px_2px_rgba(0,0,0,0.12)]">
                    {i + 1}
                  </span>
                  <span className="text-base font-bold text-ink leading-relaxed pt-0.5">{s}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="card mt-4 p-5 bg-white border border-border-subtle rounded-3xl shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
            <h2 className="text-lg font-black text-ink">Yang bisa dikatakan</h2>
            <ul className="mt-3 space-y-2.5">
              {activity.parentScript.map((p, i) => (
                <li key={i} className="rounded-2xl bg-amber-50/70 border border-amber-200/60 px-4 py-2.5 text-base font-bold text-amber-950 leading-relaxed">
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </>
      )}

      {activity.ifNotInterested.length ? (
        <div className="card mt-4 p-5 bg-white border border-border-subtle rounded-3xl shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
          <h2 className="text-lg font-black text-ink">Kalau si kecil tidak mau</h2>
          <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm font-bold text-ink/80 leading-relaxed">
            {activity.ifNotInterested.map((x, i) => (
              <li key={i}>{x}</li>
            ))}
          </ul>
          {activity.variation ? (
            <p className="mt-3 text-sm text-ink/90 pt-2.5 border-t border-border-subtle">
              <span className="font-black">Variasi:</span> {activity.variation}
            </p>
          ) : null}
        </div>
      ) : null}

      {/* Spacer for floating buttons */}
      <div className="h-36" aria-hidden="true" />

      {mode === 'detail' ? (
        <div className="fixed bottom-0 inset-x-0 z-30 bg-gradient-to-t from-paper via-paper/95 to-transparent pb-6 pt-5 px-4 backdrop-blur-sm">
          <div className="max-w-md mx-auto flex flex-col gap-2.5">
            {isFree ? (
              <>
                <button
                  type="button"
                  onClick={() => setMode('play')}
                  className="btn btn-yellow w-full min-h-[56px] rounded-2xl text-lg font-black shadow-[0_4px_16px_rgba(0,0,0,0.1)]"
                >
                  Mulai Bermain (Fokus)
                </button>
                <button
                  type="button"
                  onClick={goDone}
                  className="checkin-option w-full min-h-[48px] rounded-2xl text-base font-extrabold text-ink/70 bg-white/90 border border-border-subtle"
                >
                  Selesai bermain
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setPaywallOpen(true)}
                className="btn btn-yellow w-full min-h-[56px] rounded-2xl text-lg font-black shadow-[0_4px_16px_rgba(0,0,0,0.1)] flex items-center justify-center gap-2"
              >
                <Gembok className="w-5 h-5 text-amber-950" />
                <span>Buka Aktivitas Ini (Versi Pro)</span>
              </button>
            )}
          </div>
        </div>
      ) : null}

      {mode === 'play' ? (
        <div className="fixed inset-0 z-50 bg-[#8EAF9D] p-5 flex flex-col justify-between overflow-y-auto text-white">
          <div className="max-w-md mx-auto w-full pb-28">
            <div className="flex items-center justify-between">
              <span className="text-sm font-black uppercase tracking-wider text-white/80">Mode Main</span>
              <button
                type="button"
                onClick={() => { setRunning(false); setMode('detail') }}
                aria-label="Keluar mode main"
                className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center font-black text-xl"
              >
                ✕
              </button>
            </div>

            <div className="mt-6 text-center">
              <span className="emoji-kid text-6xl mb-2 drop-shadow-md">{ACTIVITY_EMOJI[activity.id] ?? '🧸'}</span>
              <h1 className="text-2xl font-black mt-2 text-white">{activity.title}</h1>
              <p className="mt-1 text-xs font-black text-white/90">
                📵 Letakkan HP Bunda, selamat bermain!
              </p>
            </div>

            <div className="mt-6 mx-auto w-52 bg-white/95 rounded-3xl py-3 px-5 text-center shadow-xl border border-white">
              <span className="font-black text-4xl tracking-wider text-ink font-mono">{fmt(remaining)}</span>
              <div className="mt-2 flex justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setRunning((r) => !r)}
                  className="text-xs font-black text-emerald-800 bg-emerald-100 hover:bg-emerald-200 px-3.5 py-1.5 rounded-xl"
                >
                  {running ? 'Jeda' : 'Mulai'}
                </button>
                <button
                  type="button"
                  onClick={() => { setRunning(false); setRemaining(activity.durationMin * 60); recordedRef.current = null }}
                  className="text-xs font-black text-ink/60 bg-paper px-3 py-1.5 rounded-xl"
                >
                  Reset
                </button>
              </div>
            </div>

            <div className="mt-6 p-5 bg-white text-ink rounded-3xl shadow-xl">
              <p className="text-xs font-extrabold uppercase tracking-wider text-ink/40 mb-3">Langkah-langkah</p>
              <ol className="space-y-3.5 text-base font-bold">
                {activity.steps.map((s, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-candy-yellow text-xs font-black text-ink">
                      {i + 1}
                    </span>
                    <span className="leading-snug pt-0.5">{s}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="fixed bottom-0 inset-x-0 z-50 bg-gradient-to-t from-[#8EAF9D] via-[#8EAF9D]/95 to-transparent pb-6 pt-4 px-4">
            <div className="max-w-md mx-auto w-full">
              <button
                type="button"
                onClick={goDone}
                className="btn btn-yellow w-full min-h-[54px] rounded-2xl text-lg font-black shadow-[0_4px_16px_rgba(0,0,0,0.15)]"
              >
                Selesai Bermain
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
