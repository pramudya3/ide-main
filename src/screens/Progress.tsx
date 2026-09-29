import { useState } from 'react'
import { AppShell } from '../components/AppShell'
import { Chevron } from '../components/icons'
import { ACTIVITIES, ACTIVITY_EMOJI, CATEGORY_META, categoryFor } from '../data/activities'
import { milestonesForBucket } from '../data/milestones'
import { bucketLabel, childBucket } from '../lib/child'
import { countSkillPlays } from '../lib/skillStats'
import { getMonthlyPlayRecords, getPlayRecordsByDate, getPlayedDatesInRange, getWeekDays, getWeeklyPlayRecords, isoToday, setMilestoneCheck } from '../store/store'
import { useActiveChildren, useChild, useDayPhoto, useHistory, useLastPlayedId, useMilestoneChecks } from '../store/useStore'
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

const dateAria = (iso: string): string => {
  const d = new Date(Number(iso.slice(0, 4)), Number(iso.slice(5, 7)) - 1, Number(iso.slice(8, 10)))
  return `Pilih tanggal ${new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }).format(d)}`
}

const addDaysIso = (iso: string, delta: number): string => {
  const d = new Date(Number(iso.slice(0, 4)), Number(iso.slice(5, 7)) - 1, Number(iso.slice(8, 10)))
  d.setDate(d.getDate() + delta)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

interface WeekDay {
  dayName: string
  iso: string
}

const WeekStrip = ({
  week,
  selectedDate,
  playedDates,
  isoNow,
  onSelect,
  onPrev,
  onNext,
  nextDisabled
}: {
  week: WeekDay[]
  selectedDate: string
  playedDates: Set<string>
  isoNow: string
  onSelect: (iso: string) => void
  onPrev: () => void
  onNext: () => void
  nextDisabled: boolean
}) => (
  <div className="card p-4 bg-white border border-border-subtle rounded-3xl shadow-[0_4px_16px_rgba(0,0,0,0.03)] mb-4">
    <div className="flex items-center gap-1">
      <button
        type="button"
        aria-label="Minggu sebelumnya"
        onClick={onPrev}
        className="checkin-option w-11 min-h-[44px] rounded-xl p-0 shrink-0 flex items-center justify-center"
      >
        <Chevron className="w-[22px] h-[22px]" />
      </button>
      <p className="flex-1 text-center text-sm font-black text-ink">{monthLabel(week[0].iso)}</p>
      <button
        type="button"
        aria-label="Minggu berikutnya"
        onClick={onNext}
        disabled={nextDisabled}
        className="checkin-option w-11 min-h-[44px] rounded-xl p-0 shrink-0 disabled:opacity-40 flex items-center justify-center"
      >
        <Chevron className="w-[22px] h-[22px]" flip />
      </button>
    </div>
    <div data-testid="journal-date-strip" className="flex flex-1 items-center justify-between pt-2 tabular-nums">
      {week.map((d) => {
        const isDone = playedDates.has(d.iso)
        const selected = d.iso === selectedDate
        const future = d.iso > isoNow
        return (
          <button
            key={d.iso}
            type="button"
            data-date={d.iso}
            disabled={future}
            aria-current={selected ? 'date' : undefined}
            aria-label={dateAria(d.iso)}
            onClick={() => onSelect(d.iso)}
            className="rounded-2xl px-1 py-1 min-h-[44px] shrink-0 min-w-[44px] disabled:opacity-40"
          >
            <span className="flex flex-col items-center gap-1.5">
              <span className="text-[10px] font-bold text-ink/70">{d.dayName}</span>
              <span className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-black ${selected ? 'bg-pine text-white' : isDone ? 'bg-candy-mint text-ink' : 'text-ink/70'}`}>
                {selected || !isDone ? d.iso.slice(8, 10).replace(/^0/, '') : '✓'}
              </span>
            </span>
          </button>
        )
      })}
    </div>
  </div>
)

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
  const milestoneBucket = childBucket(activeChildren[0], isoNow) ?? activeChildren[0]?.bucket ?? '12-18'
  const milestoneChecks = useMilestoneChecks()

  const weeklyRecords = getWeeklyPlayRecords(isoNow, activeIds)
  const [weekOffset, setWeekOffset] = useState(0)
  const stripWeek = getWeekDays(addDaysIso(isoNow, weekOffset * 7))
  const playedStripDates = getPlayedDatesInRange(stripWeek[0].iso, stripWeek[stripWeek.length - 1].iso, activeIds)
  const weeklyMinutes = weeklyRecords.reduce((total, r) => {
    const act = ACTIVITIES.find((a) => a.id === r.activityId)
    return total + (act?.durationMin ?? 5)
  }, 0)
  const weeklyFocus = (() => {
    const counts = new Map<string, number>()
    for (const r of weeklyRecords) {
      const c = r.category ?? (ACTIVITIES.find((x) => x.id === r.activityId) ? categoryFor(ACTIVITIES.find((x) => x.id === r.activityId)!) : null)
      if (!c) continue
      counts.set(c, (counts.get(c) ?? 0) + 1)
    }
    return [...counts.entries()]
      .map(([key, count]) => ({ key, label: CATEGORY_META[key as keyof typeof CATEGORY_META].label, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 3)
  })()

  const dailyRecords = getPlayRecordsByDate(selectedDate, activeIds)
  const dailyIds = [...new Set(dailyRecords.map((r) => r.activityId))]
  const dailyNotes = new Map<string, string>()
  for (const r of dailyRecords) {
    if (r.note && !dailyNotes.has(r.activityId)) dailyNotes.set(r.activityId, r.note)
  }
  const dailyItems = dailyIds
    .map((id) => {
      const found = ACTIVITIES.find((a) => a.id === id)
      if (found) return { key: id, title: found.title, sub: `${found.durationMin} menit`, emoji: ACTIVITY_EMOJI[id] ?? '🧸', meta: CATEGORY_META[categoryFor(found)], href: `#/activity/${id}` }
      const rec = dailyRecords.find((r) => r.activityId === id)
      const cat = rec?.category ?? 'bermain'
      return { key: id, title: rec?.title ?? id, sub: CATEGORY_META[cat].label, emoji: '📝', meta: CATEGORY_META[cat], href: null as string | null }
    })
  const selectedPhoto = useDayPhoto(selectedDate)
  const isToday = selectedDate === isoNow

  return (
    <AppShell active="progress">
      <header className="mb-4">
        <h1 className="text-2xl font-black text-ink flex items-center gap-2">
          Jurnal & Progres <span>🌱</span>
        </h1>
        <p className="text-xs font-bold text-ink/50 mt-0.5">Bersama {child?.name ?? 'si kecil'}</p>
      </header>

      <WeekStrip
        week={stripWeek}
        selectedDate={selectedDate}
        playedDates={playedStripDates}
        isoNow={isoNow}
        onSelect={setSelectedDate}
        onPrev={() => setWeekOffset((o) => o - 1)}
        onNext={() => setWeekOffset((o) => Math.min(0, o + 1))}
        nextDisabled={weekOffset >= 0}
      />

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
          <div className="card p-5 bg-white border border-border-subtle rounded-3xl shadow-[0_4px_20px_rgba(0,0,0,0.04)] mb-4">
            <h2 className="text-sm font-extrabold text-ink">{isToday ? 'Hari Ini' : `Tanggal ${selectedDate}`}</h2>
            <p className="mt-1 inline-block rounded-full border-2 border-ink bg-candy-lime px-2.5 py-0.5 text-xs font-black">
              {dailyIds.length} aktivitas selesai
            </p>
            {selectedPhoto ? (
              <div data-testid="journal-photo" className="mt-3">
                <img
                  src={selectedPhoto.dataUrl}
                  alt={selectedPhoto.caption ? `Momen: ${selectedPhoto.caption}` : 'Momen hari ini'}
                  className="w-full max-h-56 object-cover rounded-2xl border-2 border-ink"
                />
                {selectedPhoto.caption ? <p className="mt-1.5 text-xs font-bold text-ink/70">{selectedPhoto.caption}</p> : null}
              </div>
            ) : null}
            {dailyItems.length ? (
              <ul className="mt-3 space-y-2.5">
                {dailyItems.map((a) => (
                  <li key={a.key} className="flex items-center gap-3 rounded-2xl border-2 border-ink bg-paper px-3 py-2">
                    <span className={`flex items-center justify-center w-11 h-11 rounded-2xl ${a.meta.tile} border border-ink/10 shrink-0 text-2xl`}>
                      {a.emoji}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className={`text-xs font-black ${a.meta.text}`}>{a.meta.label}</p>
                      <p className="text-sm font-black text-ink leading-tight truncate">{a.title}</p>
                      <p className="text-xs font-bold text-ink/60">{a.sub} • ✓ Selesai</p>
                      {dailyNotes.get(a.key) ? <p className="mt-0.5 text-xs font-bold text-ink/60">📝 {dailyNotes.get(a.key)}</p> : null}
                    </div>
                    {a.href ? (
                      <a href={a.href} className="text-xs font-black text-amber-900 bg-candy-yellow/40 px-3 py-1.5 rounded-xl">
                        Lihat →
                      </a>
                    ) : null}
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

          <div className="card mb-4 px-4 py-3 bg-white border border-border-subtle rounded-2xl flex items-center justify-between shadow-[0_4px_16px_rgba(0,0,0,0.03)]">
            <span className="text-xs font-extrabold text-ink">Minggu ini</span>
            <span className="text-xs font-bold text-ink/60 flex items-center gap-2">
              <span>🌱 {weeklyRecords.length}x bermain</span>
              <span>•</span>
              <span>⏱️ {weeklyMinutes} menit</span>
            </span>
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

          <div className="card p-5 bg-white border border-border-subtle rounded-3xl shadow-[0_4px_20px_rgba(0,0,0,0.04)] mb-4">
            <h2 className="text-sm font-extrabold text-ink">Tonggak {bucketLabel(milestoneBucket)}</h2>
            <p className="mt-1 text-xs font-semibold text-ink/50">Setiap anak berbeda kecepatannya. Centang yang sudah terlihat, ini stimulasi bukan target wajib.</p>
            <ul data-testid="milestone-list" className="mt-3 space-y-2">
              {milestonesForBucket(milestoneBucket).map((m) => {
                const done = milestoneChecks[m.id] !== undefined
                return (
                  <li key={m.id}>
                    <button
                      type="button"
                      onClick={() => setMilestoneCheck(m.id, !done)}
                      className={`checkin-option w-full min-h-[48px] rounded-2xl px-3.5 py-2 text-left text-sm font-extrabold flex items-center gap-2.5${done ? ' is-selected' : ''}`}
                    >
                      <span className={`w-6 h-6 shrink-0 rounded-full border-2 border-ink flex items-center justify-center text-xs font-black ${done ? 'bg-candy-mint' : 'bg-white'}`}>
                        {done ? '✓' : ''}
                      </span>
                      <span className="flex-1">{m.text}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
            <p className="mt-3 text-xs font-semibold text-ink/50">Bukan penilaian dokter. Bila ada yang dikhawatirkan, konsultasikan ke dokter anak ya, Bunda.</p>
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
