import { describe, it, expect, beforeEach } from 'vitest'
import { renderActivity } from './activity'

beforeEach(() => localStorage.clear())

describe('renderActivity', () => {
  it('merender detail aktivitas yang cocok dengan bucket anak', () => {
    localStorage.setItem('hima:child', JSON.stringify({ name: 'Raka', bucket: '12-18' }))
    const html = renderActivity('masuk-keluar')
    expect(html).toBeTruthy()
    expect(html).toContain('Masuk & Keluar')
    expect(html).toContain('Selesai bermain')
  })

  it('null untuk aktivitas di luar bucket anak', () => {
    localStorage.setItem('hima:child', JSON.stringify({ name: 'Raka', bucket: '12-18' }))
    expect(renderActivity('lihat-mainan-warna')).toBeNull()
  })
})