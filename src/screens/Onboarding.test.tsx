import { describe, it, expect, beforeEach } from 'vitest'
import { Onboarding } from './Onboarding'
import { getChild, resetStore, storeReady } from '../store/store'
import { clickOn, renderScreen, submitForm, typeInto } from '../test/render'

beforeEach(async () => {
  document.body.innerHTML = ''
  await storeReady
  await resetStore()
})

describe('Onboarding', () => {
  it('langkah sambutan menampilkan tombol Mulai', () => {
    const host = renderScreen(<Onboarding />)
    expect(host.textContent).toContain('Yuk cari ide bermain yang cocok')
    expect(host.querySelector('img[alt="Ibu bermain susun balok bersama si kecil"]')).not.toBeNull()
    expect(host.querySelector('img[alt="Logo Ide Main"]')).not.toBeNull()
    clickOn(host.querySelector('button')!)
    expect(host.textContent).toContain('Nama si kecil')
  })

  it('profil kosong menampilkan pesan error', () => {
    const host = renderScreen(<Onboarding />)
    clickOn(host.querySelector('button')!)
    expect(host.querySelector('[data-onboarding-bg]')).not.toBeNull()
    submitForm(host.querySelector('form')!)
    expect(host.textContent).toContain('Lengkap nama dan pilih umur ya, Bunda.')
    expect(getChild()).toBeNull()
  })

  it('alur lengkap menyimpan anak dengan bawaan lalu siap bermain', () => {
    const host = renderScreen(<Onboarding />)
    clickOn(host.querySelector('button')!)
    typeInto(host.querySelector('#child-name') as HTMLInputElement, 'Raka')
    clickOn(host.querySelector('[data-bucket="12-18"]')!)
    submitForm(host.querySelector('form')!)
    expect(host.textContent).toContain('berapa lama?')
    expect(getChild()).toBeNull()
    clickOn(host.querySelector('[data-duration="5"]')!)
    const lanjut = [...host.querySelectorAll('button')].find((b) => b.textContent === 'Lanjut')
    clickOn(lanjut!)
    expect(host.textContent).toContain('ada di rumah?')
    clickOn(host.querySelector('[data-item="bola"]')!)
    clickOn(host.querySelector('[data-item="kardus"]')!)
    const selesai = [...host.querySelectorAll('button')].find((b) => b.textContent === 'Selesai')
    clickOn(selesai!)
    expect(getChild()).toMatchObject({ name: 'Raka', bucket: '12-18', defaultDuration: '5', items: ['bola', 'kardus'] })
    expect(host.textContent).toContain('Siap bermain!')
  })
})
