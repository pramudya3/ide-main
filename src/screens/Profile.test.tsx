import { describe, it, expect, beforeEach } from 'vitest'
import { Profile } from './Profile'
import { addChild, storeReady, resetStore, getIsPro } from '../store/store'
import { clickOn, renderScreen, typeInto, submitForm } from '../test/render'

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

  it('memungkinkan aktivasi kode lisensi pro', () => {
    const host = renderScreen(<Profile />)
    const redeemBtn = [...host.querySelectorAll('button')].find((b) => b.textContent?.includes('Masukkan kode akses'))
    expect(redeemBtn).not.toBeUndefined()
    clickOn(redeemBtn!)

    const input = host.querySelector('input[placeholder="MAIN-XXXX-YYYY"]') as HTMLInputElement
    expect(input).not.toBeNull()
    typeInto(input, 'MAIN-PRO1-TEST')
    submitForm(host.querySelector('form')!)

    expect(getIsPro()).toBe(true)
    expect(host.textContent).toContain('Versi Pro Aktif')
  })
})
