import { describe, it, expect, beforeEach, vi } from 'vitest'
import { act } from 'react'
import { Progress } from './Progress'
import {
  addChild,
  addJournalNote,
  addPlayRecord,
  getChild,
  getJournalNotes,
  resetStore,
  setActiveIds,
  setDayPhoto,
  setMilestoneCheck,
  storeReady
} from '../store/store'
import { clickOn, renderScreen, typeInto } from '../test/render'
import type { Bucket } from '../lib/types'

beforeEach(async () => {
  document.body.innerHTML = ''
  sessionStorage.clear()
  await storeReady
  await resetStore()
  addChild({ name: 'Raka', bucket: '12-18' })
})

const clock = (iso: string) => {
  vi.useFakeTimers()
  vi.setSystemTime(new Date(`${iso}T10:00:00.000Z`))
}

const realClock = () => vi.useRealTimers()

const playOn = (iso: string, activityId: string, extras: Parameters<typeof addPlayRecord>[1] = {}) => {
  vi.setSystemTime(new Date(`${iso}T10:00:00.000Z`))
  addPlayRecord(activityId, extras)
}

const childPicker = (host: HTMLElement) => host.querySelectorAll('[role="radio"][data-child]')

describe('kalender jurnal', () => {
  it('menampilkan bulan berjalan, rentang minggu, dan tepat 7 sel', () => {
    clock('2026-09-30')
    const host = renderScreen(<Progress />)
    const strip = host.querySelector('[data-testid="journal-date-strip"]')!

    expect(host.textContent).toContain('September 2026')
    expect(host.querySelector('[data-testid="journal-week-span"]')?.textContent).toBe('28 Sep – 4 Okt')
    expect(strip.querySelectorAll('[data-date]')).toHaveLength(7)
    expect(host.querySelector('[data-date="2026-09-30"]')?.getAttribute('aria-current')).toBe('date')
    expect(host.querySelector('[data-date="2026-10-01"]')?.getAttribute('data-luar')).toBe('true')
    expect(host.querySelector('[data-date="2026-09-30"]')?.getAttribute('data-luar')).toBe('false')
    expect(host.querySelector('[data-date="2026-10-01"]')?.hasAttribute('disabled')).toBe(true)
    expect(host.querySelector('[data-date="2026-09-29"]')?.hasAttribute('disabled')).toBe(false)
    realClock()
  })

  it('panah bulan menggeser tanggal terpilih dan berhenti di bulan ini', () => {
    clock('2026-09-30')
    const host = renderScreen(<Progress />)

    clickOn(host.querySelector('[aria-label="Bulan sebelumnya"]')!)
    expect(host.textContent).toContain('Agustus 2026')
    expect(host.querySelector('[data-date="2026-08-30"]')?.getAttribute('aria-current')).toBe('date')

    clickOn(host.querySelector('[aria-label="Bulan berikutnya"]')!)
    expect(host.textContent).toContain('September 2026')
    expect(host.querySelector('[data-date="2026-09-30"]')?.getAttribute('aria-current')).toBe('date')
    expect(host.querySelector<HTMLButtonElement>('[aria-label="Bulan berikutnya"]')?.disabled).toBe(true)
    realClock()
  })

  it('tanda hari yang punya aktivitas adalah titik pine, bukan centang di dalam angka', () => {
    clock('2026-09-22')
    addPlayRecord('masuk-keluar')

    const host = renderScreen(<Progress />)
    const played = host.querySelector('[data-date="2026-09-22"]')!
    const kosong = host.querySelector('[data-date="2026-09-24"]')!

    expect(played.getAttribute('data-done')).toBe('true')
    expect(played.querySelector('.kalan-titik')).not.toBeNull()
    expect(played.querySelector('.kalan-angka')?.textContent).toBe('22')
    expect(kosong.getAttribute('data-done')).toBe('false')
    expect(kosong.querySelector('.kalan-titik')).toBeNull()
    expect(kosong.querySelector('.kalan-angka')?.textContent).toBe('24')
    realClock()
  })

  it('satu kalender dipakai kedua tab, tab berada di atas kalender, tanggal bertahan', () => {
    clock('2026-09-30')
    const host = renderScreen(<Progress />)
    const tabs = host.querySelector('[data-testid="tab-aktivitas"]')!
    const strip = host.querySelector('[data-testid="journal-date-strip"]')!
    expect(tabs.compareDocumentPosition(strip) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()

    clickOn(host.querySelector('[data-date="2026-09-29"]')!)
    clickOn(host.querySelector('[data-testid="tab-perkembangan"]')!)
    expect(host.querySelectorAll('[data-testid="journal-date-strip"]')).toHaveLength(1)

    clickOn(host.querySelector('[data-testid="tab-aktivitas"]')!)
    expect(host.querySelector('[data-date="2026-09-29"]')?.getAttribute('aria-current')).toBe('date')
    realClock()
  })

  it('tab aktif memakai aria-selected dan thumb kuning bergeser', () => {
    const host = renderScreen(<Progress />)
    expect(host.querySelector('[data-testid="tab-aktivitas"]')?.getAttribute('aria-selected')).toBe('true')
    expect(host.querySelector('.tabswitch-thumb')?.getAttribute('data-at')).toBe('0')

    clickOn(host.querySelector('[data-testid="tab-perkembangan"]')!)
    expect(host.querySelector('[data-testid="tab-aktivitas"]')?.getAttribute('aria-selected')).toBe('false')
    expect(host.querySelector('.tabswitch-thumb')?.getAttribute('data-at')).toBe('1')
  })
})

describe('pemilih anak di jurnal', () => {
  it('satu anak langsung tampil sebagai baris profil, tanpa perlu memilih', () => {
    const host = renderScreen(<Progress />)
    const baris = host.querySelector('[data-child]')!
    expect(baris.textContent).toContain('Raka')
    expect(baris.textContent).toContain('12–18 bulan')
    expect(baris.querySelector('svg')).not.toBeNull()
  })

  it('satu anak membuka sheet Pilih Anak dengan Kelola Profil Anak', () => {
    const host = renderScreen(<Progress />)
    clickOn(host.querySelector('[data-jurnal-anak]')!)
    expect(host.textContent).toContain('Pilih Anak')
    expect(host.querySelector('[data-sheet-child]')).not.toBeNull()
    expect(host.querySelector('[data-kelola-anak]')?.textContent).toContain('Kelola Profil Anak')
  })

  it('dua anak jadi dua kartu, yang aktif ditandai centang mint bukan kuning', () => {
    const raka = getChild()!
    const aisyah = addChild({ name: 'Aisyah', bucket: '36-48' })
    const host = renderScreen(<Progress />)

    expect(childPicker(host)).toHaveLength(2)
    expect(host.querySelector('[role="radiogroup"]')?.className).not.toContain('card-rail')
    const aktif = host.querySelector(`[data-child="${raka.id}"]`)!
    expect(aktif.getAttribute('aria-checked')).toBe('true')
    expect(aktif.className).toContain('is-active')
    expect(host.textContent).not.toContain('bg-candy-yellow')

    clickOn(host.querySelector(`[data-child="${aisyah.id}"]`)!)
    expect(host.querySelector(`[data-child="${aisyah.id}"]`)?.getAttribute('aria-checked')).toBe('true')
    expect(host.querySelector(`[data-child="${raka.id}"]`)?.getAttribute('aria-checked')).toBe('false')
    expect(host.textContent).toContain('3–4 tahun')
  })

  it('tiga anak jadi rail horizontal, lima anak menambah tombol Lainnya', () => {
    addChild({ name: 'Aisyah', bucket: '36-48' })
    addChild({ name: 'Naya', bucket: '24-36' })
    const host = renderScreen(<Progress />)
    expect(host.querySelector('[role="radiogroup"]')?.className).toContain('card-rail')
    expect(host.textContent).not.toContain('Lainnya')

    addChild({ name: 'Fadli', bucket: '48-60' })
    addChild({ name: 'Bimo', bucket: '9-12' })
    const banyak = renderScreen(<Progress />)
    expect(banyak.textContent).toContain('Lainnya')
    expect(childPicker(banyak)).toHaveLength(5)
  })

  it('ganti anak menggeser isi jurnal, ringkasan, dan tonggak', () => {
    clock('2026-09-22')
    addPlayRecord('masuk-keluar')
    const aisyah = addChild({ name: 'Aisyah', bucket: '36-48' })
    setActiveIds([aisyah.id])

    const host = renderScreen(<Progress />)
    expect(host.querySelector('[data-judul-jurnal]')?.textContent).toContain('Masuk & Keluar')

    clickOn(host.querySelector(`[data-child="${aisyah.id}"]`)!)
    expect(host.querySelector('[data-judul-jurnal]')).toBeNull()
    expect(host.querySelector('[data-testid="jurnal-kosong"]')).not.toBeNull()

    clickOn(host.querySelector('[data-testid="tab-perkembangan"]')!)
    expect(host.textContent).toContain('3–4 tahun')
    expect(host.querySelector('[data-testid="ringkasan-bulan"]')?.textContent).toContain('0aktivitas')
    realClock()
  })
})

describe('tab aktivitas', () => {
  it('menampilkan catatan hari terpilih beserta respons dan catatan', () => {
    clock('2026-09-22')
    addPlayRecord('masuk-keluar', { mood: 'sangat-tertarik', note: 'Ikut sampai selesai' })

    const host = renderScreen(<Progress />)
    expect(host.textContent).toContain('Hari Ini')
    expect(host.textContent).toContain('1 aktivitas selesai')
    expect(host.textContent).toContain('😊 Sangat tertarik')
    expect(host.textContent).toContain('Ikut sampai selesai')
    realClock()
  })

  it('entri manual tampil, judul boleh dua baris, dan tautan ke detailnya ada', () => {
    addPlayRecord('manual:belajar-membaca-buku', { source: 'manual', category: 'belajar', title: 'Membaca buku', note: 'Huruf A dan B' })
    const host = renderScreen(<Progress />)

    expect(host.textContent).toContain('Membaca buku')
    expect(host.textContent).toContain('Huruf A dan B')
    const judul = host.querySelector('[data-judul-jurnal]')!
    expect(judul.className).toContain('line-clamp-2')
    expect(judul.className).not.toContain('truncate')
  })

  it('baris aktivitas dari dataset membuka halaman detailnya', () => {
    addPlayRecord('masuk-keluar')
    const host = renderScreen(<Progress />)
    const link = host.querySelector('[data-judul-jurnal]')?.closest('a')
    expect(link?.getAttribute('href')).toBe('#/activity/masuk-keluar')
  })

  it('kondisi kosong hari ini menawarkan Cari Ide Aktivitas, foto, dan tips, tanpa Riwayat', () => {
    const host = renderScreen(<Progress />)
    expect(host.querySelector('[data-testid="jurnal-kosong"]')).not.toBeNull()
    expect(host.querySelector('[data-cari-ide]')?.textContent).toContain('Cari Ide Aktivitas')
    expect(host.querySelector('[data-tambah-foto]')).not.toBeNull()
    expect(host.textContent).toContain('Tips untuk Bunda')
    expect(host.textContent).toContain('0 aktivitas selesai')
    expect(host.querySelector('[aria-label="Riwayat sebelumnya"]')).toBeNull()
  })

  it('hari lampau yang kosong tidak Magnet ke Cari Ide Aktivitas, tapi foto tetap bisa diisi', () => {
    clock('2026-09-30')
    const host = renderScreen(<Progress />)
    clickOn(host.querySelector('[data-date="2026-09-28"]')!)

    const plate = host.querySelector('[data-testid="jurnal-hari"]')!
    expect(plate.textContent).toContain('Senin, 28 Sep')
    expect(plate.textContent).toContain('Belum ada catatan')
    expect(plate.textContent).toContain('Tidak ada aktivitas yang tercatat pada tanggal ini.')
    expect(host.querySelector('[data-cari-ide]')).toBeNull()
    expect(host.querySelector('[data-cari-ide-lain]')).toBeNull()
    expect(host.querySelector('[data-tambah-foto]')).not.toBeNull()
    expect(plate.textContent).toContain('Tips untuk Bunda')
    realClock()
  })

  it('hari ini yang kosong tetap Magnet ke Cari Ide Aktivitas dan punya baris cari ide', () => {
    const host = renderScreen(<Progress />)
    expect(host.querySelector('[data-cari-ide]')).not.toBeNull()
    const baris = host.querySelector('[data-cari-ide-lain]')
    expect(baris?.textContent).toContain('Cari ide dari Koleksi')
    expect(baris?.getAttribute('class')).toContain('min-h-[48px]')
  })

  it('hari yang sudah punya aktivitas memakai pil mint dan baris cari ide lain', () => {
    addPlayRecord('masuk-keluar')
    const host = renderScreen(<Progress />)
    const pil = host.querySelector('[data-pil="ada"]')!
    expect(pil.className).toContain('bg-candy-mint')
    expect(host.querySelector('[data-pil="kosong"]')).toBeNull()
    expect(host.querySelector('[data-tambah-foto]')).not.toBeNull()
    expect(host.querySelector('[data-cari-ide-lain]')?.textContent).toContain('Cari ide lain')
  })

  it('Riwayat menampilkan 3 hari lalu semua saat lihat semua, dan memilihnya menggeser isi hari', () => {
    clock('2026-09-30')
    playOn('2026-09-20', 'masuk-keluar')
    playOn('2026-09-22', 'masuk-keluar')
    playOn('2026-09-25', 'tepuk-tangan')
    playOn('2026-09-28', 'masuk-keluar')
    vi.setSystemTime(new Date('2026-09-30T10:00:00.000Z'))

    const host = renderScreen(<Progress />)
    expect(host.querySelectorAll('[data-riwayat]')).toHaveLength(3)
    expect(host.querySelector('[data-riwayat="2026-09-20"]')).toBeNull()

    clickOn(host.querySelector('[data-testid="lihat-semua-riwayat"]')!)
    expect(host.querySelectorAll('[data-riwayat]')).toHaveLength(4)
    expect(host.textContent).toContain('1 aktivitas · 10 menit')

    clickOn(host.querySelector('[data-riwayat="2026-09-28"]')!)
    expect(host.querySelector('[data-judul-jurnal]')?.textContent).toContain('Masuk & Keluar')
    expect(host.querySelector('[data-date="2026-09-28"]')?.getAttribute('aria-current')).toBe('date')
    realClock()
  })

  it('foto hari terpilih tampil beserta caption, dan tetap tampil saat hari kosong', () => {
    clock('2026-09-22')
    setDayPhoto(getChild()?.id ?? '', '2026-09-22', { dataUrl: 'data:image/jpeg;base64,AAA', caption: 'Main pagi ini' })
    addPlayRecord('masuk-keluar')

    const host = renderScreen(<Progress />)
    const img = host.querySelector('[data-testid="momen-foto"]') as HTMLImageElement | null
    expect(img?.src).toContain('data:image/jpeg;base64,AAA')
    expect(host.querySelector('[data-caption-input]')?.getAttribute('value')).toBe('Main pagi ini')

    clickOn(host.querySelector('[data-date="2026-09-21"]')!)
    expect(host.querySelector('[data-testid="momen-foto"]')).toBeNull()
    expect(host.querySelector('[data-tambah-foto]')).not.toBeNull()
    realClock()
  })

  it('foto milik anak lain tidak bocor ke jurnal anak yang sedang dibaca', () => {
    clock('2026-09-22')
    const lain = addChild({ name: 'Naya', bucket: '36-48' })
    setDayPhoto(lain.id, '2026-09-22', { dataUrl: 'data:image/jpeg;base64,NYA' })
    addPlayRecord('masuk-keluar')

    const host = renderScreen(<Progress />)
    expect(host.querySelector('[data-testid="momen-foto"]')).toBeNull()

    clickOn(host.querySelector(`[data-child="${lain.id}"]`)!)
    expect(host.querySelector('[data-testid="momen-foto"]')?.getAttribute('src')).toContain('NYA')
    realClock()
  })
})

describe('tab perkembangan', () => {
  it('Ringkasan Bulan Ini menghitung aktivitas, menit, dan hari aktif', () => {
    clock('2026-09-30')
    addPlayRecord('masuk-keluar')
    act(() => {
      addPlayRecord('tepuk-tangan')
    })

    const host = renderScreen(<Progress />)
    clickOn(host.querySelector('[data-testid="tab-perkembangan"]')!)

    const summary = host.querySelector('[data-testid="ringkasan-bulan"]')!
    expect(summary.textContent).toContain('Periode 1–30 September 2026')
    expect(summary.textContent).toContain('aktivitas')
    expect(summary.textContent).toContain('menit bermain')
    expect(summary.textContent).toContain('hari aktif')
    expect(summary.textContent).toContain('2')
    realClock()
  })

  it('Area yang Distimulasi menggambar bar per area, proporsional, dan membukanya ke panduan', () => {
    clock('2026-09-30')
    addPlayRecord('masuk-keluar')
    act(() => {
      addPlayRecord('masuk-keluar')
    })

    const host = renderScreen(<Progress />)
    clickOn(host.querySelector('[data-testid="tab-perkembangan"]')!)

    const areas = [...host.querySelectorAll('[data-area]')]
    expect(areas.length).toBeGreaterThan(1)
    const widths = areas.map((el) =>
      Number.parseFloat(el.querySelector<HTMLElement>('.area-bar > span')!.style.width)
    )
    expect(widths[0]).toBe(100)
    expect(widths.every((width) => width > 0)).toBe(true)
    expect(widths[0]).toBeGreaterThanOrEqual(widths[widths.length - 1])

    clickOn(areas[0])
    expect(host.querySelector('[role="dialog"]')?.getAttribute('aria-labelledby')).toBe('skill-info-title')
    realClock()
  })

  it('blok cerita mingguan dibingkai sebagai evaluasi, bukan ajakan kirim ke grup', () => {
    clock('2026-09-30')
    addPlayRecord('masuk-keluar')

    const host = renderScreen(<Progress />)
    clickOn(host.querySelector('[data-testid="tab-perkembangan"]')!)

    expect(host.querySelector('[data-testid="bagikan-cerita"]')).not.toBeNull()
    expect(host.textContent).toContain('untuk mengevaluasi tumbuh kembang si kecil')
    expect(host.textContent).not.toContain('grup keluarga')
    realClock()
  })

  it('Hal yang Mulai Terlihat memakai kalimat positif dan tetap menyebut bukan diagnosis', () => {    const host = renderScreen(<Progress />)
    act(() => {
      setMilestoneCheck(getChild()?.id ?? '', 'm1218-berjalan', true)
    })
    clickOn(host.querySelector('[data-testid="tab-perkembangan"]')!)

    expect(host.textContent).toContain('Mulai berjalan sendiri beberapa langkah')
    expect(host.textContent).toContain('Bukan penilaian dokter')
  })

  it('Hal yang Mulai Terlihat mengurutkan yang terbaru dicentang lebih dulu', () => {
    const childId = getChild()?.id ?? ''
    clock('2026-09-20')
    act(() => {
      setMilestoneCheck(childId, 'm1218-coret', true)
    })
    realClock()
    act(() => {
      setMilestoneCheck(childId, 'm1218-cangkir', true)
    })

    const host = renderScreen(<Progress />)
    clickOn(host.querySelector('[data-testid="tab-perkembangan"]')!)
    const terlihat = [...host.querySelectorAll('[data-terlihat]')].map((el) => el.textContent?.trim() ?? '')
    expect(terlihat[0]).toContain('Mulai minum dari cangkir dengan bantuan')
    expect(terlihat[1]).toContain('Mulai mencoret-coret dengan krayon')
  })

  it('Tonggak Perkembangan bisa disaring menurut area lalu dicentang', () => {
    const host = renderScreen(<Progress />)
    clickOn(host.querySelector('[data-testid="tab-perkembangan"]')!)
    const semua = host.querySelectorAll('[data-testid="milestone-list"] [data-tonggak]').length

    clickOn(host.querySelector('[data-filter="motorik"]')!)
    const motorik = host.querySelectorAll('[data-testid="milestone-list"] [data-tonggak]').length
    expect(motorik).toBeGreaterThan(0)
    expect(motorik).toBeLessThan(semua)
    expect(host.querySelector('[data-filter="motorik"]')?.getAttribute('aria-pressed')).toBe('true')

    clickOn(host.querySelector('[data-filter="semua"]')!)
    clickOn(host.querySelector('[data-testid="milestone-list"] [data-toggle-tonggak]')!)
    expect(host.querySelector('[data-testid="milestone-list"]')?.querySelector('.bg-pine')).not.toBeNull()
  })

  it('setiap filter area menampilkan isi atau keterangan kosong yang ramah', async () => {
    for (const bucket of ['6-9', '9-12', '12-18', '18-24', '24-36', '36-48', '48-60'] as Bucket[]) {
      document.body.innerHTML = ''
      await resetStore()
      addChild({ name: 'Anak', bucket })
      const host = renderScreen(<Progress />)
      clickOn(host.querySelector('[data-testid="tab-perkembangan"]')!)
      for (const filter of ['motorik', 'kognitif', 'bahasa', 'sosial', 'kemandirian']) {
        clickOn(host.querySelector(`[data-filter="${filter}"]`)!)
        const list = host.querySelector('[data-testid="milestone-list"]')
        const kosong = !list || list.querySelectorAll('[data-tonggak]').length === 0
        if (kosong) {
          expect(
            host.textContent,
            `${bucket}/${filter} kosong tanpa penjelasan`
          ).toContain('Belum ada tonggak di area ini')
        } else {
          expect(list!.querySelectorAll('[data-tonggak]').length).toBeGreaterThan(0)
        }
      }
    }
  }, 20000)

  it('daftar tonggak bisa diperluas sampai semua', () => {
    const host = renderScreen(<Progress />)
    clickOn(host.querySelector('[data-testid="tab-perkembangan"]')!)
    expect(host.querySelectorAll('[data-testid="milestone-list"] [data-tonggak]').length).toBe(5)

    clickOn(host.querySelector('[data-testid="lihat-semua-tonggak"]')!)
    expect(host.querySelectorAll('[data-testid="milestone-list"] [data-tonggak]').length).toBeGreaterThan(5)
  })

  it('centang tonggak di satu anak tidak mencentang di anak lain seusia', () => {
    const raka = getChild()!
    const aisyah = addChild({ name: 'Aisyah', bucket: '12-18' })
    setMilestoneCheck(raka.id, 'm1218-berjalan', true)

    const host = renderScreen(<Progress />)
    clickOn(host.querySelector(`[data-child="${aisyah.id}"]`)!)
    clickOn(host.querySelector('[data-testid="tab-perkembangan"]')!)
    expect(host.querySelector('[data-testid="milestone-list"]')?.querySelector('.bg-pine')).toBeNull()
  })

  it('Jurnal Bunda menggabungkan catatan dan momen berurutan', () => {
    clock('2026-09-30')
    const childId = getChild()?.id ?? ''
    addJournalNote(childId, 'Mulai belajar melambai', '2026-09-28')
    setDayPhoto(childId, '2026-09-26', { dataUrl: 'data:image/jpeg;base64,AAA', caption: 'Bermain di halaman' })

    const host = renderScreen(<Progress />)
    clickOn(host.querySelector('[data-testid="tab-perkembangan"]')!)

    const entries = [...host.querySelectorAll('[data-jurnal-entry]')]
    expect(entries).toHaveLength(2)
    expect(entries.map((el) => el.getAttribute('data-kind'))).toEqual(['catatan', 'momen'])
    expect(entries[0].textContent).toContain('Mulai belajar melambai')
    expect(entries[1].textContent).toContain('Bermain di halaman')
    realClock()
  })

  it('bisa menambah catatan lewat sheet dan menghapusnya lagi', () => {
    clock('2026-09-30')
    const childId = getChild()?.id ?? ''
    const host = renderScreen(<Progress />)
    clickOn(host.querySelector('[data-testid="tab-perkembangan"]')!)
    clickOn(host.querySelector('[data-tambah-catatan]')!)

    typeInto(host.querySelector<HTMLTextAreaElement>('[data-note-input]')!, 'Mulai bisa melompat satu kaki')
    clickOn(host.querySelector('[data-simpan-catatan]')!)
    expect(host.textContent).toContain('Mulai bisa melompat satu kaki')
    expect(getJournalNotes(childId)).toHaveLength(1)

    clickOn(host.querySelector('[data-hapus-catatan]')!)
    expect(host.textContent).not.toContain('Mulai bisa melompat satu kaki')
    expect(getJournalNotes(childId)).toHaveLength(0)
    realClock()
  })

  it('hapus catatan tidak menyentuh momen yang sudah tersimpan', () => {
    clock('2026-09-30')
    addJournalNote(getChild()?.id ?? '', 'Catatan hari Senin', '2026-09-28')
    setDayPhoto(getChild()?.id ?? '', '2026-09-27', { dataUrl: 'data:image/jpeg;base64,AAA', caption: 'Momen di taman' })

    const host = renderScreen(<Progress />)
    clickOn(host.querySelector('[data-testid="tab-perkembangan"]')!)
    clickOn(host.querySelector('[data-hapus-catatan]')!)
    expect(host.textContent).not.toContain('Catatan hari Senin')
    expect(host.textContent).toContain('Momen di taman')
    realClock()
  })
})
