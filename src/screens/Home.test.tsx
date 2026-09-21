import { describe, it, expect, beforeEach } from 'vitest'
import { Home, greetingForHour } from './Home'
import { setChild, storeReady, resetStore } from '../store/store'
import { clickOn, renderScreen } from '../test/render'

beforeEach(async () => {
  document.body.innerHTML = ''
  await storeReady
  await resetStore()
  setChild({ name: 'Raka', bucket: '9-12' })
})

describe('Home', () => {
  it('menyapa Bunda dan menampilkan konteks anak', () => {
    const host = renderScreen(<Home />)
    expect(host.textContent).toContain(', Bunda!')
    expect(host.textContent).not.toContain('Hai, Raka!')
    expect(host.textContent).toContain('Raka')
    expect(host.textContent).toContain('Ide untuk hari ini')
    expect(host.textContent).toContain('Mulai bermain')
    expect(host.textContent).toContain('Main Sekarang')
  })

  it('modal Main Sekarang memberi hasil 1-klik Tanpa Alat', () => {
    const host = renderScreen(<Home />)
    const openBtn = [...host.querySelectorAll('button')].find((b) => b.textContent?.includes('Main Sekarang'))
    clickOn(openBtn!)
    const btnNone = host.querySelector('[data-qp-mode="none"]')
    expect(btnNone).not.toBeNull()
    clickOn(btnNone!)
    expect(host.textContent).toContain('Main Ini Sekarang')
  })
})

describe('greetingForHour', () => {
  it('pagi/siang/sore/malam sesuai jam', () => {
    expect(greetingForHour(6)).toBe('Selamat pagi')
    expect(greetingForHour(12)).toBe('Selamat siang')
    expect(greetingForHour(16)).toBe('Selamat sore')
    expect(greetingForHour(21)).toBe('Selamat malam')
  })
})
