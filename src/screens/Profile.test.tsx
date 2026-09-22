import { describe, it, expect, beforeEach } from 'vitest'
import { Profile } from './Profile'
import { addChild, storeReady, resetStore } from '../store/store'
import { renderScreen } from '../test/render'

beforeEach(async () => {
  document.body.innerHTML = ''
  await storeReady
  await resetStore()
  addChild({ name: 'Raka', bucket: '12-18' })
})

describe('Profile', () => {
  it('menampilkan status keanggotaan uji coba dan tombol beli pro', () => {
    const host = renderScreen(<Profile />)
    expect(host.textContent).toContain('Versi Uji Coba (Gratis)')
    expect(host.textContent).toContain('Beli Pro')
  })

  it('tidak menyediakan penukaran kode voucher', () => {
    const host = renderScreen(<Profile />)
    expect(host.textContent).not.toContain('kode voucher')
    expect(host.querySelector('input[placeholder="MAIN-XXXX-YYYY"]')).toBeNull()
  })
})
