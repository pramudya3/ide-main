import { useEffect, useRef, useState } from 'react'
import { AppShell } from '../components/AppShell'
import { ACTIVITIES, ACTIVITY_EMOJI, categoryFor } from '../data/activities'
import { findBankActivity } from '../data/bankActivities'
import { navigate } from '../router/useHashRoute'
import { addPlayRecord, isoToday, setLastPlayedId, updatePlayRecordFeedback } from '../store/store'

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
  const [mood, setMood] = useState<string | null>(null)
  const [behaviors, setBehaviors] = useState<string[]>([])
  const noteRef = useRef<HTMLTextAreaElement>(null)

  const bank = findBankActivity(id)
  const activity = ACTIVITIES.find((a) => a.id === id) ?? (bank ? {
    id: bank.id,
    title: bank.title,
    durationMin: 5,
    category: bank.category
  } : null)

  useEffect(() => {
    if (!activity) navigate('#/home')
  }, [activity])

  if (!activity) return null

  const finish = (extras?: { mood?: string; behaviors?: string[] }) => {
    let autoRecorded = false
    try {
      autoRecorded = sessionStorage.getItem('auto_recorded_play') === `${activity.id}|${isoToday()}`
    } catch {}
    const note = noteRef.current?.value.trim() ?? ''
    const mainActivity = ACTIVITIES.find((a) => a.id === id)
    const payload = {
      ...(bank
        ? { source: 'bank' as const, category: bank.category, title: bank.title }
        : mainActivity
          ? { category: categoryFor(mainActivity) }
          : {}),
      ...(extras ?? {}),
      ...(note ? { note } : {})
    }
    if (autoRecorded) {
      try {
        sessionStorage.removeItem('auto_recorded_play')
      } catch {}
      if (extras) updatePlayRecordFeedback(activity.id, extras)
    } else if (Object.keys(payload).length > 0) {
      addPlayRecord(activity.id, payload)
    } else {
      addPlayRecord(activity.id)
    }
    setLastPlayedId(activity.id)
    try {
      sessionStorage.setItem('pick_next_play_idea', 'true')
    } catch {}
    navigate('#/progress')
  }

  const toggleBehavior = (v: string) =>
    setBehaviors((prev) => (prev.includes(v) ? prev.filter((b) => b !== v) : [...prev, v]))

  const emoji = ACTIVITY_EMOJI[activity.id] ?? (bank ? (bank.category === 'belajar' ? '📚' : '🌱') : '🎉')

  return (
    <AppShell active="home" hideNav={true}>
      <div className="flex items-center justify-between mb-2">
        <button
          type="button"
          onClick={() => navigate('#/home')}
          aria-label="Tutup dan kembali ke beranda"
          className="btn btn-white min-h-[44px] px-3.5 text-xs font-extrabold inline-flex items-center gap-1.5"
        >
          ✕ Tutup
        </button>
      </div>

      <div className="card text-center mt-1 p-6">
        <p className="emoji-kid text-6xl">{emoji}</p>
        <h1 className="mt-3 text-2xl font-black tracking-tight text-ink">
          {bank?.category === 'mandiri' ? 'Bagus Sekali!' : 'Hebat!'}
        </h1>
        <p className="mt-1 text-sm font-bold text-ink/60 leading-relaxed">
          {bank?.category === 'belajar' ? (
            <>Kalian sudah belajar <span className="font-black text-ink">{activity.title}</span>.</>
          ) : bank?.category === 'mandiri' ? (
            <>Si kecil sudah melatih kemandirian <span className="font-black text-ink">{activity.title}</span>.</>
          ) : (
            <>Kalian sudah bermain <span className="font-black text-ink">{activity.title}</span> selama <span className="font-black text-ink">{activity.durationMin} menit</span>.</>
          )}
        </p>
      </div>

      <div className="card mt-4 p-5">
        <div className="pb-3 mb-3 border-b-2 border-border-subtle">
          <h2 className="text-base font-black text-ink">
            {bank?.category === 'belajar' ? 'Selesai belajar!' : bank?.category === 'mandiri' ? 'Selesai melatih kemandirian!' : 'Selesai bermain!'}
          </h2>
          <p className="text-xs font-bold text-ink/50 mt-1 leading-relaxed">Bagaimana respons si kecil? Catatan ini untukmu, bukan penilaian.</p>
        </div>

        <div className="grid grid-cols-4 gap-2 mt-4">
          {MOODS.map((o) => (
            <button
              key={o.v}
              type="button"
              data-mood={o.v}
              onClick={() => setMood(o.v)}
              className={`checkin-option flex flex-col items-center justify-center gap-1 p-2 rounded-2xl min-h-[76px] text-center ${
                mood === o.v ? ' is-selected' : ''
              }`}
            >
              <span className="text-2xl">{o.emoji}</span>
              <span className="text-[11px] font-extrabold leading-tight">{o.label}</span>
            </button>
          ))}
        </div>

        <div className="mt-5">
          <p className="text-xs font-black uppercase tracking-wide text-ink/50 mb-2">Apa yang dilakukan si kecil?</p>
          <div className="flex flex-wrap gap-2">
            {BEHAVIORS.map((o) => (
              <button
                key={o.v}
                type="button"
                data-behavior={o.v}
                onClick={() => toggleBehavior(o.v)}
                className={`checkin-option rounded-xl py-2 px-3 text-xs font-extrabold${behaviors.includes(o.v) ? ' is-selected' : ''}`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <p className="text-xs font-black uppercase tracking-wide text-ink/50 mb-2">Catatan untukmu · opsional</p>
          <textarea
            ref={noteRef}
            id="done-note"
            rows={3}
            maxLength={280}
            placeholder="Misalnya: petugas balok duluan, lalu excited minta main lagi..."
            className="input"
          />
        </div>

        <div className="mt-6 flex flex-col gap-2.5">
          <button
            type="button"
            className="btn btn-yellow w-full min-h-[52px] text-base font-black"
            onClick={() => finish(mood ? { mood, behaviors } : { behaviors })}
          >
            Simpan catatan
          </button>
          <button
            type="button"
            className="checkin-option w-full min-h-[48px] text-xs font-extrabold text-ink/60"
            onClick={() => finish()}
          >
            Lewati catatan
          </button>
        </div>
      </div>
    </AppShell>
  )
}
