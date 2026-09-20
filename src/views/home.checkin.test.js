import { describe, it, expect, beforeEach } from 'vitest'
import { renderHome } from './home'

const child = () => localStorage.setItem('hima:child', JSON.stringify({ name: 'Raka', bucket: '9-12' }))

beforeEach(() => { localStorage.clear(); child() })

describe('renderHome check-in', () => {
  it('tanpa prefs hari ini -> menampilkan kartu check-in, tanpa chip', () => {
    const html = renderHome()
    expect(html).toContain('Bagaimana suasana si kecil')
    expect(html).not.toContain('data-prefs-summary')
  })
  it('dengan prefs hari ini -> menampilkan rekomendasi + chip', () => {
    const iso = new Date().toISOString().slice(0, 10)
    const prefs = { mood: 'ceria', duration: '10', location: 'dalam', preference: 'aktif' }
    localStorage.setItem('hima:todayPrefs', JSON.stringify({ [iso]: prefs }))
    const html = renderHome()
    expect(html).toContain('data-prefs-summary')
    expect(html).toContain('Mulai bermain')
  })
  it('check-in menampilkan opsi mood', () => {
    const html = renderHome()
    for (const label of ['ceria', 'santai', 'ngantuk', 'rewel']) {
      expect(html).toContain(label)
    }
  })
})