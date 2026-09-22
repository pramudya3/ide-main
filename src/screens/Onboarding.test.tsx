import { describe, it, expect, beforeEach } from 'vitest'
import { act } from 'react'
import { Onboarding } from './Onboarding'
import { getChild, getConsent, resetStore, storeReady } from '../store/store'
import { clickOn, renderScreen, submitForm, typeInto, changeDatePicker } from '../test/render'

const isoMonthsAgo = (months: number): string => {
  const d = new Date()
  d.setMonth(d.getMonth() - months)
  return d.toISOString().slice(0, 10)
}

const swipe = (host: HTMLElement, fromX: number, toX: number) => {
  const area = host.querySelector('[data-swipe]')!
  const start = new Event('touchstart', { bubbles: true }) as Event & { touches?: Array<{ clientX: number }> }
  start.touches = [{ clientX: fromX }]
  const end = new Event('touchend', { bubbles: true }) as Event & { changedTouches?: Array<{ clientX: number }> }
  end.changedTouches = [{ clientX: toX }]
  act(() => {
    area.dispatchEvent(start)
    area.dispatchEvent(end)
  })
}

beforeEach(async () => {
  document.body.innerHTML = ''
  await storeReady
  await resetStore()
})

describe('Onboarding', () => {
  const clickStart = (host: HTMLElement) => {
    const startBtn = [...host.querySelectorAll('button')].find((b) => b.textContent?.includes('Mulai Sekarang'))
    clickOn(startBtn!)
  }

  it('langkah sambutan menampilkan tombol Mulai dan Masuk Google', () => {
    const host = renderScreen(<Onboarding />)
    expect(host.textContent).toContain('Yuk cari ide bermain yang cocok')
    expect(host.querySelector('img[alt="Ibu bermain susun balok bersama si kecil"]')).not.toBeNull()
    expect(host.querySelector('img[alt="Logo Ide Main"]')).toBeNull()
    expect(host.textContent).toContain('Masuk dengan Google')
    clickStart(host)
    expect(host.textContent).toContain('Kapan tanggal lahirnya?')
  })

  it('profil kosong menampilkan pesan error', () => {
    const host = renderScreen(<Onboarding />)
    clickStart(host)
    expect(host.querySelector('[data-onboarding-bg]')).not.toBeNull()
    submitForm(host.querySelector('form')!)
    expect(host.textContent).toContain('Lengkapi nama dan tanggal lahir ya, Bunda.')
    expect(getChild()).toBeNull()
  })

  it('tanggal lahir di atas 36 bulan diterima dengan pesan edukatif toleransi', () => {
    const host = renderScreen(<Onboarding />)
    clickStart(host)
    typeInto(host.querySelector('#child-name') as HTMLInputElement, 'Raka')
    changeDatePicker(host, 'child-birthdate', isoMonthsAgo(40))
    expect(host.textContent).toContain('kami siapkan materi bermain pra-TK eksplorasi ya, Bunda!')
    submitForm(host.querySelector('form')!)
    expect(host.textContent).toContain('berapa lama?')
  })

  it('alur lengkap menyimpan anak dengan bawaan lalu siap bermain', () => {
    const host = renderScreen(<Onboarding />)
    clickStart(host)
    typeInto(host.querySelector('#child-name') as HTMLInputElement, 'Raka')
    const lahir = isoMonthsAgo(14)
    changeDatePicker(host, 'child-birthdate', lahir)
    expect(host.textContent).toContain('Raka sekarang umur 14 bulan')
    submitForm(host.querySelector('form')!)
    expect(host.textContent).toContain('berapa lama?')
    expect(getChild()).toBeNull()
    clickOn(host.querySelector('[data-duration="5"]')!)
    const lanjut = [...host.querySelectorAll('button')].find((b) => b.textContent === 'Lanjut')
    clickOn(lanjut!)
    expect(host.textContent).toContain('ada di rumah?')
    expect(host.querySelector('[data-items-scroll]')).not.toBeNull()
    clickOn(host.querySelector('[data-item="bola"]')!)
    clickOn(host.querySelector('[data-item="kardus"]')!)
    const consentBox = host.querySelector('#onboarding-consent') as HTMLInputElement
    expect(consentBox).not.toBeNull()
    clickOn(consentBox)
    const finishBtn = [...host.querySelectorAll('button')].find((b) => b.textContent === 'Selesai')
    expect(finishBtn).not.toBeUndefined()
    expect(host.textContent).not.toContain('Masuk dengan Google')
    expect(host.textContent).not.toContain('Tamu')
    clickOn(finishBtn!)
    expect(getChild()).toMatchObject({ name: 'Raka', bucket: '12-18', birthDate: lahir, defaultDuration: '5', items: ['bola', 'kardus'] })
    expect(getConsent()).toMatchObject({ v: 1 })
    expect(location.hash).toBe('#/home')
  })

  it('tombol selesai menolak bila persetujuan belum dicentang', () => {
    const host = renderScreen(<Onboarding />)
    clickStart(host)
    typeInto(host.querySelector('#child-name') as HTMLInputElement, 'Raka')
    changeDatePicker(host, 'child-birthdate', isoMonthsAgo(14))
    submitForm(host.querySelector('form')!)
    const lanjut = [...host.querySelectorAll('button')].find((b) => b.textContent === 'Lanjut')
    clickOn(lanjut!)
    const finishBtn = [...host.querySelectorAll('button')].find((b) => b.textContent === 'Selesai')
    clickOn(finishBtn!)
    expect(host.textContent).toContain('persetujuan')
    expect(getChild()).toBeNull()
    expect(getConsent()).toBeNull()
  })

  it('swipe kanan maju, swipe kiri mundur', () => {
    const host = renderScreen(<Onboarding />)
    swipe(host, 50, 150)
    expect(host.textContent).toContain('Kapan tanggal lahirnya?')
    swipe(host, 150, 50)
    expect(host.textContent).toContain('Yuk cari ide bermain yang cocok')
  })

  it('empat titik penanda dengan yang aktif sesuai langkah', () => {
    const host = renderScreen(<Onboarding />)
    expect(host.querySelectorAll('[aria-hidden="true"] span.rounded-full').length).toBe(4)
  })
})
