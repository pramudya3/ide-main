import { ACTIVITIES, ACTIVITY_EMOJI, CATEGORY_META, categoryFor } from '../data/activities'
import { findBankActivity } from '../data/bankActivities'
import { bankEmoji } from '../data/bankEmoji'
import { localIso } from './child'
import type { DayPhoto, JournalNote, PlayRecord } from './types'

const DAY_NAMES = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'] as const

const dateOf = (iso: string): Date =>
  new Date(Number(iso.slice(0, 4)), Number(iso.slice(5, 7)) - 1, Number(iso.slice(8, 10)))

const parts = (iso: string): [number, number, number] => [
  Number(iso.slice(0, 4)),
  Number(iso.slice(5, 7)),
  Number(iso.slice(8, 10))
]

export const monthKey = (iso: string): string => `${iso.slice(0, 4)}-${iso.slice(5, 7)}`

export const monthStart = (iso: string): string => `${iso.slice(0, 4)}-${iso.slice(5, 7)}-01`

export const shiftMonth = (iso: string, delta: number): string => {
  const [y, m] = parts(iso)
  const target = new Date(y, m - 1 + delta, 1)
  return localIso(target)
}

export const addDays = (iso: string, delta: number): string => {
  const [y, m, d] = parts(iso)
  return localIso(new Date(y, m - 1, d + delta))
}

export const daysInMonth = (iso: string): number => {
  const [y, m] = parts(iso)
  return new Date(y, m, 0).getDate()
}

export const monthLabel = (iso: string): string =>
  new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric' }).format(dateOf(monthStart(iso)))

export const monthRangeLabel = (iso: string): string => {
  const [y, m] = parts(iso)
  const total = daysInMonth(iso)
  const monthName = new Intl.DateTimeFormat('id-ID', { month: 'long' }).format(new Date(y, m - 1, 1))
  return `1–${total} ${monthName} ${y}`
}

export const longDateLabel = (iso: string): string =>
  new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(dateOf(iso))

export const shortDateLabel = (iso: string): string => {
  const [y, m, d] = parts(iso)
  return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short' }).format(new Date(y, m - 1, d))
}

export const stampLabel = (iso: string): string => {
  const [y, m, d] = parts(iso)
  return new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'short' }).format(
    new Date(y, m - 1, d)
  )
}

export const dayMonthLabel = (iso: string): { day: string; month: string } => {
  const [y, m, d] = parts(iso)
  return {
    day: String(d),
    month: new Intl.DateTimeFormat('id-ID', { month: 'short' }).format(new Date(y, m - 1, d))
  }
}

export const ariaDateLabel = (iso: string): string => `Pilih tanggal ${longDateLabel(iso)}`

export const sameMonth = (a: string, b: string): boolean => monthKey(a) === monthKey(b)

export interface WeekDay {
  dayName: string
  iso: string
}

export const weekOf = (iso: string): WeekDay[] => {
  const ref = dateOf(iso)
  const offset = (ref.getDay() + 6) % 7
  const monday = new Date(ref.getFullYear(), ref.getMonth(), ref.getDate() - offset)
  return DAY_NAMES.map((dayName, index) => {
    const current = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + index)
    return { dayName, iso: localIso(current) }
  })
}

export const weekRangeLabel = (week: WeekDay[]): string => {
  const first = parts(week[0].iso)
  const last = parts(week[week.length - 1].iso)
  const short = (value: [number, number, number]): string =>
    new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short' }).format(
      new Date(value[0], value[1] - 1, value[2])
    )
  if (first[0] === last[0]) return `${short(first)} – ${short(last)}`
  return `${short(first)} ${first[0]} – ${short(last)} ${last[0]}`
}

export const activityMinutes = (activityId: string): number => {
  const found = ACTIVITIES.find((a) => a.id === activityId)
  return found?.durationMin ?? 5
}

export const recordTitle = (record: PlayRecord): string => {
  const found = ACTIVITIES.find((a) => a.id === record.activityId)
  if (found) return found.title
  return findBankActivity(record.activityId)?.title ?? record.title ?? 'Aktivitas'
}

const MANUAL_PREFIX = 'manual:'

export const isManualRecord = (record: PlayRecord): boolean =>
  record.activityId.startsWith(MANUAL_PREFIX) || record.source === 'manual'

export const recordEmoji = (record: PlayRecord): string => {
  const found = ACTIVITIES.find((a) => a.id === record.activityId)
  if (found) return ACTIVITY_EMOJI[found.id] ?? '🧸'
  if (findBankActivity(record.activityId)) return bankEmoji(record.activityId)
  return '🧸'
}
export const recordCategory = (record: PlayRecord): 'bermain' | 'belajar' | 'mandiri' => {
  if (record.category) return record.category
  const found = ACTIVITIES.find((a) => a.id === record.activityId)
  if (found) return categoryFor(found)
  return 'bermain'
}

export const recordMeta = (record: PlayRecord) => CATEGORY_META[recordCategory(record)]

export const recordsFor = (history: PlayRecord[], childId: string): PlayRecord[] =>
  history.filter((record) => record.childId === childId)

export interface DayLog {
  date: string
  ids: string[]
  count: number
  minutes: number
  emojis: string[]
  records: PlayRecord[]
}

export const logsByDate = (records: PlayRecord[]): DayLog[] => {
  const byDate = new Map<string, PlayRecord[]>()
  for (const record of records) {
    const bucket = byDate.get(record.date)
    if (bucket) bucket.push(record)
    else byDate.set(record.date, [record])
  }
  return [...byDate.entries()]
    .sort((a, b) => b[0].localeCompare(a[0]))
    .map(([date, items]) => {
      const firstOf: PlayRecord[] = []
      const seenIds = new Set<string>()
      for (const record of items) {
        if (seenIds.has(record.activityId)) continue
        seenIds.add(record.activityId)
        firstOf.push(record)
      }
      return {
        date,
        ids: firstOf.map((r) => r.activityId),
        count: items.length,
        minutes: items.reduce((total, r) => total + activityMinutes(r.activityId), 0),
        emojis: firstOf.map(recordEmoji),
        records: items
      }
    })
}

export const logsForMonth = (logs: DayLog[], monthIso: string): DayLog[] => {
  const key = monthKey(monthIso)
  return logs.filter((log) => monthKey(log.date) === key)
}

export const logsInRange = (logs: DayLog[], startIso: string, endIso: string): DayLog[] =>
  logs.filter((log) => log.date >= startIso && log.date <= endIso)

export interface MonthSummary {
  count: number
  minutes: number
  activeDays: number
  totalDays: number
}

export const monthSummary = (logs: DayLog[], monthIso: string): MonthSummary => {
  const scoped = logsForMonth(logs, monthIso)
  return {
    count: scoped.reduce((total, log) => total + log.count, 0),
    minutes: scoped.reduce((total, log) => total + log.minutes, 0),
    activeDays: scoped.length,
    totalDays: daysInMonth(monthIso)
  }
}

export interface JournalEntry {
  key: string
  date: string
  text: string
  kind: 'catatan' | 'momen'
  deletable: boolean
}

export const journalEntries = (
  childId: string,
  notes: JournalNote[],
  photos: Record<string, DayPhoto>
): JournalEntry[] => {
  const own: JournalEntry[] = notes
    .filter((note) => note.childId === childId)
    .map((note) => ({ key: note.id, date: note.date, text: note.text, kind: 'catatan' as const, deletable: true }))

  const fromPhotos: JournalEntry[] = Object.entries(photos)
    .filter(([, photo]) => photo.caption?.trim())
    .map(([date, photo]) => ({
      key: `foto-${date}`,
      date,
      text: (photo.caption ?? '').trim(),
      kind: 'momen' as const,
      deletable: false
    }))

  return [...own, ...fromPhotos].sort(
    (a, b) => b.date.localeCompare(a.date) || (a.kind === b.kind ? 0 : a.kind === 'catatan' ? -1 : 1)
  )
}

export const positiveSeen = (text: string): string => {
  const lower = text.charAt(0).toLowerCase() + text.slice(1)
  return `Mulai ${lower}`
}
