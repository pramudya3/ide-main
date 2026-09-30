import { describe, it, expect } from 'vitest'
import { ACTIVITIES, CATEGORIES, categoryFor } from '../data/activities'
import { BANK_ACTIVITIES } from '../data/bankActivities'
import { allLibraryActivities } from './filter'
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

  it('mencakup bank belajar dan kemandirian saat digabung', () => {
    const semua = filterActivities(allLibraryActivities(), { bucket: '6-9' })
    const bankDalam = semua.filter((a) => a.id.startsWith('bank-'))
    expect(bankDalam.length).toBe(BANK_ACTIVITIES.filter((b) => b.buckets.includes('6-9')).length)
    expect(semua.length).toBe(
      ACTIVITIES.filter((a) => a.ageBuckets.includes('6-9')).length + bankDalam.length
    )
  })

  it('kategori belajar hanya menarik bank belajar', () => {
    const hasil = filterActivities(allLibraryActivities(), { category: 'belajar' })
    const bank = hasil.filter((a) => a.id.startsWith('bank-'))
    expect(bank.length).toBe(BANK_ACTIVITIES.filter((b) => b.category === 'belajar').length)
  })

  it('kategori kemandirian hanya menarik bank kemandirian', () => {
    const hasil = filterActivities(allLibraryActivities(), { category: 'mandiri' })
    const bank = hasil.filter((a) => a.id.startsWith('bank-'))
    expect(bank.length).toBe(BANK_ACTIVITIES.filter((b) => b.category === 'mandiri').length)
  })

  it('jumlah seluruh bank sesuai data sumber', () => {
    const total = filterActivities(allLibraryActivities(), {}).filter((a) => a.id.startsWith('bank-')).length
    expect(total).toBe(BANK_ACTIVITIES.length)
  })

  it('pencarian bank cocok pada judul dan langkahnya', () => {
    const hasil = filterActivities(allLibraryActivities(), { searchQuery: 'gosok gigi' })
    expect(hasil.some((a) => a.id.startsWith('bank-'))).toBe(true)
  })
})