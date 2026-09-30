import { Chevron } from './icons'
import { ariaDateLabel, monthLabel, shiftMonth, weekOf, weekRangeLabel } from '../lib/journal'

interface MonthStripProps {
  monthIso: string
  selectedDate: string
  playedDates: Set<string>
  isoNow: string
  onSelect: (iso: string) => void
  onMonthChange: (iso: string) => void
}

export const MonthStrip = ({ monthIso, selectedDate, playedDates, isoNow, onSelect, onMonthChange }: MonthStripProps) => {
  const week = weekOf(selectedDate)
  const span = weekRangeLabel(week)
  const atNow = monthIso.slice(0, 7) === isoNow.slice(0, 7)

  return (
    <section
      data-testid="journal-date-strip"
      aria-label={`Kalender ${monthLabel(monthIso)}`}
      className="card mt-4 p-3"
    >
      <div className="flex items-center justify-between gap-1">
        <button
          type="button"
          aria-label="Bulan sebelumnya"
          onClick={() => onMonthChange(shiftMonth(monthIso, -1))}
          className="checkin-option grid h-11 w-11 shrink-0 place-items-center rounded-xl p-0"
        >
          <Chevron className="h-[22px] w-[22px]" />
        </button>
        <div className="min-w-0 flex-1 text-center">
          <p className="truncate text-sm font-black text-ink">{monthLabel(monthIso)}</p>
          <p data-testid="journal-week-span" className="mt-0.5 truncate text-[11px] font-bold text-ink/75">
            {span}
          </p>
        </div>
        <button
          type="button"
          aria-label="Bulan berikutnya"
          disabled={atNow}
          onClick={() => onMonthChange(shiftMonth(monthIso, 1))}
          className="checkin-option grid h-11 w-11 shrink-0 place-items-center rounded-xl p-0 disabled:opacity-40"
        >
          <Chevron className="h-[22px] w-[22px]" flip />
        </button>
      </div>

      <div className="mt-2.5 flex">
        {week.map((day) => (
          <span key={day.iso} aria-hidden="true" className="flex-1 text-center text-[11px] font-bold text-ink/75">
            {day.dayName}
          </span>
        ))}
      </div>

      <div className="mt-0.5 flex">
        {week.map((day) => {
          const done = playedDates.has(day.iso)
          const selected = day.iso === selectedDate
          const future = day.iso > isoNow
          return (
            <button
              key={day.iso}
              type="button"
              data-date={day.iso}
              data-done={done ? 'true' : 'false'}
              data-luar={day.iso.slice(0, 7) === monthIso.slice(0, 7) ? 'false' : 'true'}
              disabled={future}
              aria-current={selected ? 'date' : undefined}
              aria-label={ariaDateLabel(day.iso)}
              onClick={() => onSelect(day.iso)}
              className="kalan-cell"
            >
              <span className="kalan-angka">{day.iso.slice(8, 10).replace(/^0/, '')}</span>
              {done ? <span className="kalan-titik" aria-hidden="true" /> : <span className="h-1" aria-hidden="true" />}
            </button>
          )
        })}
      </div>
    </section>
  )
}
