import { describe, it, expect, beforeEach } from 'vitest'
import { renderActivity } from './activity'
import { setChild } from '../lib/storage'

beforeEach(() => localStorage.clear())

describe('renderActivity', () => {
  it('merender detail aktivitas yang cocok dengan umur anak', () => {
    localStorage.setItem('hima:child', JSON.stringify({ name: 'Raka', birthDate: '2025-06-01' }))
    const html = renderActivity('masuk-keluar')
    expect(html).toBeTruthy()
    expect(html).toContain('Masuk & Keluar')
    expect(html).toContain('Selesai bermain')
  })

  it('null untuk aktivitas di luar bucket umur anak', () => {
    localStorage.setItem('hima:child', JSON.stringify({ name: 'Raka', birthDate: '2025-06-01' }))
    expect(renderActivity('lihat-mainan-warna')).toBeNull()
  })
})