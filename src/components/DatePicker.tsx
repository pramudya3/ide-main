import { useEffect, useId, useState } from 'react'

const MONTH_NAMES = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
]

interface DatePickerProps {
  id?: string
  value: string
  onChange: (isoDate: string) => void
  min?: string
  max?: string
  className?: string
}

const pad = (n: number) => String(n).padStart(2, '0')

const daysInMonth = (year: number, month: number) => new Date(year, month, 0).getDate()

export const DatePicker = ({ id, value, onChange, min, max, className = '' }: DatePickerProps) => {
  const autoId = useId()
  const baseId = id || autoId

  const [currY, currM, currD] = value ? value.split('-').map(Number) : [NaN, NaN, NaN]

  const [localYear, setLocalYear] = useState<string>(!Number.isNaN(currY) ? String(currY) : '')
  const [localMonth, setLocalMonth] = useState<string>(!Number.isNaN(currM) ? String(currM) : '')
  const [localDay, setLocalDay] = useState<string>(!Number.isNaN(currD) ? String(currD) : '')

  useEffect(() => {
    if (value) {
      const [y, m, d] = value.split('-').map(Number)
      if (!Number.isNaN(y)) setLocalYear(String(y))
      if (!Number.isNaN(m)) setLocalMonth(String(m))
      if (!Number.isNaN(d)) setLocalDay(String(d))
    } else {
      setLocalYear('')
      setLocalMonth('')
      setLocalDay('')
    }
  }, [value])

  const now = new Date()
  const currentYear = now.getFullYear()
  const minYear = min ? Number(min.slice(0, 4)) : currentYear - 3
  const maxYear = max ? Number(max.slice(0, 4)) : currentYear

  const years: number[] = []
  for (let y = maxYear; y >= minYear; y--) {
    years.push(y)
  }

  const maxDays = localYear && localMonth
    ? daysInMonth(Number(localYear), Number(localMonth))
    : 31

  const days = Array.from({ length: maxDays }, (_, i) => i + 1)

  const handleYearChange = (newYear: string) => {
    setLocalYear(newYear)
    if (newYear && localMonth && localDay) {
      const daysCount = daysInMonth(Number(newYear), Number(localMonth))
      const validDay = Math.min(Number(localDay), daysCount)
      onChange(`${newYear}-${pad(Number(localMonth))}-${pad(validDay)}`)
    }
  }

  const handleMonthChange = (newMonth: string) => {
    setLocalMonth(newMonth)
    if (localYear && newMonth && localDay) {
      const daysCount = daysInMonth(Number(localYear), Number(newMonth))
      const validDay = Math.min(Number(localDay), daysCount)
      onChange(`${localYear}-${pad(Number(newMonth))}-${pad(validDay)}`)
    }
  }

  const handleDayChange = (newDay: string) => {
    setLocalDay(newDay)
    if (localYear && localMonth && newDay) {
      const daysCount = daysInMonth(Number(localYear), Number(localMonth))
      const validDay = Math.min(Number(newDay), daysCount)
      onChange(`${localYear}-${pad(Number(localMonth))}-${pad(validDay)}`)
    }
  }

  const selectCls =
    'input min-h-[52px] text-sm sm:text-base font-bold bg-white text-ink appearance-none cursor-pointer pr-6 pl-2.5 tracking-tight'

  return (
    <div className={`space-y-1.5 ${className}`}>
      <div className="grid grid-cols-12 gap-1.5 sm:gap-2">
        <div className="relative col-span-3">
          <label htmlFor={`${baseId}-day`} className="sr-only">Hari</label>
          <select
            id={`${baseId}-day`}
            value={localDay}
            onChange={(e) => handleDayChange(e.target.value)}
            className={selectCls}
          >
            <option value="" disabled>Tgl</option>
            {days.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 text-[10px] text-ink/40 font-black">▼</span>
        </div>

        <div className="relative col-span-5">
          <label htmlFor={`${baseId}-month`} className="sr-only">Bulan</label>
          <select
            id={`${baseId}-month`}
            value={localMonth}
            onChange={(e) => handleMonthChange(e.target.value)}
            className={selectCls}
          >
            <option value="" disabled>Bulan</option>
            {MONTH_NAMES.map((name, idx) => (
              <option key={name} value={idx + 1}>
                {name}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 text-[10px] text-ink/40 font-black">▼</span>
        </div>

        <div className="relative col-span-4">
          <label htmlFor={`${baseId}-year`} className="sr-only">Tahun</label>
          <select
            id={`${baseId}-year`}
            value={localYear}
            onChange={(e) => handleYearChange(e.target.value)}
            className={selectCls}
          >
            <option value="" disabled>Thn</option>
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 text-[10px] text-ink/40 font-black">▼</span>
        </div>
      </div>
      <input
        type="hidden"
        id={id}
        name={id}
        value={value}
        data-testid={id ? `${id}-hidden` : undefined}
      />
    </div>
  )
}
