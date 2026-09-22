import { describe, it, expect, beforeEach } from 'vitest'
import { Legal } from './Legal'
import { renderScreen } from '../test/render'

beforeEach(() => {
  document.body.innerHTML = ''
})

describe('Legal', () => {
  it('menampilkan kebijakan privasi berbahasa Indonesia', () => {
    const host = renderScreen(<Legal kind="privasi" />)
    expect(host.textContent).toContain('Kebijakan Privasi')
    expect(host.textContent).toContain('support@idemain.my.id')
    expect(host.textContent).not.toContain('Privacy Policy')
  })

  it('menampilkan syarat dan ketentuan', () => {
    const host = renderScreen(<Legal kind="syarat" />)
    expect(host.textContent).toContain('Syarat dan Ketentuan')
    expect(host.textContent).toContain('QRIS')
  })
})
