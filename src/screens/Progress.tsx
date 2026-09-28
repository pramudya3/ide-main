import { useState } from 'react'
import { AppShell } from '../components/AppShell'
import { ACTIVITIES, ACTIVITY_EMOJI } from '../data/activities'
import { countSkillPlays } from '../lib/skillStats'
import { getMonthlyPlayRecords, getPlayRecordsByDate, getWeekDays, getWeeklyPlayRecords, isoToday } from '../store/store'
import { useActiveChildren, useChild, useHistory, useLastPlayedId } from '../store/useStore'
import { shareActivity } from './share'
import { SkillInfoModal } from '../components/SkillInfoModal'

const stageFor = (count: number): { emoji: string; label: string } => {
  if (count >= 30) return { emoji: '🌸', label: 'Taman Mekar' }
  if (count >= 14) return { emoji: '🌳', label: 'Taman Rindang' }
  if (count >= 7) return { emoji: '🌿', label: 'Taman Tumbuh' }
  return { emoji: '🌱', label: 'Taman Benih' }
}

const monthLabel = (iso: string): string => {
  const [y, m] = iso.split('-').map(Number)
  return new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric' }).format(new Date(y, m - 1, 1))
}

export const Progress = () => {
  const [tab, setTab] = useState<'aktivitas' | 'perkembangan'>('aktivitas')
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null)
  const child = useChild()
  const activeChildren = useActiveChildren()
  const lastPlayedId = useLastPlayedId()
  useHistory()
  const activeIds = activeChildren.map((c) => c.id)
  const isoNow = isoToday()
  const [selectedDate, setSelectedDate] = useState(isoNow)
  const monthlyRecords = getMonthlyPlayRecords(isoNow, activeIds)
  const count = monthlyRecords.length
  const stage = stageFor(count)
  const pct = Math.min(100, Math.round((count / 30) * 100))
  const lastPlayed = ACTIVITIES.find((a) => a.id === lastPlayedId) ?? null
  const focus = countSkillPlays(monthlyRecords)

  const weekDays = getWeekDays(selectedDate)
  const weeklyRecords = getWeeklyPlayRecords(isoNow, activeIds)
  const playedDatesThisWeek = new Set(weeklyRecords.map((r) => r.date))
  const weeklyMinutes = weeklyRecords.reduce((total, r) => {
    const act = ACTIVITIES.find((a) => a.id === r.activityId)
    return total + (act?.durationMin ?? 5)
  }, 0)
  const weeklyFocus = countSkillPlays(weeklyRecords).slice(0, 3)

  const dailyRecords = getPlayRecordsByDate(selectedDate, activeIds)
  const dailyIds = [...new Set(dailyRecords.map((r) => r.activityId))]
  const dailyItems = dailyIds
    .map((id) => ACTIVITIES.find((a) => a.id === id))
    .filter((a): a is NonNullable<typeof a> => !!a)
  const isToday = selectedDate === isoNow

  return (
    <AppShell active="progress">
      <header className="mb-4">
        <h1 className="text-2xl font-black text-ink flex items-center gap-2">
          Jurnal & Progres <span>🌱</span>
        </h1>
        <p className="text-xs font-bold text-ink/50 mt-0.5">Bersama {child?.name ?? 'si kecil'}</p>
      </header>

      <div className="mb-4 grid grid-cols-2 gap-2">
        <button
          type="button"
          data-testid="tab-aktivitas"
          onClick={() => setTab('aktivitas')}
          className={`checkin-option min-h-[48px] rounded-2xl text-sm font-extrabold${tab === 'aktivitas' ? ' is-selected' : ''}`}
        >
          Aktivitas
        </button>
        <button
          type="button"
          data-testid="tab-perkembangan"
          onClick={() => setTab('perkembangan')}
          className={`checkin-option min-h-[48px] rounded-2xl text-sm font-extrabold${tab === 'perkembangan' ? ' is-selected' : ''}`}
        >
          Perkembangan
        </button>
      </div>

      {tab === 'aktivitas' ? (
        <div>
          <div className="card p-4 bg-white border border-border-subtle rounded-3xl shadow-[0_4px_16px_rgba(0,0,0,0.03)] mb-4">
            <p className="text-center text-sm font-black text-ink">{monthLabel(selectedDate)}</p>
            <div data-testid="journal-date-strip" className="flex justify-between items-center pt-2">
              {weekDays.map((d) => {
                const isDone = playedDatesThisWeek.has(d.iso)
                const selected = d.iso === selectedDate
                return (
                  <button
                    key={d.iso}
                    type="button"
                    data-date={d.iso}
                    onClick={() => setSelectedDate(d.iso)}
                    className={`rounded-2xl px-1 py-1 min-h-[44px]${selected ? ' bg-candy-yellow/40' : ''}`}
                  >
                    <div className="flex flex-col items-center gap-1.5">
                      <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${isDone ? 'bg-emerald-600 text-white font-extrabold' : 'bg-paper text-ink/40'}`}>
                        {isDone ? '✓' : '•'}
                      </span>
                      <span className="text-[10px] font-bold text-ink/50">{d.dayName}</span>
                      <span className="text-[10px] font-black text-ink/70">{d.iso.slice(8, 10)}</span>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="card p-5 bg-white border border-border-subtle rounded-3xl shadow-[0_4px_20px_rgba(0,0,0,0.04)] mb-4">
            <h2 className="text-sm font-extrabold text-ink">{isToday ? 'Hari Ini' : `Tanggal ${selectedDate}`}</h2>
            <p className="mt-1 inline-block rounded-full border-2 border-ink bg-candy-lime px-2.5 py-0.5 text-xs font-black">
              {dailyIds.length} dari 5 aktivitas selesai
            </p>
            {dailyItems.length ? (
              <ul className="mt-3 space-y-2.5">
                {dailyItems.map((a) => (
                  <li key={a.id} className="flex items-center gap-3 rounded-2xl border-2 border-ink bg-paper px-3 py-2">
                    <span className="text-2xl">{ACTIVITY_EMOJI[a.id] ?? '🧸'}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-black text-ink leading-tight truncate">{a.title}</p>
                      <p className="text-xs font-bold text-ink/60">{a.durationMin} menit • ✓ Selesai</p>
                    </div>
                    <a href={`#/activity/${a.id}`} className="text-xs font-black text-amber-900 bg-candy-yellow/40 px-3 py-1.5 rounded-xl">
                      Lihat →
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-xs font-semibold text-ink/50">Belum ada aktivitas tercatat hari ini.</p>
            )}
          </div>

          <div className="card p-5 bg-white border border-border-subtle rounded-3xl shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
            <h2 className="text-sm font-extrabold text-ink">Ringkasan Minggu Ini</h2>
            <p className="mt-1 text-sm font-black text-ink">
              🌱 {weeklyRecords.length}x bermain • ⏱️ {weeklyMinutes} menit
            </p>
            {weeklyFocus.length ? (
              <ul className="mt-2 space-y-1.5">
                {weeklyFocus.map((s) => (
                  <li key={s.key} className="flex items-center justify-between text-xs font-bold text-ink/80">
                    <span>{s.label}</span>
                    <span className="font-extrabold text-ink bg-paper px-2 py-0.5 rounded-lg border border-border-subtle/40">{s.count}x</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-1 text-xs font-semibold text-ink/50">Mainkan aktivitas pertama minggu ini yuk.</p>
            )}
          </div>
        </div>
      ) : (
        <div>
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
                    <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${isDone ? 'bg-emerald-600 text-white font-extrabold' : 'bg-paper text-ink/40'}`}>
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

          <SkillInfoModal skillKey={selectedSkill} onClose={() => setSelectedSkill(null)} />
        </div>
      )}
    </AppShell>
  )
}
