import { describe, it, expect } from 'vitest'
import { dailyRecommendation, hashStr, nextAlternative } from './recommend'
import { ACTIVITIES } from '../data/activities'

const bucket = '9-12'
const pool = ACTIVITIES.filter((a) => a.ageBuckets.includes(bucket))

describe('hashStr', () => {
  it('deterministik: input sama -> output sama', () => {
    expect(hashStr('aaa')).toBe(hashStr('aaa'))
    expect(hashStr('aaa')).not.toBe(hashStr('aab'))
  })
})

describe('dailyRecommendation', () => {
  it('deterministik per (seed, tanggal)', () => {
    const opts = { pool, playedIds: new Set(), offeredIds: [], isoNow: '2026-01-15' }
    const a = dailyRecommendation(opts)
    const b = dailyRecommendation(opts)
    expect(a.id).toBe(b.id)
  })
  it('tidak mengembalikan aktivitas yang baru dimainkan 7 hari', () => {
    const played = new Set(pool.map((a) => a.id))
    const res = dailyRecommendation({ pool, playedIds: played, offeredIds: [], isoNow: '2026-01-15' })
    expect(res).toBeNull()
  })
  it('mengembalikan null bila pool kosong', () => {
    expect(dailyRecommendation({ pool: [], playedIds: new Set(), offeredIds: [], isoNow: '2026-01-15' })).toBeNull()
  })
  it('tidak memilih aktivitas yang sudah ditawarkan hari ini', () => {
    const selected = dailyRecommendation({ pool, playedIds: new Set(), offeredIds: [], isoNow: '2026-01-15' })
    const res = dailyRecommendation({
      pool, playedIds: new Set(), offeredIds: [selected.id], isoNow: '2026-01-15'
    })
    expect(res.id).not.toBe(selected.id)
  })
})

describe('nextAlternative', () => {
  it('mengembalikan aktivitas lain dari pool (bukan current)', () => {
    const current = pool[0]
    const res = nextAlternative({ pool, playedIds: new Set(), offeredIds: [current.id], isoNow: '2026-01-15', currentId: current.id })
    expect(res).not.toBeNull()
    expect(res.id).not.toBe(current.id)
  })
  it('null ketika semua alternatif sudah dipakai', () => {
    const current = pool[0]
    const offered = [current.id, ...pool.slice(1).map((a) => a.id)]
    const res = nextAlternative({ pool, playedIds: new Set(), offeredIds: offered, isoNow: '2026-01-15', currentId: current.id })
    expect(res).toBeNull()
  })
})