import { describe, it, expect } from 'vitest'
import { DATA_CONTACT_EMAIL, PRIVACY_SECTIONS, PRIVACY_VERSION, TERMS_SECTIONS } from './legal'

describe('legal', () => {
  it('kebijakan privasi berversi dan menyebut kontak', () => {
    expect(PRIVACY_VERSION).toBeGreaterThan(0)
    expect(PRIVACY_SECTIONS.length).toBeGreaterThanOrEqual(8)
    const all = PRIVACY_SECTIONS.flatMap((s) => s.body).join(' ')
    expect(all).toContain(DATA_CONTACT_EMAIL)
    expect(all).toContain('hima:')
  })

  it('kebijakan privasi menegaskan foto disimpan lokal dan tidak diunggah ke cloud', () => {
    const all = PRIVACY_SECTIONS.flatMap((s) => s.body).join(' ')
    expect(all).toContain('hima:photos')
    expect(all).toContain('100% LOKAL')
    expect(all).toMatch(/tidak pernah/i)
    expect(all).toContain('90 hari')
    expect(all).toContain('6–60 bulan')
  })

  it('syarat menyebut keselamatan dan pembayaran', () => {
    const all = TERMS_SECTIONS.flatMap((s) => s.body).join(' ')
    expect(all).toContain('ampingi')
    expect(all).toContain('QRIS')
    expect(all).toContain('6–60 bulan')
  })
})
