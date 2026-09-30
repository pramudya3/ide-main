import { describe, it, expect, beforeEach, vi } from 'vitest'
import { act } from 'react'
import { Progress } from './Progress'
import { addChild, storeReady, resetStore, addPlayRecord, setDayPhoto, getChild, setActiveIds, setMilestoneCheck } from '../store/store'
import { clickOn, renderScreen } from '../test/render'

beforeEach(async () => {
  document.body.innerHTML = ''
  sessionStorage.clear()
  await storeReady
  await resetStore()
  addChild({ name: 'Raka', bucket: '12-18' })
})

describe('Progress screen', () => {
  it('hanya mencentang hari saat aktivitas dimainkan, hari lain tetap titik', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-09-22T10:00:00.000Z'))

    addPlayRecord('masuk-keluar')

    const host = renderScreen(<Progress />)

    expect(host.textContent).toContain('1x bermain')
    expect(host.textContent).toContain('1 aktivitas selesai')

    const senBtn = host.querySelector('[data-date="2026-09-21"]')
    const selBtn = host.querySelector('[data-date="2026-09-22"]')
    const kamBtn = host.querySelector('[data-date="2026-09-24"]')

    expect(senBtn?.textContent).toContain('21')
    expect(kamBtn?.textContent).toContain('24')
    expect(selBtn?.getAttribute('aria-current')).toBe('date')
    expect(selBtn?.textContent).toContain('22')

    clickOn(senBtn!)
    expect(selBtn?.textContent).toContain('22')

    vi.useRealTimers()
  })

  it('mencatat total aktivitas bermain dengan benar jika bermain lebih dari 1x dalam sehari', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-09-22T10:00:00.000Z'))

    addPlayRecord('masuk-keluar')
    addPlayRecord('tepuk-tangan')

    const host = renderScreen(<Progress />)

    expect(host.textContent).toContain('2x bermain')
    expect(host.textContent).toContain('2 aktivitas selesai')

    const selBtn = host.querySelector('[data-date="2026-09-22"]')
    expect(selBtn?.getAttribute('aria-current')).toBe('date')
    clickOn(host.querySelector('[data-date="2026-09-21"]')!)
    expect(selBtn?.textContent).toContain('22')

    vi.useRealTimers()
  })

  it('memperbarui tampilan secara reaktif saat addPlayRecord dipanggil', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-09-22T10:00:00.000Z'))

    const host = renderScreen(<Progress />)
    expect(host.textContent).toContain('0x bermain')
    expect(host.textContent).toContain('0 aktivitas selesai')

    act(() => {
      addPlayRecord('masuk-keluar')
    })
    expect(host.textContent).toContain('1x bermain')
    expect(host.textContent).toContain('1 aktivitas selesai')

    vi.useRealTimers()
  })

  it('penanggal ala gambar: navigasi minggu menyeberang bulan', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-09-28T10:00:00.000Z'))

    const host = renderScreen(<Progress />)
    expect(host.textContent).toContain('September 2026')
    const strip = host.querySelector('[data-testid="journal-date-strip"]')!
    const dates = [...strip.querySelectorAll('[data-date]')].map((b) => b.getAttribute('data-date'))
    expect(dates).toEqual(['2026-09-28', '2026-09-29', '2026-09-30', '2026-10-01', '2026-10-02', '2026-10-03', '2026-10-04'])
    expect(host.querySelector('[data-date="2026-09-28"]')?.getAttribute('aria-current')).toBe('date')
    expect(host.querySelector('[data-date="2026-09-29"]')?.hasAttribute('disabled')).toBe(true)

    clickOn(host.querySelector('[aria-label="Minggu sebelumnya"]')!)
    const prev = [...host.querySelectorAll('[data-testid="journal-date-strip"] [data-date]')].map((b) => b.getAttribute('data-date'))
    expect(prev[0]).toBe('2026-09-21')
    expect(prev[6]).toBe('2026-09-27')

    clickOn(host.querySelector('[aria-label="Minggu berikutnya"]')!)
    const back = [...host.querySelectorAll('[data-testid="journal-date-strip"] [data-date]')].map((b) => b.getAttribute('data-date'))
    expect(back[0]).toBe('2026-09-28')

    vi.useRealTimers()
  })

  it('respons observasi tampil di daftar tanggal', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-09-22T10:00:00.000Z'))

    addPlayRecord('masuk-keluar', { mood: 'sangat-tertarik', note: 'Ikut sampai selesai' })

    const host = renderScreen(<Progress />)
    expect(host.textContent).toContain('😊 Sangat tertarik')
    expect(host.textContent).toContain('Ikut sampai selesai')

    vi.useRealTimers()
  })

  it('entri manual dan catatan tampil di daftar tanggal', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-09-22T10:00:00.000Z'))

    addPlayRecord('manual:belajar-membaca-buku', { source: 'manual', category: 'belajar', title: 'Membaca buku', note: 'Huruf A dan B' })

    const host = renderScreen(<Progress />)
    expect(host.textContent).toContain('Membaca buku')
    expect(host.textContent).toContain('Huruf A dan B')

    vi.useRealTimers()
  })

  it('foto hari yang dipilih tampil beserta caption', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-09-22T10:00:00.000Z'))

    setDayPhoto(getChild()?.id ?? '', '2026-09-22', { dataUrl: 'data:image/jpeg;base64,AAA', caption: 'Main pagi ini' })

    const host = renderScreen(<Progress />)
    const img = host.querySelector('[data-testid="journal-photo"] img') as HTMLImageElement | null
    expect(img?.src).toContain('data:image/jpeg;base64,AAA')
    expect(host.textContent).toContain('Main pagi ini')

    vi.useRealTimers()
  })

  it('satu penanggal di atas tab dipakai bersama kedua tab', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-09-30T10:00:00.000Z'))

    const host = renderScreen(<Progress />)
    const strip = host.querySelector('[data-testid="journal-date-strip"]')!
    const tabs = host.querySelector('[data-testid="tab-aktivitas"]')!
    expect(strip.compareDocumentPosition(tabs) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()

    clickOn(host.querySelector('[data-date="2026-09-29"]')!)
    clickOn(host.querySelector('[data-testid="tab-perkembangan"]')!)
    expect(host.querySelectorAll('[data-testid="journal-date-strip"]').length).toBe(1)
    clickOn(host.querySelector('[data-testid="tab-aktivitas"]')!)
    expect(host.querySelector('[data-date="2026-09-29"]')?.getAttribute('aria-current')).toBe('date')

    vi.useRealTimers()
  })

  it('tombol panah minggu tanpa padding jepit agar ikon penuh', () => {
    const host = renderScreen(<Progress />)
    for (const label of ['Minggu sebelumnya', 'Minggu berikutnya']) {
      const btn = host.querySelector(`[aria-label="${label}"]`)!
      expect(btn.className).toContain('p-0')
      expect(btn.querySelector('svg')).not.toBeNull()
    }
  })

  it('tanggal yang punya progres tetap menampilkan angka, tidak centang', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-09-28T10:00:00.000Z'))

    addPlayRecord('masuk-keluar')
    const host = renderScreen(<Progress />)
    clickOn(host.querySelector('[data-date="2026-09-28"]')!)

    const strip = host.querySelector('[data-testid="journal-date-strip"]')!
    for (const btn of [...strip.querySelectorAll('[data-date]')]) {
      const teks = btn.textContent ?? ''
      expect(teks).not.toContain('✓')
      expect(teks).toMatch(/\d/)
    }
    const punya = host.querySelector('[data-date="2026-09-28"]')!
    expect(punya.textContent).toContain('28')
    expect(punya.className).toContain('bg-candy-mint')

    vi.useRealTimers()
  })

  it('judul aktivitas di jurnal boleh dua baris', () => {
    addPlayRecord('masuk-keluar')
    const host = renderScreen(<Progress />)
    clickOn(host.querySelector('[data-testid="tab-aktivitas"]')!)
    const judul = host.querySelector('[data-judul-jurnal]')
    expect(judul).not.toBeNull()
    expect(judul!.className).toContain('line-clamp-2')
    expect(judul!.className).not.toContain('truncate')
  })

  it('tab perkembangan memakai penanggal yang sama dan bisa pindah minggu', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-09-28T10:00:00.000Z'))

    const host = renderScreen(<Progress />)
    clickOn(host.querySelector('[data-testid="tab-perkembangan"]')!)
    const strip = host.querySelector('[data-testid="journal-date-strip"]')!
    expect(strip.querySelectorAll('[data-date]').length).toBe(7)
    clickOn(host.querySelector('[aria-label="Minggu sebelumnya"]')!)
    expect(host.querySelector('[data-date="2026-09-21"]')).not.toBeNull()

    vi.useRealTimers()
  })

  it('memiliki 2 tab aktivitas dan perkembangan dengan strip tanggal', () => {
    const host = renderScreen(<Progress />)
    expect(host.querySelector('[data-testid="tab-aktivitas"]')).not.toBeNull()
    expect(host.querySelector('[data-testid="tab-perkembangan"]')).not.toBeNull()
    expect(host.querySelector('[data-testid="journal-date-strip"]')).not.toBeNull()
  })

  it('tab perkembangan menampilkan taman bermain', () => {
    const host = renderScreen(<Progress />)
    clickOn(host.querySelector('[data-testid="tab-perkembangan"]')!)
    expect(host.textContent).toContain('Taman Bermain')
  })

  it('tab perkembangan menampilkan tonggak usia yang bisa dicentang', () => {
    const host = renderScreen(<Progress />)
    clickOn(host.querySelector('[data-testid="tab-perkembangan"]')!)
    expect(host.querySelector('[data-testid="milestone-list"]')).not.toBeNull()
    expect(host.textContent).toContain('Setiap anak berbeda')
    const first = host.querySelector('[data-testid="milestone-list"] button')!
    clickOn(first)
    expect(first.textContent).toContain('✓')
  })

  it('dua anak aktif punya kartu tonggak terpisah sesuai umurnya', () => {
    const raka = getChild()!
    const ardi = addChild({ name: 'Ardi', bucket: '36-48' })
    setActiveIds([raka.id, ardi.id])

    const host = renderScreen(<Progress />)
    clickOn(host.querySelector('[data-testid="tab-perkembangan"]')!)

    const rakaCard = host.querySelector(`[data-milestone-child="${raka.id}"]`)
    const ardiCard = host.querySelector(`[data-milestone-child="${ardi.id}"]`)
    expect(rakaCard?.textContent).toContain('Raka')
    expect(ardiCard?.textContent).toContain('Ardi')
    expect(rakaCard?.textContent).toContain('12–18')
    expect(ardiCard?.textContent).toContain('3–4')
  })

  it('centang tonggak di satu anak tidak mencentang di anak lain seusia', () => {
    const raka = getChild()!
    const nara = addChild({ name: 'Nara', bucket: '12-18' })
    setActiveIds([raka.id, nara.id])
    setMilestoneCheck(raka.id, 'm1218-berjalan', true)

    const host = renderScreen(<Progress />)
    clickOn(host.querySelector('[data-testid="tab-perkembangan"]')!)

    const rakaCard = host.querySelector(`[data-milestone-child="${raka.id}"]`)!
    const naraCard = host.querySelector(`[data-milestone-child="${nara.id}"]`)!
    expect(rakaCard.textContent).toContain('Berjalan sendiri beberapa langkah')
    expect(naraCard.textContent).toContain('Berjalan sendiri beberapa langkah')
    expect(rakaCard.querySelector('.is-selected')).not.toBeNull()
    expect(naraCard.querySelector('.is-selected')).toBeNull()
  })

  it('foto tiap anak tampil terpisah beserta namanya', () => {
    const raka = getChild()!
    const ardi = addChild({ name: 'Ardi', bucket: '36-48' })
    setActiveIds([raka.id, ardi.id])
    setDayPhoto(raka.id, '2026-09-30', { dataUrl: 'data:image/jpeg;base64,RAKA', caption: 'Raka di taman' })
    setDayPhoto(ardi.id, '2026-09-30', { dataUrl: 'data:image/jpeg;base64,ARDI', caption: 'Ardi di baskom' })

    const host = renderScreen(<Progress />)

    const photos = [...host.querySelectorAll('[data-testid="journal-photo"]')]
    expect(photos).toHaveLength(2)
    expect(host.textContent).toContain('Raka di taman')
    expect(host.textContent).toContain('Ardi di baskom')
    expect(host.textContent).toContain('Raka')
    expect(host.textContent).toContain('Ardi')
  })
})
