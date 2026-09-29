import { describe, it, expect } from 'vitest'
import { BANK_ACTIVITIES, bankForBucket } from './bankActivities'
import { BUCKETS } from '../lib/child'
import type { Bucket } from '../lib/types'

describe('BANK_ACTIVITIES', () => {
  it('700 butir: 50 per bucket per kategori', () => {
    expect(BANK_ACTIVITIES).toHaveLength(700)
    for (const bucket of BUCKETS as Bucket[]) {
      for (const category of ['belajar', 'mandiri'] as const) {
        expect(bankForBucket(bucket, category)).toHaveLength(50)
      }
    }
  })
  it('id unik berpola bank dan field terisi', () => {
    const ids = BANK_ACTIVITIES.map((a) => a.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const a of BANK_ACTIVITIES) {
      expect(a.id.startsWith('bank-')).toBe(true)
      expect(a.title.trim().length).toBeGreaterThan(0)
      expect(a.guide.trim().length).toBeGreaterThan(0)
      expect(['belajar', 'mandiri']).toContain(a.category)
      expect(a.buckets.length).toBeGreaterThan(0)
    }
  })
  it('batch mandiri 18-24 punya langkah dan kalimat', () => {
    const batch = bankForBucket('18-24', 'mandiri')
    expect(batch).toHaveLength(50)
    for (const a of batch) {
      expect(a.steps?.length ?? 0, a.id).toBeGreaterThanOrEqual(3)
      expect(a.script?.length ?? 0, a.id).toBeGreaterThanOrEqual(2)
      for (const t of [...(a.steps ?? []), ...(a.script ?? [])]) {
        expect(/\bpukul\b|\btelanjang\b|musik|menyanyi|bernyanyi|nyanyi|\blagu\b/i.test(t), `${a.id}: ${t}`).toBe(false)
      }
    }
  })
  it('lolos standar tauhid, diksi, dan tanpa musik', () => {
    for (const a of BANK_ACTIVITIES) {
      const text = `${a.title} ${a.guide}`.toLowerCase()
      for (const banned of ['ciptaan alam', 'ibu pertiwi', 'mother nature', 'alam mengatur']) {
        expect(text, a.id).not.toContain(banned)
      }
      expect(/\bpukul\b/.test(text), a.id).toBe(false)
      expect(/\btelanjang\b/.test(text), a.id).toBe(false)
      expect(/musik|menyanyi|bernyanyi|nyanyian|\blagu\b|\bmenari\b|tarian|senandung|orkestra/.test(text), a.id).toBe(false)
    }
  })
})
