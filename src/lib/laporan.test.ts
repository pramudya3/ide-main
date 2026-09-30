import { describe, it, expect } from 'vitest'
import { rekapHarian, rekapMingguan } from './laporan'
import { weekOf } from './journal'
import type { PlayRecord, JournalNote } from './types'

const rekam = (over: Partial<PlayRecord> & { activityId: string }): PlayRecord => ({
  date: '2026-09-30',
  childId: 'c1',
  ...over
})

describe('rekapHarian', () => {
  it('merangkum aktivitas, durasi, dan respons hari itu', () => {
    const teks = rekapHarian('Raka', '2026-09-30', [
      rekam({ activityId: 'masuk-keluar', mood: 'tertarik' }),
      rekam({ activityId: 'tepuk-tangan', mood: 'biasa' })
    ])
    expect(teks).toContain('Raka')
    expect(teks).toContain('30 Sep')
    expect(teks).toContain('2 kali main')
    expect(teks).toContain('Masuk & Keluar')
    expect(teks).toContain('Tertarik')
  })

  it('jujur saat tidak ada aktivitas tanpa mengarang', () => {
    const teks = rekapHarian('Raka', '2026-09-30', [])
    expect(teks).toContain('Belum ada aktivitas yang tercatat')
    expect(teks).not.toContain('kali main')
  })

  it('mengutip catatan orang tua apa adanya', () => {
    const teks = rekapHarian('Raka', '2026-09-30', [
      rekam({ activityId: 'masuk-keluar', note: 'Suka menyusun balok sendiri' })
    ])
    expect(teks).toContain('Suka menyusun balok sendiri')
  })
})

describe('rekapMingguan', () => {
  it('mengurutkan catatan dari tanggal terlama ke terbaru', () => {
    const week = weekOf('2026-09-30')
    const records = [
      rekam({ date: '2026-09-30', activityId: 'masuk-keluar', note: 'Yang ketiga' }),
      rekam({ date: '2026-09-28', activityId: 'masuk-keluar', note: 'Yang pertama' }),
      rekam({ date: '2026-09-29', activityId: 'masuk-keluar', note: 'Yang kedua' })
    ]
    const teks = rekapMingguan('Raka', week, records, [])
    expect(teks.indexOf('Yang pertama')).toBeLessThan(teks.indexOf('Yang kedua'))
    expect(teks.indexOf('Yang kedua')).toBeLessThan(teks.indexOf('Yang ketiga'))
  })

  it('mengagregasi seminggu dan deterministik', () => {
    const week = weekOf('2026-09-30')
    const records = [
      rekam({ date: '2026-09-28', activityId: 'masuk-keluar', mood: 'tertarik' }),
      rekam({ date: '2026-09-29', activityId: 'masuk-keluar', mood: 'sangat-tertarik' }),
      rekam({ date: '2026-09-30', activityId: 'tepuk-tangan', note: 'Meniru suara moo' })
    ]
    const notes: JournalNote[] = [
      { id: 'n1', childId: 'c1', date: '2026-09-29', text: 'Pertama kali bilang mau air', createdAt: '2026-09-29' }
    ]
    const a = rekapMingguan('Raka', week, records, notes)
    const b = rekapMingguan('Raka', week, records, notes)
    expect(a).toBe(b)
    expect(a).toContain('Raka')
    expect(a).toContain('3 kali main')
    expect(a).toContain('Masuk & Keluar')
    expect(a).toContain('Pertama kali bilang mau air')
    expect(a).toContain('Meniru suara moo')
  })

  it('tidak berisi kata diagnosis, skor, atau bahasa menuntut', () => {
    const week = weekOf('2026-09-30')
    const teks = rekapMingguan('Raka', week, [rekam({ activityId: 'masuk-keluar' })], [])
    const lower = teks.toLowerCase()
    for (const banned of ['terlambat', 'autis', 'skor', 'level', 'gagal', 'harus bisa']) {
      expect(lower, banned).not.toContain(banned)
    }
    expect(teks).toContain('bukan penilaian medis')
  })

  it('minggu kosong tetap jujur dan mengajak tanpa menekan', () => {
    const week = weekOf('2026-09-30')
    const teks = rekapMingguan('Raka', week, [], [])
    expect(teks).toContain('Belum ada aktivitas yang tercatat')
    expect(teks).not.toContain('kali main')
  })
})
