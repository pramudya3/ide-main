import { describe, it, expect } from 'vitest'
import { BANK_ACTIVITIES } from './bankActivities'
import { bankEmoji } from './bankEmoji'

describe('bankEmoji', () => {
  it('setiap bank activity punya emoji', () => {
    const kosong = BANK_ACTIVITIES.filter((b) => !bankEmoji(b.id))
    expect(kosong.map((b) => b.id)).toEqual([])
  })

  it('emoji sesuai tema aktivitas, bukan acak', () => {
    const cases: Array<[string, string]> = [
      ['bank-mandiri-24-36-09', '🪥'],
      ['bank-mandiri-18-24-42', '💧'],
      ['bank-mandiri-48-60-46', '🐾'],
      ['bank-mandiri-24-36-18', '🪴'],
      ['bank-mandiri-48-60-14', '🪴']
    ]
    for (const [id, expected] of cases) {
      expect(bankEmoji(id), id).toBe(expected)
    }
  })

  it('tidak memakai ikon kategorik generik', () => {
    const semua = new Set(BANK_ACTIVITIES.map((b) => bankEmoji(b.id)))
    for (const generik of ['📚', '🌱']) {
      expect([...semua].includes(generik), generik).toBe(false)
    }
  })

  it('emoji unik hanya sebatas jumlah wajar, bukan 700 berbeda', () => {
    const semua = new Set(BANK_ACTIVITIES.map((b) => bankEmoji(b.id)))
    expect(semua.size).toBeGreaterThan(20)
    expect(semua.size).toBeLessThan(120)
  })
})
