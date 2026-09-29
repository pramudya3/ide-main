import { describe, it, expect } from 'vitest'
import { MILESTONES } from './milestones'
import type { Bucket } from '../lib/types'
import { BUCKETS } from '../lib/child'

describe('MILESTONES', () => {
  it('setiap bucket punya minimal 5 tonggak', () => {
    for (const bucket of BUCKETS as Bucket[]) {
      expect(MILESTONES.filter((m) => m.bucket === bucket).length).toBeGreaterThanOrEqual(5)
    }
  })
  it('id unik dan teks terisi', () => {
    const ids = MILESTONES.map((m) => m.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const m of MILESTONES) {
      expect(m.text.trim().length).toBeGreaterThan(0)
    }
  })
  it('lolos standar bahasa dan tanpa klaim diagnosis', () => {
    for (const m of MILESTONES) {
      const text = m.text.toLowerCase()
      for (const banned of ['ciptaan alam', 'ibu pertiwi', 'mother nature', 'alam mengatur']) {
        expect(text, m.id).not.toContain(banned)
      }
      expect(/\bpukul\b/.test(text)).toBe(false)
      expect(/\btelanjang\b/.test(text)).toBe(false)
      expect(text, m.id).not.toContain('terlambat')
      expect(text, m.id).not.toContain('autis')
    }
  })
})
