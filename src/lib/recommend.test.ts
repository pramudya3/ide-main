import { describe, it, expect } from 'vitest'
import { dailyRecommendation, hashStr, nextAlternative, filterByPrefs, quickPlayPicker, jointPool, applyDefaults } from './recommend'
import { ACTIVITIES } from '../data/activities'
import type { Bucket } from './types'


const ALL = ACTIVITIES

const bucket: Bucket = '9-12'
const pool = ACTIVITIES.filter((a) => a.ageBuckets.includes(bucket))

describe('hashStr', () => {
  it('deterministik: input sama -> output sama', () => {
    expect(hashStr('aaa')).toBe(hashStr('aaa'))
    expect(hashStr('aaa')).not.toBe(hashStr('aab'))
  })
})

describe('dailyRecommendation', () => {
  it('deterministik per (seed, tanggal)', () => {
    const opts = { pool, playedIds: new Set<string>(), offeredIds: [], isoNow: '2026-01-15' }
    const a = dailyRecommendation(opts)
    const b = dailyRecommendation(opts)
    expect(a!.id).toBe(b!.id)
  })
  it('tetap mengembalikan aktivitas saat semua sudah pernah dimainkan agar dashboard tidak kosong', () => {
    const played = new Set(pool.map((a) => a.id))
    const res = dailyRecommendation({ pool, playedIds: played, offeredIds: [], isoNow: '2026-01-15' })
    expect(res).not.toBeNull()
  })
  it('mengembalikan null bila pool kosong', () => {
    expect(dailyRecommendation({ pool: [], playedIds: new Set<string>(), offeredIds: [], isoNow: '2026-01-15' })).toBeNull()
  })
  it('tidak memilih aktivitas yang sudah ditawarkan hari ini', () => {
    const selected = dailyRecommendation({ pool, playedIds: new Set<string>(), offeredIds: [], isoNow: '2026-01-15' })
    const res = dailyRecommendation({
      pool, playedIds: new Set<string>(), offeredIds: [selected!.id], isoNow: '2026-01-15'
    })
    expect(res!.id).not.toBe(selected!.id)
  })
})

describe('nextAlternative', () => {
  it('mengembalikan aktivitas lain dari pool (bukan current)', () => {
    const current = pool[0]
    const res = nextAlternative({ pool, playedIds: new Set<string>(), offeredIds: [current.id], isoNow: '2026-01-15', currentId: current.id })
    expect(res).not.toBeNull()
    expect(res!.id).not.toBe(current.id)
  })
  it('mendaur ulang saat semua alternatif sudah dipakai agar tidak kosong', () => {
    const current = pool[0]
    const offered = [current.id, ...pool.slice(1).map((a) => a.id)]
    const res = nextAlternative({ pool, playedIds: new Set<string>(), offeredIds: offered, isoNow: '2026-01-15', currentId: current.id })
    expect(res).not.toBeNull()
    expect(res!.id).not.toBe(current.id)
  })
})

describe('filterByPrefs', () => {
  it('durasi memfilter durationMin', () => {
    const res = filterByPrefs(ALL, { duration: '5' })
    expect(res.length).toBeGreaterThan(0)
    expect(res.every((a) => a.durationMin <= 5)).toBe(true)
  })
  it('lokasi dalam hanya indoor', () => {
    const res = filterByPrefs(ALL, { location: 'dalam' })
    expect(res.every((a) => a.location === 'indoor')).toBe(true)
  })
  it('mood ceria memilih energy active', () => {
    const res = filterByPrefs(ALL, { mood: 'ceria' })
    expect(res.length).toBeGreaterThan(0)
    expect(res.every((a) => a.energy === 'active')).toBe(true)
  })
  it('preferensi tenang memilih calm/chill', () => {
    const res = filterByPrefs(ALL, { preference: 'tenang' })
    expect(res.every((a) => a.energy === 'calm' || a.energy === 'chill')).toBe(true)
  })
  it('bebas tidak memfilter', () => {
    expect(filterByPrefs(ALL, { duration: 'bebas', location: 'bebas', preference: 'bebas' }).length).toBe(ALL.length)
  })
  it('rileks bertahap: kombinasi yang 0 tetap menghasilkan >=1', () => {
    const res = filterByPrefs(ALL, { mood: 'ceria', duration: '5' })
    expect(res.length).toBeGreaterThan(0)
    expect(res.every((a) => a.durationMin <= 5)).toBe(true)
  })
  it('pool kosong -> kosong', () => {
    expect(filterByPrefs([], {})).toEqual([])
  })
})

describe('quickPlayPicker', () => {  it('mengembalikan aktivitas yang cocok dengan durasi dan material', () => {
    const act = quickPlayPicker({ pool, duration: '5', material: 'none', seed: 42 })
    expect(act).not.toBeNull()
    expect(act!.durationMin).toBeLessThanOrEqual(5)
    expect(act!.materials).toHaveLength(0)
  })

  it('mengembalikan aktivitas dengan kata kunci material tertentu', () => {
    const act = quickPlayPicker({ pool: ALL, material: 'kardus', seed: 10 })
    expect(act).not.toBeNull()
    expect(act!.materials.some((m) => m.toLowerCase().includes('kardus'))).toBe(true)
  })

  it('mengembalikan null jika pool kosong', () => {
    expect(quickPlayPicker({ pool: [] })).toBeNull()
  })

  it('toleran/fallback jika kriteria terlalu ketat', () => {
    const act = quickPlayPicker({ pool, duration: '5', condition: 'aktif', material: 'kardus', seed: 1 })
    expect(act).not.toBeNull()
  })
})

describe('jointPool', () => {
  const byBucket = (b: Bucket) => ACTIVITIES.filter((a) => a.ageBuckets.includes(b))
  it('satu anak mengembalikan pool bucket itu tanpa relaxed', () => {
    const { pool: p, relaxed } = jointPool([byBucket('9-12')])
    expect(relaxed).toBe(false)
    expect(p.length).toBe(byBucket('9-12').length)
  })
  it('irisan bucket dekat tidak relaxed', () => {
    const { pool: p, relaxed } = jointPool([byBucket('9-12'), byBucket('12-18')])
    expect(relaxed).toBe(false)
    expect(p.length).toBeGreaterThan(0)
    expect(p.every((a) => a.ageBuckets.includes('9-12') && a.ageBuckets.includes('12-18'))).toBe(true)
  })
  it('irisan kosong fallback ke gabungan dengan relaxed', () => {
    const { pool: p, relaxed } = jointPool([byBucket('6-9'), byBucket('18-24')])
    expect(relaxed).toBe(true)
    expect(p.length).toBeGreaterThan(0)
  })
  it('pool kosong menghasilkan kosong', () => {
    expect(jointPool([])).toEqual({ pool: [], relaxed: false })
  })
})

describe('applyDefaults', () => {
  it('tanpa bawaan mengembalikan pool utuh', () => {
    const { pool: p, constrained } = applyDefaults(ALL, {})
    expect(p.length).toBe(ALL.length)
    expect(constrained).toBe(false)
  })
  it('durasi memangkas durationMin', () => {
    const { pool: p, constrained } = applyDefaults(ALL, { duration: '5' })
    expect(constrained).toBe(true)
    expect(p.length).toBeGreaterThan(0)
    expect(p.every((a) => a.durationMin <= 5)).toBe(true)
  })
  it('durasi 20+ tidak memangkas apa pun', () => {
    const { pool: p, constrained } = applyDefaults(ALL, { duration: '20' })
    expect(p.length).toBe(ALL.length)
    expect(constrained).toBe(false)
  })
  it('benda menyisakan yang tanpa alat atau cocok', () => {
    const { pool: p } = applyDefaults(ALL, { items: ['kardus'] })
    expect(p.length).toBeGreaterThan(0)
    expect(p.every((a) => a.materials.length === 0 || a.materials.every((m) => m.toLowerCase().includes('kardus')))).toBe(true)
  })
  it('hanya tanpa-alat menyisakan aktivitas tanpa bahan', () => {
    const { pool: p } = applyDefaults(ALL, { items: ['none'] })
    expect(p.length).toBeGreaterThan(0)
    expect(p.every((a) => a.materials.length === 0)).toBe(true)
  })
  it('filter yang mengosongkan rileks ke pool awal', () => {
    const tiny = ALL.filter((a) => a.durationMin > 10)
    const { pool: p } = applyDefaults(tiny, { duration: '5' })
    expect(p.length).toBe(tiny.length)
  })
})
