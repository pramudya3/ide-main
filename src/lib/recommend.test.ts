import { describe, it, expect } from 'vitest'
import { dailyRecommendation, dailyList, dailyTopByCategory, dailyBankTop, hashStr, nextAlternative, filterByPrefs, quickPlayPicker, jointPool, applyDefaults, circadianSlotForHour } from './recommend'
import { ACTIVITIES, CATEGORIES, categoryFor } from '../data/activities'
import { bankForBucket } from '../data/bankActivities'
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

describe('dailyList', () => {
  it('deterministik dan mengembalikan 5 unik', () => {
    const tiny = ALL.slice(0, 6)
    const r1 = dailyList({ pool: tiny, isoNow: '2026-09-28', activeKey: 'c1', count: 5 })
    const r2 = dailyList({ pool: tiny, isoNow: '2026-09-28', activeKey: 'c1', count: 5 })
    expect(r1.map((a) => a.id)).toEqual(r2.map((a) => a.id))
    expect(r1).toHaveLength(5)
    expect(new Set(r1.map((a) => a.id)).size).toBe(5)
  })
  it('mendahulukan yang belum dimainkan lalu melengkapi agar tidak kosong', () => {
    const tiny = ALL.slice(0, 6)
    const played = new Set([tiny[0].id, tiny[1].id, tiny[2].id, tiny[3].id])
    const res = dailyList({ pool: tiny, playedIds: played, isoNow: '2026-09-28', activeKey: 'c1', count: 5 })
    expect(res).toHaveLength(5)
    expect(res.slice(0, 2).every((a) => !played.has(a.id))).toBe(true)
  })
  it('pool kosong menghasilkan kosong', () => {
    expect(dailyList({ pool: [], isoNow: '2026-09-28' })).toEqual([])
  })
})

describe('dailyTopByCategory', () => {
  it('satu unggulan per kategori dan deterministik', () => {
    const r1 = dailyTopByCategory({ pool: ALL, isoNow: '2026-09-28', activeKey: 'c1' })
    const r2 = dailyTopByCategory({ pool: ALL, isoNow: '2026-09-28', activeKey: 'c1' })
    expect(r1).toEqual(r2)
    for (const c of CATEGORIES) {
      if (r1[c]) expect(categoryFor(r1[c]!)).toBe(c)
    }
  })
  it('null bila kategori kosong di pool', () => {
    const tiny = ALL.filter((a) => categoryFor(a) === 'bermain').slice(0, 3)
    const r = dailyTopByCategory({ pool: tiny, isoNow: '2026-09-28' })
    expect(r.bermain).not.toBeNull()
    expect(r.belajar).toBeNull()
    expect(r.mandiri).toBeNull()
  })
  it('menghasilkan aktivitas bermain yang berbeda dan dinamis antara pagi dan siang', () => {
    const rPagi = dailyTopByCategory({ pool: ALL, isoNow: '2026-09-29', activeKey: 'c1', slotKey: 'pagi' })
    const rSiang = dailyTopByCategory({ pool: ALL, isoNow: '2026-09-29', activeKey: 'c1', slotKey: 'siang_sore' })
    expect(rPagi.bermain).not.toBeNull()
    expect(rSiang.bermain).not.toBeNull()
    expect(rPagi.bermain!.id).not.toBe(rSiang.bermain!.id)
  })
})

describe('dailyBankTop', () => {
  it('deterministik dan menghindari yang sudah dimainkan', () => {
    const pool = bankForBucket('9-12', 'belajar')
    const r1 = dailyBankTop({ pool, isoNow: '2026-09-28', activeKey: 'c1' })
    const r2 = dailyBankTop({ pool, isoNow: '2026-09-28', activeKey: 'c1' })
    expect(r1?.id).toBe(r2?.id)
    const played = new Set([r1!.id])
    const r3 = dailyBankTop({ pool, playedIds: played, isoNow: '2026-09-28', activeKey: 'c1' })
    expect(r3?.id).not.toBe(r1!.id)
  })
  it('null bila pool kosong', () => {
    expect(dailyBankTop({ pool: [], isoNow: '2026-09-28' })).toBeNull()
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

describe('circadian engine', () => {
  it('circadianSlotForHour membagi pagi, siang_sore, dan malam', () => {
    expect(circadianSlotForHour(6)).toBe('pagi')
    expect(circadianSlotForHour(11)).toBe('pagi')
    expect(circadianSlotForHour(12)).toBe('siang_sore')
    expect(circadianSlotForHour(17)).toBe('siang_sore')
    expect(circadianSlotForHour(18)).toBe('malam')
    expect(circadianSlotForHour(22)).toBe('malam')
  })
})
