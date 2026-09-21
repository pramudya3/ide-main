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

  it('filter durasi dan energi menyaring hasil', () => {
    const host = renderScreen(<Library />)
    const before = host.textContent!.match(/(\d+) aktivitas/)![1]
    const dur5 = [...host.querySelectorAll('button')].find((b) => b.textContent === '5 mnt')
    expect(dur5).not.toBeUndefined()
    clickOn(dur5!)
    const afterDur = host.textContent!.match(/(\d+) aktivitas/)![1]
    expect(Number(afterDur)).toBeLessThanOrEqual(Number(before))
    const aktif = [...host.querySelectorAll('button')].find((b) => b.textContent === 'Aktif')
    expect(aktif).not.toBeUndefined()
    clickOn(aktif!)
    expect(host.textContent).toMatch(/\d+ aktivitas/)
    expect(aktif!.className).toContain('is-selected')
  })
})
