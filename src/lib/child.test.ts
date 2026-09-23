import { describe, it, expect } from 'vitest'
import { monthsBetween, bucketForMonths, birthDateRange, formatBirthDateID, bucketLabel } from './child'

describe('monthsBetween', () => {
  it('menghitung bulan penuh', () => {
    expect(monthsBetween('2025-01-15', '2026-03-14')).toBe(13)
    expect(monthsBetween('2025-01-15', '2026-03-15')).toBe(14)
  })
  it('tepat setahun = 12', () => {
    expect(monthsBetween('2025-06-01', '2026-06-01')).toBe(12)
  })
  it('tanggal lahir kabisat', () => {
    expect(monthsBetween('2024-02-29', '2025-02-28')).toBe(11)
    expect(monthsBetween('2024-02-29', '2025-03-01')).toBe(12)
  })
  it('tanggal lahir di masa depan = negatif', () => {
    expect(monthsBetween('2026-05-01', '2026-03-01')).toBeLessThan(0)
  })
})

describe('bucketForMonths', () => {
  it('memetakan batas bucket', () => {
    expect(bucketForMonths(6)).toBe('6-9')
    expect(bucketForMonths(8)).toBe('6-9')
    expect(bucketForMonths(9)).toBe('9-12')
    expect(bucketForMonths(12)).toBe('12-18')
    expect(bucketForMonths(17)).toBe('12-18')
    expect(bucketForMonths(18)).toBe('18-24')
    expect(bucketForMonths(23)).toBe('18-24')
    expect(bucketForMonths(24)).toBe('24-36')
    expect(bucketForMonths(35)).toBe('24-36')
    expect(bucketForMonths(36)).toBe('36-48')
    expect(bucketForMonths(47)).toBe('36-48')
    expect(bucketForMonths(48)).toBe('48-60')
    expect(bucketForMonths(59)).toBe('48-60')
  })
  it('toleransi di luar rentang standar 6-60', () => {
    expect(bucketForMonths(3)).toBe('6-9')
    expect(bucketForMonths(65)).toBe('48-60')
    expect(bucketForMonths(-1)).toBeNull()
  })
})

describe('birthDateRange', () => {
  it('maks hari ini, min 6 tahun lalu untuk toleransi batita/balita', () => {
    const { min, max } = birthDateRange('2026-09-21')
    expect(max).toBe('2026-09-21')
    expect(min).toBe('2020-09-21')
  })
})

describe('formatBirthDateID', () => {
  it('format Indonesia', () => {
    expect(formatBirthDateID('2023-08-15')).toBe('15 Agustus 2023')
  })
})

describe('bucketLabel', () => {
  it('format label bulan dan tahun', () => {
    expect(bucketLabel('6-9')).toBe('6–9 bulan')
    expect(bucketLabel('24-36')).toBe('2–3 tahun')
    expect(bucketLabel('36-48')).toBe('3–4 tahun')
    expect(bucketLabel('48-60')).toBe('4–5 tahun')
  })
})
