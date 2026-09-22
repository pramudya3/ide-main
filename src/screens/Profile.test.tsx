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

  it('menampilkan seksi data dan privasi dengan tautan hukum', () => {
    const host = renderScreen(<Profile />)
    expect(host.textContent).toContain('Data dan Privasi')
    expect(host.textContent).toContain('Hapus data perangkat')
    expect(host.textContent).not.toContain('Unduh data saya')
    expect(host.textContent).not.toContain('Pulihkan cadangan')
    expect(host.querySelector('input[type="file"]')).toBeNull()
    expect(host.textContent).toContain('Hapus data perangkat')
    expect(host.querySelector('a[href="#/privasi"]')).not.toBeNull()
    expect(host.querySelector('a[href="#/syarat"]')).not.toBeNull()
  })
  it('tidak menyediakan penukaran kode voucher', () => {
    const host = renderScreen(<Profile />)
    expect(host.querySelector('input[placeholder="MAIN-XXXX-YYYY"]')).toBeNull()
  })
})
