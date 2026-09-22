import { describe, it, expect, beforeEach } from 'vitest'
import { Home, greetingForHour } from './Home'
import { addChild, storeReady, resetStore, updateChild, getChildren, isoToday } from '../store/store'
import { cleanupScreens, clickOn, renderScreen } from '../test/render'
beforeEach(async () => {
  cleanupScreens()
  document.body.innerHTML = ''
  sessionStorage.clear()
  await storeReady
  await resetStore()
  addChild({ name: 'Raka', bucket: '9-12' })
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

describe('main bersama', () => {  it('memilih dua anak menampilkan badge bersama', () => {
    addChild({ name: 'Dinda', bucket: '6-9' })
    const host = renderScreen(<Home />)
    const dinda = [...host.querySelectorAll('button')].find((b) => b.textContent === 'Dinda')
    clickOn(dinda!)
    expect(host.textContent).toContain('Raka & Dinda')
    expect(host.textContent).toContain('Main bersama')
  })

  it('usia berjauhan menampilkan catatan gabungan', () => {
    addChild({ name: 'Kecil', bucket: '6-9' })
    addChild({ name: 'Besar', bucket: '18-24' })
    const host = renderScreen(<Home />)
    const byName = (n: string) => [...host.querySelectorAll('button')].find((b) => b.textContent === n)!
    clickOn(byName('Kecil'))
    clickOn(byName('Raka'))
    clickOn(byName('Besar'))
    expect(host.textContent).toContain('Kecil & Besar')
    expect(host.textContent).toContain('Usia berjauhan')
  })

  it('bawaan durasi memfilter rekomendasi dengan catatan', () => {
    updateChild(getChildren()[0].id, { defaultDuration: '5' })
    const host = renderScreen(<Home />)
    expect(host.textContent).toContain('Menyesuaikan bawaan')
  })

  it('ganti anak tidak memakai override basi milik komposisi lain', () => {
    addChild({ name: 'Dinda', bucket: '6-9' })
    const rakaId = getChildren()[0].id
    sessionStorage.setItem(`home_override_idea_${isoToday()}_${rakaId}`, 'masuk-keluar')
    const host = renderScreen(<Home />)
    const shown = () => host.querySelector('#idea-slot a[href^="#/activity/"]')?.getAttribute('href')
    expect(shown()).toBe('#/activity/masuk-keluar')
    const dinda = [...host.querySelectorAll('button')].find((b) => b.textContent === 'Dinda')!
    clickOn(dinda)
    expect(shown()).not.toBe('#/activity/masuk-keluar')
  })
})
