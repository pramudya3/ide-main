import { useEffect, useState } from 'react'
import { AppShell } from '../components/AppShell'
import { ACTIVITIES, ACTIVITY_EMOJI } from '../data/activities'
import { childBucket } from '../lib/child'
import { navigate } from '../router/useHashRoute'
import { addPlayRecord, isoToday, setLastPlayedId } from '../store/store'
import { useChild } from '../store/useStore'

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

export const Done = ({ id }: { id: string }) => {
  const child = useChild()
  const [mood, setMood] = useState<string | null>(null)
  const [behaviors, setBehaviors] = useState<string[]>([])

  const activity = ACTIVITIES.find((a) => a.id === id) ?? null
  const bucket = child ? childBucket(child, isoToday()) : null
  const allowed = activity && bucket && activity.ageBuckets.includes(bucket)

  useEffect(() => {
    if (!allowed) navigate('#/home')
  }, [allowed])

  if (!allowed || !activity) return null

  const finish = (extras?: { mood?: string; behaviors?: string[] }) => {
    let autoRecorded = false
    try {
      autoRecorded = sessionStorage.getItem('auto_recorded_play') === `${activity.id}|${isoToday()}`
    } catch {}
    if (autoRecorded) {
      try {
        sessionStorage.removeItem('auto_recorded_play')
      } catch {}
    } else if (extras) addPlayRecord(activity.id, extras)
    else addPlayRecord(activity.id)
    setLastPlayedId(activity.id)
    try {
      sessionStorage.setItem('pick_next_play_idea', 'true')
    } catch {}
    navigate('#/progress')
  }

  const toggleBehavior = (v: string) =>
    setBehaviors((prev) => (prev.includes(v) ? prev.filter((b) => b !== v) : [...prev, v]))

  return (
    <AppShell active="home" hideNav={true}>
      <div className="card text-center mt-2 p-6 bg-white border border-border-subtle rounded-3xl shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
        <p className="emoji-kid text-6xl">{ACTIVITY_EMOJI[activity.id] ?? '🎉'}</p>
        <h1 className="mt-3 text-3xl font-black text-ink">Hebat!</h1>
        <p className="mt-1.5 text-sm font-semibold text-ink/70">
          Kalian sudah bermain <span className="font-extrabold text-ink">{activity.title}</span> selama <span className="font-extrabold text-ink">{activity.durationMin} menit</span>.
        </p>
      </div>

      <div className="card mt-4 p-5 bg-white border border-border-subtle rounded-3xl shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
        <h2 className="text-lg font-extrabold text-ink">Selesai bermain!</h2>
        <p className="text-xs font-semibold text-ink/50 mt-0.5">Bagaimana respons si kecil? Catatan ini untukmu, bukan penilaian.</p>

        <div className="grid grid-cols-4 gap-2 mt-4">
          {MOODS.map((o) => (
            <button
              key={o.v}
              type="button"
              data-mood={o.v}
              onClick={() => setMood(o.v)}
              className={`checkin-option flex flex-col items-center justify-center gap-1 p-2 rounded-2xl min-h-[72px] text-center ${
                mood === o.v ? ' is-selected' : ''
              }`}
            >
              <span className="text-2xl">{o.emoji}</span>
              <span className="text-[11px] font-bold leading-tight">{o.label}</span>
            </button>
          ))}
        </div>

        <div className="mt-5">
          <p className="text-xs font-extrabold uppercase tracking-wider text-ink/40 mb-2">Apa yang dilakukan si kecil?</p>
          <div className="flex flex-wrap gap-2">
            {BEHAVIORS.map((o) => (
              <button
                key={o.v}
                type="button"
                data-behavior={o.v}
                onClick={() => toggleBehavior(o.v)}
                className={`checkin-option rounded-xl py-2 px-3 text-xs font-bold${behaviors.includes(o.v) ? ' is-selected' : ''}`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2">
          <button
            type="button"
            className="btn btn-yellow w-full min-h-[50px] rounded-2xl text-base font-extrabold shadow-[0_2px_0_var(--color-ink)]"
            onClick={() => finish(mood ? { mood, behaviors } : { behaviors })}
          >
            Simpan catatan
          </button>
          <button
            type="button"
            className="checkin-option w-full min-h-[44px] rounded-2xl text-xs font-bold text-ink/60"
            onClick={() => finish()}
          >
            Lewati catatan
          </button>
        </div>
      </div>
    </AppShell>
  )
}
