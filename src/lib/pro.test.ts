import { describe, it, expect } from 'vitest'
import { FREE_ACTIVITY_IDS, isActivityFree, formatRupiah } from './pro'

describe('pro logic', () => {
  it('FREE_ACTIVITY_IDS berisi tepat 8 aktivitas uji coba unik', () => {
    expect(FREE_ACTIVITY_IDS.length).toBe(8)
    expect(new Set(FREE_ACTIVITY_IDS).size).toBe(8)
  })

  it('isActivityFree mengembalikan true untuk aktivitas trial atau jika user pro', () => {
    expect(isActivityFree('cilukba-saputangan', false)).toBe(true)
    expect(isActivityFree('meronce-cincin-kardus-ke-tali', false)).toBe(true)
    expect(isActivityFree('aktivitas-berbayar-lain', false)).toBe(false)
    expect(isActivityFree('aktivitas-berbayar-lain', true)).toBe(true)
  })

  it('formatRupiah memformat nominal angka menjadi format mata uang IDR', () => {
    expect(formatRupiah(25000)).toMatch(/Rp\s?25\.000/)
    expect(formatRupiah(50000)).toMatch(/Rp\s?50\.000/)
  })
})

