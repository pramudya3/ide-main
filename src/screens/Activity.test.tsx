import { describe, it, expect, beforeEach } from 'vitest'
import { Activity } from './Activity'
import { addChild, storeReady, resetStore } from '../store/store'
import { clickOn, renderScreen } from '../test/render'

beforeEach(async () => {
  document.body.innerHTML = ''
  await storeReady
  await resetStore()
  addChild({ name: 'Raka', bucket: '12-18' })
})

describe('Activity', () => {
  it('menampilkan detail aktivitas yang dikenal', () => {
    const host = renderScreen(<Activity id="masuk-keluar" />)
    expect(host.textContent).toContain('Masuk & Keluar')
    expect(host.textContent).toContain('Cara bermain')
    expect(host.textContent).toContain('Mulai Bermain (Fokus)')
  })

  it('id tak dikenal tidak render apa-apa', () => {
    const host = renderScreen(<Activity id="tidak-ada" />)
    expect(host.textContent).toBe('')
  })

  it('aktivitas di luar bucket tetap bisa dilihat dengan info usia', () => {
    const host = renderScreen(<Activity id="lihat-mainan-warna" />)
    expect(host.textContent).toContain('Lihat Mainan Warna')
    expect(host.textContent).toContain('Aktivitas untuk usia')
  })

  it('selesai bermain pindah ke halaman catatan', () => {
    location.hash = '#/activity/masuk-keluar'
    const host = renderScreen(<Activity id="masuk-keluar" />)
    const doneBtn = [...host.querySelectorAll('button')].find((b) => b.textContent?.includes('Selesai bermain'))
    clickOn(doneBtn!)
    expect(location.hash).toBe('#/selesai/masuk-keluar')
  })

  it('aktivitas non-free menampilkan status khusus pro', () => {
    const host = renderScreen(<Activity id="lihat-mainan-warna" />)
    expect(host.textContent).toContain('Aktivitas Khusus Versi Pro')
    expect(host.textContent).toContain('Buka Akses Pro Sekarang')
  })
})
