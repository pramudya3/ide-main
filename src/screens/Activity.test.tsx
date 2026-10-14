import { describe, it, expect, beforeEach } from 'vitest'
import { Activity } from './Activity'
import { addChild, setProStatus, storeReady, resetStore } from '../store/store'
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

  it('aktivitas bank terkunci untuk pengguna gratis seperti aktivitas PRO lain', () => {
    const host = renderScreen(<Activity id="bank-belajar-6-9-01" />)
    expect(host.textContent).toContain('Aktivitas Khusus Versi Pro')
    expect(host.textContent).toContain('Buka Akses Pro Sekarang')
    expect(host.textContent).not.toContain('Cara melakukan')
  })

  it('menampilkan detail aktivitas bank belajar dengan tema dan tombol selesai belajar', () => {
    setProStatus(true)
    location.hash = '#/activity/bank-belajar-6-9-01'
    const host = renderScreen(<Activity id="bank-belajar-6-9-01" />)
    expect(host.textContent).toContain('Sapa dengan nama')
    expect(host.textContent).toContain('Pagi · Belajar')
    expect(host.textContent).toContain('Cara melakukan')
    expect(host.textContent).toContain('Yang bisa dikatakan')
    const doneBtn = [...host.querySelectorAll('button')].find((b) => b.textContent?.includes('Selesai Belajar'))
    expect(doneBtn).not.toBeUndefined()
    clickOn(doneBtn!)
    expect(location.hash).toBe('#/selesai/bank-belajar-6-9-01')
  })

  it('menampilkan detail aktivitas bank mandiri dengan tombol selesai & catat', () => {
    setProStatus(true)
    location.hash = '#/activity/bank-mandiri-18-24-01'
    const host = renderScreen(<Activity id="bank-mandiri-18-24-01" />)
    expect(host.textContent).toContain('Malam · Kemandirian')
    const doneBtn = [...host.querySelectorAll('button')].find((b) => b.textContent?.includes('Selesai & Catat'))
    expect(doneBtn).not.toBeUndefined()
    clickOn(doneBtn!)
    expect(location.hash).toBe('#/selesai/bank-mandiri-18-24-01')
  })

  it('tombol kembali dan bagikan memenuhi standar target sentuh min-h-[44px]', () => {
    const host = renderScreen(<Activity id="masuk-keluar" />)
    const backBtn = [...host.querySelectorAll('button')].find((b) => b.textContent?.includes('Kembali'))
    expect(backBtn).not.toBeUndefined()
    expect(backBtn?.className).toContain('min-h-[44px]')

    const shareBtn = [...host.querySelectorAll('button')].find((b) => b.textContent?.includes('Bagikan'))
    expect(shareBtn).not.toBeUndefined()
    expect(shareBtn?.className).toContain('min-h-[44px]')
  })

  it('tombol kembali navigasi ke #/home jika dibuka dari luar tanpa riwayat internal', () => {
    sessionStorage.removeItem('internal_nav_count')
    location.hash = '#/activity/masuk-keluar'
    const host = renderScreen(<Activity id="masuk-keluar" />)
    const backBtn = [...host.querySelectorAll('button')].find((b) => b.textContent?.includes('Kembali'))
    clickOn(backBtn!)
    expect(location.hash).toBe('#/home')
  })
})
