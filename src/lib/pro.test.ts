import { describe, it, expect } from 'vitest'
import { ACTIVITIES } from '../data/activities'
import { BUCKETS } from './child'
import {
  FREE_ACTIVITY_IDS,
  isActivityFree,
  formatRupiah,
  PRO_PRICE,
  PRO_PRICE_LABEL,
  PRO_ANCHOR,
  PRO_ANCHOR_LABEL,
  FREE_CHILD_LIMIT,
  canAddChild
} from './pro'

describe('pro logic', () => {
  it('FREE_ACTIVITY_IDS berisi tepat 12 aktivitas uji coba unik', () => {
    expect(FREE_ACTIVITY_IDS.length).toBe(12)
    expect(new Set(FREE_ACTIVITY_IDS).size).toBe(12)
  })

  it('setiap rentang usia punya minimal 2 ide gratis untuk dicoba', () => {
    const free = new Set<string>(FREE_ACTIVITY_IDS as readonly string[])
    for (const bucket of BUCKETS) {
      const count = ACTIVITIES.filter((a) => free.has(a.id) && a.ageBuckets.includes(bucket)).length
      expect(count).toBeGreaterThanOrEqual(2)
    }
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

  it('harga PRO dikunci di 49.000 dan sama dengan yang tampil di landing page', () => {
    expect(PRO_PRICE).toBe(49000)
    expect(PRO_PRICE_LABEL).toMatch(/Rp\s?49\.000/)
  })

  it('harga coret untuk anchoring tetap 149.000 di aplikasi dan landing page', () => {
    expect(PRO_ANCHOR).toBe(149000)
    expect(PRO_ANCHOR_LABEL).toMatch(/Rp\s?149\.000/)
    expect(PRO_ANCHOR).toBeGreaterThan(PRO_PRICE)
  })

  it('pengguna gratis boleh menambah anak pertama, anak kedua dikunci untuk PRO', () => {
    expect(FREE_CHILD_LIMIT).toBe(1)
    expect(canAddChild(0, false)).toBe(true)
    expect(canAddChild(1, false)).toBe(false)
    expect(canAddChild(2, false)).toBe(false)
  })

  it('pengguna PRO boleh menambah anak tanpa batas', () => {
    expect(canAddChild(0, true)).toBe(true)
    expect(canAddChild(1, true)).toBe(true)
    expect(canAddChild(5, true)).toBe(true)
  })
})

