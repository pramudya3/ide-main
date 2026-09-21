import { useEffect, useState } from 'react'
import { AppShell } from '../components/AppShell'
import { Btn, Card, Chip, SectionLabel } from '../components/Ui'
import { DalamRumah, Durasi, LuarRumah, MainSekarang } from '../components/icons'
import { ACTIVITIES, ACTIVITY_EMOJI, ENERGY_META, SKILL_META } from '../data/activities'
import { navigate } from '../router/useHashRoute'
import { addPlayRecord, setLastPlayedId } from '../store/store'
import { useChild } from '../store/useStore'
import { shareActivity } from './share'

const MOODS = [
  { v: 'sangat-tertarik', label: 'Sangat tertarik', emoji: '😊' },
  { v: 'tertarik', label: 'Tertarik', emoji: '🙂' },
  { v: 'biasa', label: 'Biasa saja', emoji: '😐' },
  { v: 'tidak-tertarik', label: 'Tidak tertarik', emoji: '😴' }
]

const BEHAVIORS = [
  { v: 'mengikuti', label: 'Mengikuti' },
  { v: 'mencoba-sendiri', label: 'Mencoba sendiri' },
  { v: 'meniru', label: 'Meniru' },
  { v: 'menunjuk', label: 'Menunjuk' },
  { v: 'mengulang', label: 'Mengulang aktivitas' },
  { v: 'tertawa', label: 'Tertawa/antusias' }
]

const fmt = (total: number): string => {
  const m = Math.floor(total / 60).toString().padStart(2, '0')
  const s = (total % 60).toString().padStart(2, '0')
  return `${m}:${s}`
}

export const Activity = ({ id }: { id: string }) => {
  const child = useChild()
  const [mode, setMode] = useState<'detail' | 'play' | 'done'>('detail')
  const [remaining, setRemaining] = useState(0)
  const [running, setRunning] = useState(false)
  const [mood, setMood] = useState<string | null>(null)
  const [behaviors, setBehaviors] = useState<string[]>([])

  const activity = ACTIVITIES.find((a) => a.id === id) ?? null
  const allowed = activity && child && activity.ageBuckets.includes(child.bucket)

  useEffect(() => {
    if (!allowed) navigate('#/home')
  }, [allowed])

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
      return
    }
    const t = setInterval(() => setRemaining((r) => Math.max(0, r - 1)), 1000)
    return () => clearInterval(t)
  }, [running, remaining])

  if (!allowed || !activity) return null

  const finish = (extras?: { mood?: string; behaviors?: string[] }) => {
    if (extras) addPlayRecord(activity.id, extras)
    else addPlayRecord(activity.id)
    setLastPlayedId(activity.id)
    navigate('#/progress')
  }

  const toggleBehavior = (v: string) =>
    setBehaviors((prev) => (prev.includes(v) ? prev.filter((b) => b !== v) : [...prev, v]))

  return (
    <AppShell active="home">
      <a href="#/home" className="inline-flex items-center gap-1 text-sm font-bold text-ink/60 min-h-[44px]">
        ← Kembali
      </a>

      <Card className="mt-3">
        <p className="emoji-kid text-4xl">{ACTIVITY_EMOJI[activity.id] ?? '🧸'}</p>
        <div className="mt-2 flex items-start justify-between gap-3">
          <h1 className="text-2xl font-extrabold leading-tight">{activity.title}</h1>
          <Btn color="white" className="shrink-0 px-3 min-h-[44px] text-ink/60" onClick={() => shareActivity(activity)}>
            Bagikan
          </Btn>
        </div>
        <div className="mt-2 flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
            <Durasi className="w-4 h-4" /> {activity.durationMin} menit
          </span>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
            <MainSekarang className="w-4 h-4" /> {ENERGY_META[activity.energy]?.label ?? activity.energy}
          </span>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
            {activity.location === 'outdoor' ? <LuarRumah className="w-4 h-4" /> : <DalamRumah className="w-4 h-4" />}
            {activity.location === 'outdoor' ? 'Di luar' : 'Di dalam'}
          </span>
        </div>
        <div className="mt-4">
          <SectionLabel>Melatih</SectionLabel>
          <div className="mt-1.5 flex flex-wrap gap-2">
            {activity.skills.map((s) => (
              <Chip key={s}>{SKILL_META[s]?.label ?? s}</Chip>
            ))}
          </div>
        </div>
        <div className="mt-4">
          <SectionLabel>Bahan</SectionLabel>
          <div className="mt-1.5 flex flex-wrap gap-2">
            {activity.materials.length ? (
              activity.materials.map((m) => <Chip key={m}>{m}</Chip>)
            ) : (
              <span className="text-sm">Tanpa bahan</span>
            )}
          </div>
        </div>
      </Card>

      <Card band="peach" className="mt-4">
        <h2 className="text-lg font-extrabold">Cara bermain</h2>
        <ol className="mt-2 space-y-2.5">
          {activity.steps.map((s, i) => (
            <li key={i} className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-candy-yellow text-sm font-extrabold">
                {i + 1}
              </span>
              <span className="font-semibold">{s}</span>
            </li>
          ))}
        </ol>
      </Card>

      <Card band="pink" className="mt-4">
        <h2 className="text-lg font-extrabold">Yang bisa dikatakan</h2>
        <ul className="mt-2 space-y-1 text-sm font-semibold">
          {activity.parentScript.map((p, i) => (
            <li key={i} className="rounded-lg border-2 border-dashed border-ink/40 px-3 py-1.5">{p}</li>
          ))}
        </ul>
      </Card>

      <Card band="sky" className="mt-4">
        <h2 className="text-lg font-extrabold">Kalau si kecil tidak mau</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm font-semibold">
          {activity.ifNotInterested.map((x, i) => (
            <li key={i}>{x}</li>
          ))}
        </ul>
        {activity.variation ? (
          <p className="mt-3 text-sm"><span className="font-bold">Variasi:</span> {activity.variation}</p>
        ) : null}
      </Card>

      {mode === 'detail' ? (
        <div className="mt-5 flex flex-col gap-2.5">
          <Btn color="yellow" full onClick={() => setMode('play')}>
            Mulai Bermain (Fokus)
          </Btn>
          <Btn color="mint" full onClick={() => setMode('done')}>
            Selesai bermain
          </Btn>
        </div>
      ) : null}

      {mode === 'play' ? (
        <div className="fixed inset-0 z-50 bg-paper p-5 flex flex-col justify-between overflow-y-auto">
          <div>
            <div className="flex items-center justify-between max-w-md mx-auto w-full">
              <span className="text-xs font-extrabold uppercase tracking-wide text-ink/50">Mode Fokus Bermain</span>
              <Btn color="white" className="px-3 min-h-[36px] text-ink/60" onClick={() => { setRunning(false); setMode('detail') }}>
                Tutup
              </Btn>
            </div>
            <div className="mt-4 text-center max-w-md mx-auto w-full">
              <p className="emoji-kid text-5xl mb-2">{ACTIVITY_EMOJI[activity.id] ?? '🧸'}</p>
              <h1 className="text-2xl font-black">{activity.title}</h1>
              <p className="text-sm font-semibold text-ink/60 mt-1">Taruh HP di samping & nikmati waktu bersama si kecil.</p>
            </div>
            <Card solid="yellow" className="mt-5 p-4 max-w-md mx-auto w-full">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wide text-ink/60">Waktu Main ({activity.durationMin} mnt)</span>
                <span className="font-black text-2xl tracking-wider">{fmt(remaining)}</span>
              </div>
              <div className="mt-3 flex gap-2">
                <Btn color="white" className="flex-1 py-1.5 min-h-[40px] text-xs" onClick={() => setRunning((r) => !r)}>
                  {running ? 'Jeda' : 'Mulai'}
                </Btn>
                <Btn
                  color="white"
                  className="px-3 py-1.5 min-h-[40px] text-xs"
                  onClick={() => { setRunning(false); setRemaining(activity.durationMin * 60) }}
                >
                  Ulangi
                </Btn>
              </div>
            </Card>
            <Card className="mt-4 p-4 max-w-md mx-auto w-full">
              <SectionLabel>Langkah Singkat</SectionLabel>
              <ol className="mt-2 space-y-2 text-sm font-bold text-ink/80">
                {activity.steps.map((s, i) => (
                  <li key={i}>{i + 1}. {s}</li>
                ))}
              </ol>
            </Card>
          </div>
          <Btn color="mint" full className="mt-4 max-w-md mx-auto w-full" onClick={() => { setRunning(false); setMode('done') }}>
            Selesai Bermain
          </Btn>
        </div>
      ) : null}

      {mode === 'done' ? (
        <Card solid="mint" className="mt-4">
          <p className="emoji-kid text-3xl">🎉</p>
          <h2 className="mt-1 text-lg font-extrabold">Selesai bermain!</h2>
          <p className="mt-1 text-sm text-ink/60">Bagaimana respons si kecil? Catatan ini untukmu, bukan penilaian.</p>
          <div className="mt-3">
            <SectionLabel>Respons</SectionLabel>
            <div className="grid grid-cols-2 gap-2 mt-1.5">
              {MOODS.map((o) => (
                <button
                  key={o.v}
                  type="button"
                  data-mood={o.v}
                  onClick={() => setMood(o.v)}
                  className={`checkin-option font-bold${mood === o.v ? ' is-selected' : ''}`}
                >
                  {o.emoji} {o.label}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-3">
            <SectionLabel>Si kecil tadi...</SectionLabel>
            <div className="flex flex-wrap gap-2 mt-1.5">
              {BEHAVIORS.map((o) => (
                <button
                  key={o.v}
                  type="button"
                  data-behavior={o.v}
                  onClick={() => toggleBehavior(o.v)}
                  className={`checkin-option${behaviors.includes(o.v) ? ' is-selected' : ''}`}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>
          <Btn color="yellow" full className="mt-4" onClick={() => finish(mood ? { mood, behaviors } : { behaviors })}>
            Simpan catatan
          </Btn>
          <Btn color="white" full className="mt-2 text-sm font-bold" onClick={() => finish()}>
            Lewati catatan
          </Btn>
        </Card>
      ) : null}
    </AppShell>
  )
}
