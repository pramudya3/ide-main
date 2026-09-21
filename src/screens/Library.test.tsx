import { describe, it, expect, beforeEach } from 'vitest'
import { Library } from './Library'
import { setChild, storeReady, resetStore } from '../store/store'
import { clickOn, renderScreen } from '../test/render'

beforeEach(async () => {
  document.body.innerHTML = ''
  await storeReady
  await resetStore()
  setChild({ name: 'Raka', bucket: '9-12' })
})

describe('Library', () => {
  it('menampilkan filter dan jumlah hasil bawaan', () => {
    const host = renderScreen(<Library />)
    expect(host.textContent).toContain('Cari aktivitas')
    expect(host.textContent).toContain('Benda di rumah')
    expect(host.textContent).toMatch(/\d+ aktivitas/)
  })

  it('filter bahan menyaring hasil', () => {
    const host = renderScreen(<Library />)
    const kardus = [...host.querySelectorAll('button')].find((b) => b.textContent === 'Kardus')
    clickOn(kardus!)
    expect(host.textContent).toMatch(/\d+ aktivitas/)
    expect(kardus!.className).toContain('is-selected')
  })
})
