import { useState } from 'react'
import { AppShell } from '../components/AppShell'
import { ACTIVITIES } from '../data/activities'
import { countSkillPlays } from '../lib/skillStats'
import { getMonthlyPlayRecords, getWeekDays, getWeeklyPlayRecords, isoToday } from '../store/store'
import { useActiveChildren, useChild, useHistory, useLastPlayedId } from '../store/useStore'
import { shareActivity } from './share'
import { SkillInfoModal } from '../components/SkillInfoModal'

const stageFor = (count: number): { emoji: string; label: string } => {
  if (count >= 30) return { emoji: '🌸', label: 'Taman Mekar' }
  if (count >= 14) return { emoji: '🌳', label: 'Taman Rindang' }
  if (count >= 7) return { emoji: '🌿', label: 'Taman Tumbuh' }
  return { emoji: '🌱', label: 'Taman Benih' }
}

export const Progress = () => {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null)
  const child = useChild()
  const activeChildren = useActiveChildren()
  const lastPlayedId = useLastPlayedId()
  useHistory()
  const activeIds = activeChildren.map((c) => c.id)
  const isoNow = isoToday()
  const monthlyRecords = getMonthlyPlayRecords(isoNow, activeIds)
  const count = monthlyRecords.length
  const stage = stageFor(count)
  const pct = Math.min(100, Math.round((count / 30) * 100))
  const lastPlayed = ACTIVITIES.find((a) => a.id === lastPlayedId) ?? null
  const focus = countSkillPlays(monthlyRecords)

  const weekDays = getWeekDays(isoNow)
  const weeklyRecords = getWeeklyPlayRecords(isoNow, activeIds)
  const playedDatesThisWeek = new Set(weeklyRecords.map((r) => r.date))
  const weeklyMinutes = weeklyRecords.reduce((total, r) => {
    const act = ACTIVITIES.find((a) => a.id === r.activityId)
    return total + (act?.durationMin ?? 5)
  }, 0)

  return (
    <AppShell active="progress">
      <header className="mb-4">
        <h1 className="text-2xl font-black text-ink flex items-center gap-2">
          Perjalanan Bermain <span>🌱</span>
        </h1>
        <p className="text-xs font-bold text-ink/50 mt-0.5">Bersama {child?.name ?? 'si kecil'}</p>
      </header>

      {lastPlayed ? (
        <div className="card mb-4 p-4 bg-white border border-border-subtle rounded-2xl flex items-center justify-between shadow-[0_4px_16px_rgba(0,0,0,0.03)] card-enter">
          <div>
            <p className="text-xs font-bold text-ink/50">Baru selesai dimainkan:</p>
            <p className="text-sm font-extrabold text-ink leading-snug mt-0.5">{lastPlayed.title}</p>
          </div>
          <button
            type="button"
            className="checkin-option px-3 py-1.5 min-h-[36px] text-xs font-extrabold rounded-xl"
            onClick={() => shareActivity(lastPlayed)}
          >
            Bagikan
          </button>
        </div>
      ) : null}

      <div className="card p-4 bg-white border border-border-subtle rounded-3xl shadow-[0_4px_16px_rgba(0,0,0,0.03)] mb-4">
        <div className="flex items-center justify-between text-xs font-bold text-ink/60 mb-3">
          <span className="font-extrabold text-ink">Minggu ini</span>
          <span className="flex items-center gap-2">
            <span>🌱 {weeklyRecords.length}x bermain</span>
            <span>•</span>
            <span>⏱️ {weeklyMinutes} menit</span>
          </span>
        </div>
        <div className="flex justify-between items-center pt-1">
          {weekDays.map((d) => {
            const isDone = playedDatesThisWeek.has(d.iso)
            return (
              <div key={d.dayName} className="flex flex-col items-center gap-1.5">
                <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                  isDone ? 'bg-emerald-600 text-white font-extrabold' : 'bg-paper text-ink/40'
                }`}>
                  {isDone ? '✓' : '•'}
                </span>
                <span className="text-[10px] font-bold text-ink/50">{d.dayName}</span>
              </div>
            )
          })}
        </div>
      </div>

      <div className="card p-5 bg-white border border-border-subtle rounded-3xl text-center shadow-[0_4px_20px_rgba(0,0,0,0.04)] mb-4">
        <p className="text-xs font-extrabold uppercase tracking-wider text-ink/40 mb-2">Taman Bermain</p>
        <div className="my-2 flex justify-center items-center gap-2 h-20">
          <span className="text-4xl filter drop-shadow">🌱</span>
          <span className="text-5xl filter drop-shadow">{stage.emoji}</span>
          <span className="text-4xl filter drop-shadow">🌿</span>
        </div>
        <p className="text-base font-extrabold text-emerald-800 bg-emerald-50 inline-block px-3 py-1 rounded-full border border-emerald-100 mt-1">
          {count} aktivitas selesai
        </p>
        <p className="text-xs font-semibold text-ink/60 mt-2">
          {pct >= 100 ? 'Bulan ini luar biasa subur!' : 'Semangat terus menemani si kecil tumbuh mekar!'}
        </p>
      </div>

      <div className="card p-5 bg-white border border-border-subtle rounded-3xl shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-extrabold text-ink">Yang sudah dieksplorasi</h2>
          <span className="text-[11px] font-bold text-ink/40">Ketuk untuk detail 💡</span>
        </div>
        {focus.length ? (
          <ul className="space-y-2">
            {focus.map((s) => (
              <li key={s.key}>
                <button
                  type="button"
                  onClick={() => setSelectedSkill(s.key)}
                  className="w-full flex items-center justify-between text-xs font-bold p-2 -mx-2 rounded-xl hover:bg-paper/80 transition-colors text-left cursor-pointer"
                >
                  <span className="flex items-center gap-2 text-ink/80">
                    <span className="w-2 h-2 rounded-full bg-candy-yellow shrink-0"></span>
                    <span>{s.label}</span>
                    <span className="text-[10px] text-ink/35">ℹ️</span>
                  </span>
                  <span className="font-extrabold text-ink bg-paper px-2 py-0.5 rounded-lg border border-border-subtle/40">
                    {s.count}x
                  </span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs font-semibold text-ink/50">Belum ada aktivitas tercatat bulan ini.</p>
        )}
      </div>

      <SkillInfoModal
        skillKey={selectedSkill}
        onClose={() => setSelectedSkill(null)}
      />
    </AppShell>
  )
}
