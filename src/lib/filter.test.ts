import { describe, it, expect } from 'vitest'
import { ACTIVITIES } from '../data/activities'
import { filterActivities } from './filter'

describe('filterActivities', () => {
  it('tanpa filter mengembalikan semua aktivitas', () => {
    expect(filterActivities(ACTIVITIES, {})).toHaveLength(ACTIVITIES.length)
  })

  it('filter bucket hanya mengembalikan aktivitas untuk bucket itu', () => {
    const res = filterActivities(ACTIVITIES, { bucket: '6-9' })
    expect(res.length).toBeGreaterThan(0)
    expect(res.every((a) => a.ageBuckets.includes('6-9'))).toBe(true)
  })

  it('filter maxDuration membatasi durasi maksimal', () => {
    const res = filterActivities(ACTIVITIES, { maxDuration: 5 })
    expect(res.length).toBeGreaterThan(0)
    expect(res.every((a) => a.durationMin <= 5)).toBe(true)
  })

  it('filter energy mencocokkan secara eksak', () => {
    const res = filterActivities(ACTIVITIES, { energy: 'calm' })
    expect(res.length).toBeGreaterThan(0)
    expect(res.every((a) => a.energy === 'calm')).toBe(true)
  })

  it('filter skill mencocokkan anggota skills', () => {
    const res = filterActivities(ACTIVITIES, { skill: 'bahasa' })
    expect(res.length).toBeGreaterThan(0)
    expect(res.every((a) => a.skills.includes('bahasa'))).toBe(true)
  })

  it('filter kombinasi diterapkan bersamaan', () => {
    const res = filterActivities(ACTIVITIES, { bucket: '12-18', maxDuration: 10, energy: 'chill' })
    expect(res.length).toBeGreaterThan(0)
    expect(res.every((a) => a.ageBuckets.includes('12-18') && a.durationMin <= 10 && a.energy === 'chill')).toBe(true)
  })

  it('filter material none hanya mengembalikan aktivitas tanpa bahan', () => {
    const res = filterActivities(ACTIVITIES, { material: 'none' })
    expect(res.length).toBeGreaterThan(0)
    expect(res.every((a) => a.materials.length === 0)).toBe(true)
  })

  it('filter material kata kunci mencari kecocokan parsial case-insensitive', () => {
    const res = filterActivities(ACTIVITIES, { material: 'kardus' })
    expect(res.length).toBeGreaterThan(0)
    expect(res.every((a) => a.materials.some((m) => m.toLowerCase().includes('kardus')))).toBe(true)
  })

  it('mengembalikan array kosong jika tidak ada yang cocok', () => {
    expect(filterActivities(ACTIVITIES, { maxDuration: 1 })).toEqual([])
  })
})