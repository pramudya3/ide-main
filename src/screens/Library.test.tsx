import { describe, it, expect, beforeEach } from 'vitest'
import { Library, resetLibraryFilters } from './Library'
import { addChild, storeReady, resetStore } from '../store/store'
import { ACTIVITIES } from '../data/activities'
import { filterActivities, allLibraryActivities } from '../lib/filter'
import { BANK_ACTIVITIES } from '../data/bankActivities'
import { clickOn, renderScreen, typeInto } from '../test/render'

beforeEach(async () => {
  document.body.innerHTML = ''
  await storeReady
  await resetStore()
  resetLibraryFilters()
  addChild({ name: 'Raka', bucket: '9-12' })
})

describe('Library', () => {
  it('preset bucket dari beranda langsung memfilter usia', () => {
    sessionStorage.setItem('library_bucket_preset', '9-12')
    const host = renderScreen(<Library />)
    const pill = [...host.querySelectorAll('button')].find((b) => b.textContent === '9–12 bulan')!
    expect(pill.className).toContain('is-selected')
    expect(sessionStorage.getItem('library_bucket_preset')).toBeNull()
  })

  it('preset kategori dari beranda memfilter dan membuka panel filter', () => {
    sessionStorage.setItem('library_category_preset', 'belajar')
    const host = renderScreen(<Library />)
    const pill = [...host.querySelectorAll('button')].find((b) => b.textContent === 'Belajar')!
    expect(pill.className).toContain('is-selected')
    expect(sessionStorage.getItem('library_category_preset')).toBeNull()
    const total = Number(host.textContent!.match(/(\d+) aktivitas/)![1])
    expect(total).toBeLessThan(ACTIVITIES.length)
  })

  it('preset kategori dan usia tersalin berdua dari beranda', () => {
    sessionStorage.setItem('library_bucket_preset', '9-12')
    sessionStorage.setItem('library_category_preset', 'mandiri')
    const host = renderScreen(<Library />)
    const total = Number(host.textContent!.match(/(\d+) aktivitas/)![1])
    const all = filterActivities(allLibraryActivities(), { bucket: '9-12', category: 'mandiri' })
    expect(total).toBe(all.length)
    expect(host.querySelector('.bg-ink')?.textContent).toBe('2')
  })

  it('koleksi mencakup bank belajar dan kemandirian', () => {
    const host = renderScreen(<Library />)
    expect(host.textContent).toMatch(/1[.,]?225 aktivitas/)
  })

  it('filter kategori kemandirian menyaring bank yang sesuai', () => {
    sessionStorage.setItem('library_category_preset', 'mandiri')
    const host = renderScreen(<Library />)
    const total = Number(host.textContent!.match(/(\d+) aktivitas/)![1])
    const bankMandiri = BANK_ACTIVITIES.filter((b) => b.category === 'mandiri').length
    expect(total).toBeGreaterThan(bankMandiri - 1)
  })

  it('reset mengembalikan kategori ke semua', () => {
    sessionStorage.setItem('library_category_preset', 'belajar')
    const host = renderScreen(<Library />)
    clickOn([...host.querySelectorAll('button')].find((b) => b.textContent?.includes('Reset Semua'))!)
    const semua = [...host.querySelectorAll('button')].find((b) => b.textContent === 'Semua')!
    expect(semua.className).toContain('is-selected')
    expect(host.textContent).toMatch(/\d+ aktivitas/)
  })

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

  it('input pencarian menyaring hasil berdasarkan kata kunci', () => {
    const host = renderScreen(<Library />)
    const input = host.querySelector('input[type="text"]') as HTMLInputElement
    expect(input).not.toBeNull()
    typeInto(input, 'bola')
    expect(host.textContent).toContain('bola')
  })

  it('filter bertahan saat layar dibuka ulang sampai direset', () => {
    const first = renderScreen(<Library />)
    clickOn([...first.querySelectorAll('button')].find((b) => b.textContent === 'Kardus')!)
    const second = renderScreen(<Library />)
    const badge = second.querySelector('.bg-ink')
    expect(badge?.textContent).toBe('1')
  })

  it('awal hanya menampilkan 24 kartu dengan tombol muat lagi', () => {
    const host = renderScreen(<Library />)
    const total = Number(host.textContent!.match(/(\d+) aktivitas/)![1])
    expect(total).toBeGreaterThan(24)
    expect(host.querySelector('.space-y-2\\.5')!.children.length).toBe(24)
    const more = [...host.querySelectorAll('button')].find((b) => b.textContent?.startsWith('Tampilkan'))
    expect(more).not.toBeUndefined()
    clickOn(more!)
    expect(host.querySelector('.space-y-2\\.5')!.children.length).toBe(Math.min(48, total))
  })

  it('pil fokus menyempit mengikuti hasil tersaring', () => {
    const host = renderScreen(<Library />)
    const all = host.querySelector('[data-focus-options]')!.querySelectorAll('button').length
    clickOn([...host.querySelectorAll('button')].find((b) => b.textContent === '6–9 bulan')!)
    const narrowed = host.querySelector('[data-focus-options]')!.querySelectorAll('button').length
    expect(narrowed).toBeLessThan(all)
    expect(host.querySelector('.space-y-2\\.5')!.children.length).toBeLessThanOrEqual(24)
  })
})
