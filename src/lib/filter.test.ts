import { describe, it, expect } from 'vitest'
import { ACTIVITIES, CATEGORIES, categoryFor } from '../data/activities'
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

  it('filter duration mencocokkan durasi secara eksak', () => {
    const res10 = filterActivities(ACTIVITIES, { duration: 10 })
    expect(res10.length).toBeGreaterThan(0)
    expect(res10.every((a) => a.durationMin === 10)).toBe(true)

    const res5 = filterActivities(ACTIVITIES, { duration: 5 })
    expect(res5.length).toBeGreaterThan(0)
    expect(res5.every((a) => a.durationMin === 5)).toBe(true)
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

  it('filter category hanya mengembalikan aktivitas sesuai kategorinya', () => {
    for (const category of CATEGORIES) {
      const res = filterActivities(ACTIVITIES, { category })
      expect(res.length).toBeGreaterThan(0)
      expect(res.every((a) => categoryFor(a) === category)).toBe(true)
    }
  })

  it('filter category digabung dengan bucket', () => {
    const res = filterActivities(ACTIVITIES, { category: 'belajar', bucket: '18-24' })
    expect(res.length).toBeGreaterThan(0)
    expect(res.every((a) => categoryFor(a) === 'belajar' && a.ageBuckets.includes('18-24'))).toBe(true)
  })

  it('filter searchQuery mencari kecocokan pada judul atau bahan', () => {
    const res = filterActivities(ACTIVITIES, { searchQuery: 'bola' })
    expect(res.length).toBeGreaterThan(0)
    expect(res.every((a) => a.title.toLowerCase().includes('bola') || a.materials.some((m) => m.toLowerCase().includes('bola')) || a.steps.some((st) => st.toLowerCase().includes('bola')))).toBe(true)
  })
})