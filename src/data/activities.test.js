import { describe, it, expect } from 'vitest'
import { ACTIVITIES, ageBucketFor, computeAgeMonths, eligibleActivities } from './activities'

describe('ageBucketFor', () => {
  it('maps umur ke bucket yang benar', () => {
    expect(ageBucketFor(5)).toBeNull()
    expect(ageBucketFor(6)).toBe('6-9')
    expect(ageBucketFor(9)).toBe('9-12')
    expect(ageBucketFor(12)).toBe('12-18')
    expect(ageBucketFor(18)).toBe('18-24')
    expect(ageBucketFor(24)).toBe('18-24')
    expect(ageBucketFor(30)).toBeNull()
  })
})

describe('computeAgeMonths', () => {
  it('menghitung bulan dari tanggal lahir', () => {
    expect(computeAgeMonths('2025-01-15', new Date('2025-07-15'))).toBe(6)
    expect(computeAgeMonths('2025-01-15', new Date('2026-01-14'))).toBe(12)
  })
})

describe('ACTIVITIES', () => {
  it('memiliki minimal 20 aktivitas', () => {
    expect(ACTIVITIES.length).toBeGreaterThanOrEqual(20)
  })
  it('id unik', () => {
    const ids = ACTIVITIES.map((a) => a.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
  it('semua punya langkah 3-5 dan parentScript 3-5', () => {
    for (const a of ACTIVITIES) {
      expect(a.steps.length).toBeGreaterThanOrEqual(3)
      expect(a.steps.length).toBeLessThanOrEqual(5)
      expect(a.parentScript.length).toBeGreaterThanOrEqual(3)
      expect(a.parentScript.length).toBeLessThanOrEqual(5)
    }
  })
})

describe('eligibleActivities', () => {
  it('hanya mengembalikan aktivitas yang mencakup bucket', () => {
    for (const bucket of ['6-9', '9-12', '12-18', '18-24']) {
      const pool = eligibleActivities(bucket)
      expect(pool.length).toBeGreaterThanOrEqual(5)
      expect(pool.every((a) => a.ageBuckets.includes(bucket))).toBe(true)
    }
  })
})