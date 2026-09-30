import { describe, it, expect } from 'vitest'
import {
  addDays,
  dayMonthLabel,
  journalEntries,
  logsByDate,
  logsForMonth,
  logsInRange,
  longDateLabel,
  monthKey,
  monthLabel,
  monthRangeLabel,
  monthStart,
  positiveSeen,
  recordEmoji,
  recordMeta,
  recordTitle,
  recordsFor,
  sameMonth,
  shiftMonth,
  weekOf,
  weekRangeLabel
} from './journal'
import type { DayPhoto, JournalNote, PlayRecord } from './types'

const rec = (date: string, activityId: string, childId = 'k1', extra: Partial<PlayRecord> = {}): PlayRecord => ({
  id: `${date}-${activityId}`,
  date,
  activityId,
  childId,
  ...extra
})

describe('kalender', () => {
  it('weekOf selalu mengembalikanSen sampai Min di minggu yang sama', () => {
    const week = weekOf('2026-09-30')
    expect(week.map((d) => d.dayName)).toEqual(['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'])
    expect(week.map((d) => d.iso)).toEqual([
      '2026-09-28',
      '2026-09-29',
      '2026-09-30',
      '2026-10-01',
      '2026-10-02',
      '2026-10-03',
      '2026-10-04'
    ])
  })

  it('weekOf untuk hari Senin dan Minggu tetap di minggu yang benar', () => {
    expect(weekOf('2026-09-28')[0].iso).toBe('2026-09-28')
    expect(weekOf('2026-10-04')[6].iso).toBe('2026-10-04')
  })

  it('rentang minggu jujur saat melintasi bulan dan tahun', () => {
    expect(weekRangeLabel(weekOf('2026-09-30'))).toBe('28 Sep – 4 Okt')
    expect(weekRangeLabel(weekOf('2026-09-28'))).toBe('28 Sep – 4 Okt')
    expect(weekRangeLabel(weekOf('2027-01-03'))).toBe('28 Des 2026 – 3 Jan 2027')
  })

  it('bulan berpindah satu bulan dan melewati tahun dengan benar', () => {
    expect(shiftMonth('2026-09-15', -1)).toBe('2026-08-01')
    expect(shiftMonth('2026-01-15', -1)).toBe('2025-12-01')
    expect(shiftMonth('2026-12-15', 1)).toBe('2027-01-01')
    expect(shiftMonth('2026-02-15', 12)).toBe('2027-02-01')
  })

  it('bulan berjalan dan tahun berganti, addDays melewati bulan dan tahun', () => {
    expect(monthKey('2026-09-30')).toBe('2026-09')
    expect(sameMonth('2026-09-01', '2026-09-30')).toBe(true)
    expect(sameMonth('2026-09-30', '2026-10-01')).toBe(false)
    expect(addDays('2026-09-30', 1)).toBe('2026-10-01')
    expect(addDays('2026-01-01', -1)).toBe('2025-12-31')
  })

  it('label bulan dan periode memakai bahasa Indonesia', () => {
    expect(monthLabel('2026-09-30')).toBe('September 2026')
    expect(monthRangeLabel('2026-09-15')).toBe('1–30 September 2026')
    expect(monthRangeLabel('2026-02-15')).toBe('1–28 Februari 2026')
    expect(monthRangeLabel('2024-02-15')).toBe('1–29 Februari 2024')
    expect(monthStart('2026-09-30')).toBe('2026-09-01')
    expect(longDateLabel('2026-09-30')).toBe('Rabu, 30 September 2026')
    expect(dayMonthLabel('2026-09-30')).toEqual({ day: '30', month: 'Sep' })
  })
})

describe('rekap harian', () => {
  const history: PlayRecord[] = [
    rec('2026-09-30', 'masuk-keluar', 'k1'),
    rec('2026-09-30', 'masuk-keluar', 'k1'),
    rec('2026-09-30', 'tepuk-tangan', 'k1'),
    rec('2026-09-28', 'masuk-keluar', 'k1'),
    rec('2026-08-29', 'masuk-keluar', 'k1'),
    rec('2026-09-30', 'masuk-keluar', 'k2')
  ]

  it('recordsFor menyaring per anak', () => {
    expect(recordsFor(history, 'k1')).toHaveLength(5)
    expect(recordsFor(history, 'k2')).toHaveLength(1)
  })

  it('logsByDate mengelompokkan per tanggal, terbaru lebih dulu, hitung sekali per aktivitas', () => {
    const logs = logsByDate(recordsFor(history, 'k1'))
    expect(logs.map((l) => l.date)).toEqual(['2026-09-30', '2026-09-28', '2026-08-29'])
    expect(logs[0].count).toBe(3)
    expect(logs[0].ids).toEqual(['masuk-keluar', 'tepuk-tangan'])
    expect(logs[0].emojis).toHaveLength(2)
    expect(logs[0].minutes).toBeGreaterThan(0)
  })

  it('logsForMonth dan logsInRange membatasi dengan benar', () => {
    const logs = logsByDate(recordsFor(history, 'k1'))
    expect(logsForMonth(logs, '2026-09-15').map((l) => l.date)).toEqual(['2026-09-30', '2026-09-28'])
    expect(logsInRange(logs, '2026-09-01', '2026-09-30').map((l) => l.date)).toEqual(['2026-09-30', '2026-09-28'])
  })

  it('judul, kategori, dan emoji punya fallback yang tidak pernah menampilkan id mentah', () => {
    const known = rec('2026-09-30', 'masuk-keluar')
    expect(recordTitle(known)).toBe('Masuk & Keluar')
    expect(recordEmoji(known)).toBeTruthy()
    expect(recordMeta(known).label).toBeTruthy()

    const manual = rec('2026-09-30', 'manual:abc', 'k1', { category: 'belajar', title: 'Membaca buku' })
    expect(recordTitle(manual)).toBe('Membaca buku')
    expect(recordMeta(manual).label).toBe('Belajar')

    const rusak = rec('2026-09-30', 'id-yang-hilang')
    expect(recordTitle(rusak)).toBe('Aktivitas')
  })
})

describe('garis waktu jurnal', () => {
  const notes: JournalNote[] = [
    { id: 'n1', childId: 'k1', date: '2026-09-28', text: 'Mulai belajar melambai', createdAt: '2026-09-28T02:00:00.000Z' },
    { id: 'n2', childId: 'k2', date: '2026-09-30', text: 'Catatan anak lain', createdAt: '2026-09-30T02:00:00.000Z' }
  ]
  const photos: Record<string, DayPhoto> = {
    '2026-09-26': { dataUrl: 'data:image/jpeg;base64,AAA', caption: 'Bermain di halaman', updatedAt: '2026-09-26T02:00:00.000Z' },
    '2026-09-25': { dataUrl: 'data:image/jpeg;base64,BBB', updatedAt: '2026-09-25T02:00:00.000Z' }
  }

  it('gabungkan catatan dan momen, terbaru lebih dulu, tanpa catatan anak lain', () => {
    const entries = journalEntries('k1', notes, photos)
    expect(entries.map((e) => e.date)).toEqual(['2026-09-28', '2026-09-26'])
    expect(entries.map((e) => e.kind)).toEqual(['catatan', 'momen'])
    expect(entries[0].deletable).toBe(true)
    expect(entries[1].deletable).toBe(false)
  })

  it('momen tanpa caption tidak jadi entri', () => {
    expect(journalEntries('k1', [], photos).map((e) => e.date)).toEqual(['2026-09-26'])
  })
})

describe('kalimat positif', () => {
  it('menjadikan tonggak jadi sesuatu yang terlihat, bukan target', () => {
    expect(positiveSeen('Berjalan sendiri beberapa langkah')).toBe('Mulai berjalan sendiri beberapa langkah')
    expect(positiveSeen('Menggambar garis atau lingkaran')).toBe('Mulai menggambar garis atau lingkaran')
  })
})
