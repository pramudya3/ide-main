import { describe, it, expect, beforeEach } from 'vitest'
import { Home } from './Home'
import { setChild, storeReady, resetStore } from '../store/store'
import { clickOn, renderScreen } from '../test/render'

beforeEach(async () => {
  document.body.innerHTML = ''
  await storeReady
  await resetStore()
  setChild({ name: 'Raka', bucket: '9-12' })
})

describe('Home', () => {
  it('menampilkan sapaan, rekomendasi, dan tombol Main Sekarang', () => {
    const host = renderScreen(<Home />)
    expect(host.textContent).toContain('Hai, Raka!')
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
