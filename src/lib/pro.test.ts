import { describe, it, expect } from 'vitest'
import { FREE_ACTIVITY_IDS, isActivityFree, isLicenseValid } from './pro'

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

  it('isLicenseValid memvalidasi format kode lisensi', () => {
    expect(isLicenseValid('MAIN-PRO-A1B2C3')).toBe(true)
    expect(isLicenseValid('main-pro-a1b2c3')).toBe(true)
    expect(isLicenseValid('  MAIN-PRO-123456  ')).toBe(true)
    expect(isLicenseValid('INVALID')).toBe(false)
    expect(isLicenseValid('')).toBe(false)
  })
})
