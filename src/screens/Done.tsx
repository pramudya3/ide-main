import { useEffect, useState } from 'react'
import { AppShell } from '../components/AppShell'
import { Btn, Card, SectionLabel } from '../components/Ui'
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
    if (extras) addPlayRecord(activity.id, extras)
    else addPlayRecord(activity.id)
    setLastPlayedId(activity.id)
    navigate('#/progress')
  }

  const toggleBehavior = (v: string) =>
    setBehaviors((prev) => (prev.includes(v) ? prev.filter((b) => b !== v) : [...prev, v]))

  return (
    <AppShell active="home">
      <Card solid="mint" className="text-center mt-4">
        <p className="emoji-kid text-5xl">{ACTIVITY_EMOJI[activity.id] ?? '🎉'}</p>
        <h1 className="mt-2 text-2xl font-extrabold">Hebat!</h1>
        <p className="mt-1 text-sm font-semibold text-ink/60">
          Kalian sudah bermain {activity.title} selama {activity.durationMin} menit.
        </p>
      </Card>
      <Card className="mt-4">
        <h2 className="text-lg font-extrabold">Selesai bermain!</h2>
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
    </AppShell>
  )
}
