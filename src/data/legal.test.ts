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

  it('syarat menyebut keselamatan dan pembayaran', () => {
    const all = TERMS_SECTIONS.flatMap((s) => s.body).join(' ')
    expect(all).toContain('ampingi')
    expect(all).toContain('QRIS')
  })
})
