import { describe, it, expect, beforeEach } from 'vitest'
import { act } from 'react'
import { Home, greetingForHour } from './Home'
import { addChild, storeReady, resetStore, updateChild, getChildren, getHistory, isoToday, setDayPhoto, setProStatus, getChild } from '../store/store'
import { clickOn, renderScreen, typeInto, submitForm, changeDatePicker } from '../test/render'
import { _resetModalStackForTest } from '../components/useEscapeKey'

beforeEach(async () => {
  _resetModalStackForTest()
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
    expect(host.textContent).toContain('Mulai')
  })

  it('baris belajar dan mandiri punya tautan cari ide lain ke koleksi terfilter', () => {
    const host = renderScreen(<Home />)
    for (const cat of ['belajar', 'mandiri']) {
      const link = host.querySelector(`[data-cari-ide="${cat}"]`)!
      expect(link.getAttribute('href')).toBe('#/library')
    }
    clickOn(host.querySelector('[data-cari-ide="belajar"]')!)
    expect(sessionStorage.getItem('library_category_preset')).toBe('belajar')
    expect(sessionStorage.getItem('library_bucket_preset')).not.toBeNull()

    sessionStorage.clear()
    clickOn(host.querySelector('[data-cari-ide="mandiri"]')!)
    expect(sessionStorage.getItem('library_category_preset')).toBe('mandiri')
  })

  it('beranda tidak lagi punya baris catat aktivitas lain', () => {
    const host = renderScreen(<Home />)
    expect(host.textContent).not.toContain('Catat aktivitas lain')
    expect(host.querySelector('[data-catat-lain]')).toBeNull()
    expect(host.textContent).not.toContain('Tambah Aktivitas')
  })

  it('kategori tetap punya aksi cari ide lain setelah catat manual dihapus', () => {
    const host = renderScreen(<Home />)
    for (const cat of ['bermain', 'belajar', 'mandiri']) {
      expect(host.querySelector(`[data-cari-ide="${cat}"]`)).not.toBeNull()
    }
  })

  it('judul activity pada kartu boleh dua baris', () => {
    const host = renderScreen(<Home />)
    const judul = host.querySelector('[data-idea-open] [data-judul-ide]')!
    expect(judul.className).toContain('line-clamp-2')
    expect(judul.className).not.toContain('truncate')
  })

  it('beranda tidak lagi menampilkan kartu Cerita Minggu Ini', async () => {
    const { addPlayRecord } = await import('../store/store')
    addPlayRecord('masuk-keluar', { category: 'bermain', mood: 'tertarik' })
    const host = renderScreen(<Home />)
    expect(host.querySelector('[data-testid="ringkas-minggu"]')).toBeNull()
    expect(host.textContent).not.toContain('Cerita Minggu Ini')
  })

  it('beranda tetap membuka aktivitas hari ini tanpa perlu digulir lewat kartu ringkasan', () => {
    const host = renderScreen(<Home />)
    const slot = host.querySelector('#idea-slot')!
    expect(slot.textContent).toContain('Aktivitas Hari Ini')
    expect(host.textContent).not.toContain('Belum ada main yang tercatat')
  })

  it('tidak ada tombol Ide lain pada dasbor', () => {
    const host = renderScreen(<Home />)
    const ideLain = [...host.querySelectorAll('button')].find((b) => b.textContent === 'Ide lain')
    expect(ideLain).toBeUndefined()
  })

  it('tautan lihat semua aktivitas hari ini mengarah ke menu jurnal', () => {
    setProStatus(true)
    const host = renderScreen(<Home />)
    const tautan = [...host.querySelectorAll('a')].find((a) => a.textContent?.includes('Lihat semua aktivitas hari ini'))
    expect(tautan).not.toBeUndefined()
    expect(tautan!.getAttribute('href')).toBe('#/progress')
  })

  it('blok progres (titik dan hitungan) berada di poin kedua kartu', () => {
    setProStatus(true)
    const host = renderScreen(<Home />)
    const kartu = host.querySelector('#idea-slot')!
    const judul = kartu.querySelector('h2')!
    const progres = kartu.querySelector('[data-testid="daily-progress"]')!
    expect(judul.textContent).toContain('Aktivitas Hari Ini')
    expect(progres.textContent).toContain('aktivitas selesai')
    expect(progres.getAttribute('aria-label')).toContain('aktivitas selesai')
    expect(kartu.innerHTML.indexOf('Aktivitas Hari Ini') < kartu.innerHTML.indexOf('data-testid="daily-progress"')).toBe(true)
  })

  it('hitungan selesai memakai tiga titik, bukan bilah progres', () => {
    setProStatus(true)
    const host = renderScreen(<Home />)
    const progres = host.querySelector('[data-testid="daily-progress"]')!
    expect(progres.getAttribute('aria-label')).toBe('0 dari 3 aktivitas selesai')
    const titik = progres.querySelectorAll('[data-titik]')
    expect(titik).toHaveLength(3)
    expect(progres.querySelector('div[style*="width"]')).toBeNull()
    expect(titik[0].className).toContain('bg-ink/15')
  })

  it('titik aktif mengikuti jumlah aktivitas yang sudah selesai', async () => {
    const { addPlayRecord } = await import('../store/store')
    setProStatus(true)
    addPlayRecord('manual:belajar-membaca-buku', { source: 'manual', category: 'belajar', title: 'Membaca buku' })
    const host = renderScreen(<Home />)
    const progres = host.querySelector('[data-testid="daily-progress"]')!
    expect(progres.getAttribute('aria-label')).toBe('1 dari 3 aktivitas selesai')
    const titik = [...progres.querySelectorAll('[data-titik]')]
    expect(titik[0].className).toContain('bg-pine')
    expect(titik[1].className).toContain('bg-ink/15')
    expect(titik[2].className).toContain('bg-ink/15')
  })

  it('counter berubah menjadi 1 dari 3 saat aktivitas bermain rekomendasi selesai dimainkan', async () => {
    const { addPlayRecord, setLastPlayedId } = await import('../store/store')
    setProStatus(true)
    const host0 = renderScreen(<Home />)
    const initialBermainHref = host0.querySelector('[data-idea-open="bermain"]')!.getAttribute('href')!
    const playedId = initialBermainHref.replace('#/activity/', '')
    addPlayRecord(playedId, { category: 'bermain' })
    setLastPlayedId(playedId)
    sessionStorage.setItem('pick_next_play_idea', 'true')

    const host = renderScreen(<Home />)
    const progres = host.querySelector('[data-testid="daily-progress"]')!
    expect(progres.getAttribute('aria-label')).toBe('1 dari 3 aktivitas selesai')
    const nextBermainHref = host.querySelector('[data-idea-open="bermain"]')!.getAttribute('href')!
    expect(nextBermainHref).not.toBe(initialBermainHref)
  })

  it('counter tetap mendeteksi selesai bermain untuk record legacy tanpa field category', async () => {
    const { addPlayRecord } = await import('../store/store')
    setProStatus(true)
    const host0 = renderScreen(<Home />)
    const playedId = host0.querySelector('[data-idea-open="bermain"]')!.getAttribute('href')!.replace('#/activity/', '')
    addPlayRecord(playedId)

    const host = renderScreen(<Home />)
    const progres = host.querySelector('[data-testid="daily-progress"]')!
    expect(progres.getAttribute('aria-label')).toBe('1 dari 3 aktivitas selesai')
  })

  it('kartu yang sudah selesai tidak lagi menampilkan baris Sudah selesai hari ini', async () => {
    const { addPlayRecord } = await import('../store/store')
    const host0 = renderScreen(<Home />)
    const id = host0.querySelector('[data-idea-open="belajar"]')!.getAttribute('href')!.replace('#/activity/', '')
    addPlayRecord(id, { source: 'bank', category: 'belajar' })
    const host = renderScreen(<Home />)
    const kartu = host.querySelector('[data-testid="daily-cat-belajar"]')!
    expect(kartu.querySelector('[data-idea-open="belajar"]')?.textContent).toContain('Selesai')
    expect(host.textContent).not.toContain('Sudah selesai hari ini')
    expect(kartu.querySelector('[data-check]')).toBeNull()
    expect(kartu.querySelector('[data-cari-ide="belajar"]')).not.toBeNull()
    expect(kartu.querySelector('[data-catat-lain]')).toBeNull()
  })

  it('baris cari ide lain tidak menampilkan range umur', () => {
    const host = renderScreen(<Home />)
    for (const cat of ['bermain', 'belajar', 'mandiri']) {
      const cari = host.querySelector(`[data-cari-ide="${cat}"]`)!
      expect(cari.textContent).toContain('Cari ide lain')
      expect(cari.textContent).not.toContain('bulan')
      expect(cari.textContent).not.toContain('tahun')
    }
  })

  it('tanpa bawaan tidak menampilkan chip saringan', () => {
    const host = renderScreen(<Home />)
    expect(host.textContent).not.toContain('Sesuai bawaan si kecil')
  })

  it('bawaan durasi menampilkan chip saringan di kartu ide', async () => {
    await resetStore()
    addChild({ name: 'Sari', bucket: '9-12', defaultDuration: '5' })
    const host = renderScreen(<Home />)
    expect(host.textContent).toContain('Sesuai bawaan si kecil')
  })

  it('kartu sapaan memakai ilustrasi ibu dan anak tanpa terpotong', () => {
    const host = renderScreen(<Home />)
    const card = host.querySelector('[data-testid="greeting-card"]') as HTMLElement
    expect(card.style.backgroundImage).toContain('/img/beranda-sapaan.webp')
    expect(card.style.backgroundSize).toBe('58% auto')
    expect(card.style.backgroundPosition).toBe('right center')
    expect(card.style.backgroundRepeat).toBe('no-repeat')
    expect(card.className).toContain('bg-cream-soft')
  })

  it('ilustrasi tidak diulang di plat judul hari ini', () => {
    const host = renderScreen(<Home />)
    expect(host.querySelector('[data-testid="hero-ilustrasi"]')).toBeNull()
    expect(host.querySelectorAll('img').length).toBe(1)
    expect(host.innerHTML).not.toContain('beranda-ibu-anak')
  })

  it('kartu sapaan memuat satu-satunya judul hari ini', () => {
    const host = renderScreen(<Home />)
    const card = host.querySelector('[data-testid="greeting-card"]') as HTMLElement
    const judul = host.querySelectorAll('h1')
    expect(judul).toHaveLength(1)
    expect(judul[0].textContent).toBe('Stimulasi apa hari ini?')
    expect(card.contains(judul[0])).toBe(true)
  })

  it('kartu sapaan hanya memuat sapaan, tanggal, dan judul hari ini', () => {
    const host = renderScreen(<Home />)
    const card = host.querySelector('[data-testid="greeting-card"]') as HTMLElement
    expect(card.textContent).toContain(greetingForHour(new Date().getHours()))
    expect(card.textContent).toContain(', Bunda!')
    expect(card.textContent).toContain('Stimulasi apa hari ini?')
    expect(card.textContent?.match(/Stimulasi apa hari ini\?/g)).toHaveLength(1)
    expect(card.textContent).not.toContain('Aktivitas untuk si kecil')
    expect(card.textContent).not.toContain('Umur')
    expect(card.textContent).not.toContain('Raka')
  })

  it('kartu sapaan memakai logo dan tidak lagi memakai avatar inisial', () => {
    const host = renderScreen(<Home />)
    const card = host.querySelector('[data-testid="greeting-card"]') as HTMLElement
    expect(card.querySelector('img[src="/img/logo.webp"]')).not.toBeNull()
    expect(card.querySelectorAll('img').length).toBe(1)
    expect(card.querySelector('[data-testid="avatar-anak"]')).toBeNull()
    expect(card.querySelector('span[aria-hidden="true"]')).toBeNull()
  })

  it('menampilkan tombol Tambah Anak saat data anak kosong dan membuka modal create saat ditekan', async () => {
    await resetStore()
    const host = renderScreen(<Home />)
    expect(host.textContent).toContain('Belum ada data si kecil.')
    const tambahBtn = [...host.querySelectorAll('button')].find((b) => b.textContent?.includes('Tambah Anak'))
    expect(tambahBtn).not.toBeUndefined()
    clickOn(tambahBtn!)
    expect(host.textContent).toContain('Tambah Profil Anak')
    expect(host.querySelector('#child-modal-name')).not.toBeNull()
  })

  it('pengguna gratis langsung melihat paywall saat menambah anak kedua dari beranda', () => {
    const host = renderScreen(<Home />)
    clickOn(host.querySelector('[data-tambah-anak]')!)

    expect(host.querySelector('#child-modal-name')).toBeNull()
    expect(host.textContent).toContain('Buka Seluruh Ide Bermain')
    expect(getChildren()).toHaveLength(1)
  })

  it('pengguna PRO bisa menyimpan anak kedua dari beranda', () => {
    setProStatus(true)
    const host = renderScreen(<Home />)
    clickOn(host.querySelector('[data-tambah-anak]')!)
    typeInto(host.querySelector('#child-modal-name') as HTMLInputElement, 'Dinda')
    changeDatePicker(host, 'child-modal-birthdate', '2025-08-01')
    submitForm(host.querySelector('form')!)

    expect(getChildren()).toHaveLength(2)
    expect(getChildren().some((c) => c.name === 'Dinda')).toBe(true)
  })
})

describe('siapa yang main', () => {
  it('tetap muncul saat hanya ada satu anak', () => {
    const host = renderScreen(<Home />)
    const section = host.querySelector('[data-testid="siapa-yang-main"]')!
    expect(section.textContent).toContain('Siapa yang main?')
    expect(section.textContent).toContain('Raka')
    expect(section.textContent).toContain('9–12 bulan')
  })

  it('section ini satu-satunya tempat nama anak di beranda', () => {
    const host = renderScreen(<Home />)
    const card = host.querySelector('[data-testid="greeting-card"]')!
    expect(card.textContent).not.toContain('Raka')
    expect(host.querySelectorAll('[data-testid="siapa-yang-main"]')).toHaveLength(1)
  })

  it('anak tunggal tampil sebagai status, bukan tombol yang tidak melakukan apa pun', () => {
    const host = renderScreen(<Home />)
    const section = host.querySelector('[data-testid="siapa-yang-main"]')!
    expect(section.querySelectorAll('button[data-child]')).toHaveLength(0)
    const card = section.querySelector('[data-child]')!
    expect(card.tagName).toBe('DIV')
    expect(card.className).toContain('is-selected')
  })

  it('dua anak memakai tombol pilihan yang bisa digantian', () => {
    addChild({ name: 'Dinda', bucket: '6-9' })
    const host = renderScreen(<Home />)
    const section = host.querySelector('[data-testid="siapa-yang-main"]')!
    const buttons = [...section.querySelectorAll('button[data-child]')]
    expect(buttons).toHaveLength(2)
    const raka = buttons.find((b) => b.textContent?.includes('Raka'))!
    const dinda = buttons.find((b) => b.textContent?.includes('Dinda'))!
    expect(raka.getAttribute('aria-pressed')).toBe('true')
    expect(dinda.getAttribute('aria-pressed')).toBe('false')
    clickOn(dinda)
    expect(host.textContent).toContain('Main bersama')
  })

  it('kartu tambah anak membuka modal profil dari beranda', () => {
    setProStatus(true)
    const host = renderScreen(<Home />)
    clickOn(host.querySelector('[data-tambah-anak]')!)
    expect(host.textContent).toContain('Tambah Profil Anak')
  })
})

describe('dasbor 3 kategori', () => {
  it('menampilkan momen foto dan 3 baris kategori', () => {
    setProStatus(true)
    const host = renderScreen(<Home />)
    expect(host.querySelector('[data-testid="momen-hari-ini"]')).not.toBeNull()
    expect(host.querySelector('[data-testid="daily-cat-bermain"]')).not.toBeNull()
    expect(host.querySelector('[data-testid="daily-cat-belajar"]')).not.toBeNull()
    expect(host.querySelector('[data-testid="daily-cat-mandiri"]')).not.toBeNull()
  })
  it('beranda tidak punya kendali tandai selesai di kategori mana pun', () => {
    setProStatus(true)
    const host = renderScreen(<Home />)
    expect(host.querySelectorAll('[data-check]')).toHaveLength(0)
    expect(host.textContent).not.toContain('Tandai selesai')
    expect(getHistory()).toHaveLength(0)
  })
  it('baris belajar menampilkan saran bank harian', () => {
    const host = renderScreen(<Home />)
    const row = host.querySelector('[data-testid="daily-cat-belajar"]')!
    expect(row.querySelector('[data-idea-open="belajar"]')).not.toBeNull()
  })
  it('saran bank tetap bisa dibuka walau sudah selesai', async () => {
    const { addPlayRecord } = await import('../store/store')
    const host = renderScreen(<Home />)
    const link = host.querySelector('[data-idea-open="belajar"]')!
    const href = link.getAttribute('href')!
    expect(href).toMatch(/^#\/activity\/bank-belajar-/)
    const id = href.replace('#/activity/', '')
    addPlayRecord(id, { source: 'bank', category: 'belajar' })
    const rerender = renderScreen(<Home />)
    const linkAfter = rerender.querySelector('[data-idea-open="belajar"]')!
    expect(linkAfter.getAttribute('href')).toBe(href)
    expect(rerender.querySelector('[data-idea-open="belajar"]')?.textContent).toContain('Selesai')
  })
  it('entri manual tidak lagi ditampilkan sebagai baris di kartu kategori', async () => {
    const { addPlayRecord } = await import('../store/store')
    addPlayRecord('manual:belajar-membaca-buku', { source: 'manual', category: 'belajar', title: 'Membaca buku', note: 'Huruf A dan B' })
    const host = renderScreen(<Home />)
    const row = host.querySelector('[data-testid="daily-cat-belajar"]')!
    expect(row.textContent).not.toContain('Membaca buku')
    expect(row.querySelector('[data-manual-open]')).toBeNull()
    expect(host.textContent).not.toContain('Catatanmu')
  })
  it('entri manual lama tidak muncul lagi dan tidak bisa dicatat ulang dari beranda', async () => {
    const { addPlayRecord } = await import('../store/store')
    addPlayRecord('manual:belajar-membaca-buku', { source: 'manual', category: 'belajar', title: 'Membaca buku' })
    const host = renderScreen(<Home />)
    expect(host.textContent).not.toContain('Catat aktivitas lain')
    expect(host.querySelector('[data-catat-lain]')).toBeNull()
  })

  it('kontrol tandai selesai tidak muncul walau kategori punya entri manual', async () => {
    const { addPlayRecord } = await import('../store/store')
    addPlayRecord('manual:belajar-membaca-buku', { source: 'manual', category: 'belajar', title: 'Membaca buku' })
    const host = renderScreen(<Home />)
    expect(host.querySelector('[data-check="belajar"]')).toBeNull()
  })

  it('setiap kategori punya aksi cari ide lain yang memfilter usia dan kategori', () => {
    const host = renderScreen(<Home />)
    for (const cat of ['bermain', 'belajar', 'mandiri']) {
      const row = host.querySelector(`[data-testid="daily-cat-${cat}"]`)!
      const cari = row.querySelector(`[data-cari-ide="${cat}"]`)
      expect(cari).not.toBeNull()
      expect(cari!.getAttribute('href')).toBe('#/library')
    }
    clickOn(host.querySelector('[data-cari-ide="bermain"]')!)
    expect(sessionStorage.getItem('library_bucket_preset')).toBe('9-12')
    expect(sessionStorage.getItem('library_category_preset')).toBe('bermain')
  })

  it('tiga sub bagian punya anatomi kontrol yang sama persis', () => {
    const host = renderScreen(<Home />)
    const mask = (s: string | null) => (s ?? '').replace(/bermain|belajar|kemandirian|\bmain\b/gi, 'KAT')
    const shape = (cat: string) => {
      const row = host.querySelector(`[data-testid="daily-cat-${cat}"]`)!
      return {
        slot: mask(row.querySelector('h3')?.textContent?.trim() ?? ''),
        idea: row.querySelectorAll('[data-idea-open]').length,
        controls: [...row.querySelectorAll('[data-cari-ide]')].map((el) => mask(el.textContent?.trim() ?? '')),
        labels: [...row.querySelectorAll('[data-cari-ide]')].map(() => 'browse')
      }
    }
    const bermain = shape('bermain')
    expect(bermain.slot).toBe('Direkomendasikan siang/sore · KAT')
    for (const cat of ['belajar', 'mandiri']) {
      const lain = shape(cat)
      expect(lain.idea).toBe(bermain.idea)
      expect(lain.slot.endsWith(' · KAT')).toBe(true)
      expect(lain.slot.startsWith('Direkomendasikan ')).toBe(true)
      expect(lain.labels).toEqual(['browse'])
      expect(lain.controls).toEqual(bermain.controls)
    }
    expect(bermain.controls[0]).toContain('Cari ide lain')
    expect(host.querySelectorAll('[data-cari-ide]')).toHaveLength(3)
    expect(host.querySelectorAll('[data-catat-lain]')).toHaveLength(0)
    expect(host.querySelectorAll('[data-check]')).toHaveLength(0)
  })

  it('saran bank mengarah ke halaman aktivitas', async () => {
    const { resetStore, addChild } = await import('../store/store')
    await resetStore()
    addChild({ name: 'Besar', bucket: '18-24' })
    const host = renderScreen(<Home />)
    const link = host.querySelector('[data-idea-open="mandiri"]')!
    expect(link.getAttribute('href')).toMatch(/^#\/activity\/bank-mandiri-/)
  })

  it('foto tersimpan tampil sebagai thumbnail', () => {
    setDayPhoto(getChild()?.id ?? '', isoToday(), { dataUrl: 'data:image/jpeg;base64,AAA', caption: 'Main pagi ini' })
    const host = renderScreen(<Home />)
    const img = host.querySelector('[data-testid="momen-hari-ini"] img') as HTMLImageElement | null
    expect(img?.src).toContain('data:image/jpeg;base64,AAA')
    expect(host.textContent).toContain('Main pagi ini')
  })
  it('kartu belajar menampilkan saran bank sebagai satu-satunya ide', async () => {
    const { addPlayRecord } = await import('../store/store')
    addPlayRecord('manual:belajar-membaca-buku', { source: 'manual', category: 'belajar', title: 'Membaca buku', note: 'Huruf A dan B' })
    const host = renderScreen(<Home />)
    const row = host.querySelector('[data-testid="daily-cat-belajar"]')!
    expect(row.querySelectorAll('[data-idea-open="belajar"]')).toHaveLength(1)
    expect(row.textContent).not.toContain('Membaca buku')
  })
  it('tidak menampilkan banner dan selebrasi berlebihan di beranda', () => {
    setProStatus(true)
    const host = renderScreen(<Home />)
    expect(host.textContent).not.toContain('Bebas Screen Time')
    expect(host.textContent).not.toContain('Hebat sekali, Bunda! Seluruh aktivitas')
  })
  it('menampilkan label waktu rekomendasi pada setiap sub bagian', () => {
    setProStatus(true)
    const host = renderScreen(<Home />)
    expect(host.textContent).toContain('Direkomendasikan pagi · Belajar')
    expect(host.textContent).toContain('Direkomendasikan siang/sore · Bermain')
    expect(host.textContent).toContain('Direkomendasikan malam · Kemandirian')
    expect(host.textContent).not.toContain('Pagi · Belajar')
  })

  it('plat dan tiga sub bagian menyatu dalam satu blok hijau', () => {
    setProStatus(true)
    const host = renderScreen(<Home />)
    const unit = host.querySelector('[data-testid="daily-unit"]')!
    expect(unit.className).toContain('bg-sage-soft')
    expect(unit.className).toContain('overflow-hidden')
    expect(unit.querySelector('h2')?.textContent).toBe('Aktivitas Hari Ini')

    const cats = [...unit.querySelectorAll('[data-testid^="daily-cat-"]')].map((el) =>
      (el.getAttribute('data-testid') ?? '').replace('daily-cat-', '')
    )
    expect(cats).toEqual(['belajar', 'bermain', 'mandiri'])
    for (const cat of cats) {
      const sub = unit.querySelector(`[data-testid="daily-cat-${cat}"]`)!
      expect(sub.className).not.toContain('bg-white')
      expect(sub.className).toContain('border-white')
      expect(sub.className.includes('rounded-3xl')).toBe(false)
    }
  })

  it('tiap sub bagian memakai warna kategorinya sendiri, bukan satu warna untuk semua', () => {
    setProStatus(true)
    const host = renderScreen(<Home />)
    const warna: Record<string, string> = {
      belajar: 'bg-candy-sky-soft',
      bermain: 'bg-candy-peach-soft',
      mandiri: 'bg-candy-lime-soft'
    }
    for (const [cat, cls] of Object.entries(warna)) {
      const sub = host.querySelector(`[data-testid="daily-cat-${cat}"]`)!
      expect(sub.className).toContain(cls)
    }
    const kepala = host.querySelector('[data-testid="daily-kepala"]')!
    for (const cls of Object.values(warna)) {
      expect(kepala.className).not.toContain(cls)
    }
    expect(host.querySelector('[data-testid="daily-unit"]')!.className).toContain('bg-sage-soft')
  })

  it('label waktu tetap netral sementara nama kategori memakai warna section', () => {
    const host = renderScreen(<Home />)
    const h3 = host.querySelector('[data-testid="daily-cat-belajar"] h3')!
    expect(h3.textContent).toBe('Direkomendasikan pagi · Belajar')
    const parts = [...h3.querySelectorAll('span')].map((s) => [s.textContent ?? '', s.className])
    expect(parts[0][1]).toContain('text-ink/70')
    expect(parts[1][1]).toContain('text-sky-900')
  })

  it('pil status netral di semua sub bagian agar tidak tenggelam di warna section', () => {
    const host = renderScreen(<Home />)
    for (const cat of ['belajar', 'bermain', 'mandiri']) {
      const pil = host.querySelector(`[data-testid="daily-cat-${cat}"] [data-pil="mulai"]`)!
      expect(pil.className).toContain('bg-white')
      expect(pil.className).not.toContain('candy-peach')
      expect(pil.className).not.toContain('candy-lime')
    }
  })

  it('tidak ada pil kuning Waktu Sekarang di dalam blok', () => {
    setProStatus(true)
    const host = renderScreen(<Home />)
    const unit = host.querySelector('[data-testid="daily-unit"]')!
    expect(host.textContent).not.toContain('Waktu Sekarang')
    expect(unit.querySelector('.bg-candy-yellow')).toBeNull()
  })
})

describe('beranda wireframe', () => {
  it('menampilkan rekomendasi lainnya dengan tautan aktivitas', () => {
    setProStatus(true)
    const host = renderScreen(<Home />)
    const section = host.querySelector('[data-testid="rekomendasi-lain"]')!
    expect(section.textContent).toContain('Rekomendasi Lainnya')
    expect(section.querySelector('a[href^="#/activity/"]')).not.toBeNull()
  })

  it('area stimulasi jujur saat minggu kosong', () => {
    const host = renderScreen(<Home />)
    const section = host.querySelector('[data-testid="area-stimulasi"]')!
    expect(section.textContent).toContain('Area yang Sering Distimulasi')
    expect(section.textContent).toContain('akan terlihat setelah ada main yang tercatat')
  })

  it('area stimulasi terisi dari riwayat nyata', async () => {
    const { addPlayRecord } = await import('../store/store')
    addPlayRecord('bola-masuk-keranjang', { category: 'bermain', mood: 'tertarik' })
    const host = renderScreen(<Home />)
    const section = host.querySelector('[data-testid="area-stimulasi"]')!
    expect(section.textContent).toContain('%')
  })

  it('saran penyeimbang, momen, favorit, tips, dan kutipan tampil', async () => {
    const { addPlayRecord } = await import('../store/store')
    addPlayRecord('bola-masuk-keranjang', { category: 'bermain', mood: 'tertarik', note: 'Senang sekali' })
    addPlayRecord('bola-masuk-keranjang', { category: 'bermain', mood: 'tertarik' })
    const host = renderScreen(<Home />)
    expect(host.querySelector('[data-testid="coba-minggu-ini"]')!.textContent).toContain('Bisa dicoba minggu ini')
    expect(host.querySelector('[data-testid="momen-berarti"]')!.textContent).toContain('Senang sekali')
    const favorit = host.querySelector('[data-testid="aktivitas-favorit"]')!
    expect(favorit.textContent).toContain('Favorit')
    expect(favorit.textContent).toContain('Dimainkan 2×')
    expect(host.querySelector('[data-testid="tips-bunda"]')!.textContent).toContain('Tips untuk Bunda')
    expect(host.querySelector('[data-testid="quote-tumbuh"]')!.textContent).toContain('waktu berkualitas bersama')
  })

  it('klik Lihat semua di seksi tips bunda membuka TipsModal', () => {
    const host = renderScreen(<Home />)
    const tipsSection = host.querySelector('[data-testid="tips-bunda"]')!
    const lihatSemuaBtn = [...tipsSection.querySelectorAll('button')].find((b) => b.textContent?.includes('Lihat semua'))
    expect(lihatSemuaBtn).not.toBeUndefined()
    expect(host.querySelector('[role="dialog"]')).toBeNull()
    clickOn(lihatSemuaBtn!)
    expect(host.querySelector('[role="dialog"]')).not.toBeNull()
    expect(host.querySelector('#tips-modal-title')!.textContent).toContain('Tips untuk Bunda')
  })

  it('klik kartu aktivitas menyimpan target seksi ke sessionStorage untuk restorasi scroll', () => {
    const host = renderScreen(<Home />)
    const link = host.querySelector('[data-idea-open="bermain"]') as HTMLAnchorElement
    expect(link).not.toBeNull()
    clickOn(link)
    expect(sessionStorage.getItem('home_scroll_target')).toBe('daily-cat-bermain')
  })

  it('favorit jujur saat belum ada pengulangan', () => {
    const host = renderScreen(<Home />)
    expect(host.querySelector('[data-testid="aktivitas-favorit"]')!.textContent).toContain('akan terlihat setelah')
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

describe('main bersama', () => {
  it('memilih dua anak menampilkan badge bersama', () => {
    addChild({ name: 'Dinda', bucket: '6-9' })
    const host = renderScreen(<Home />)
    const dinda = [...host.querySelectorAll('button[data-child]')].find((b) => b.textContent?.includes('Dinda'))
    clickOn(dinda!)
    expect(host.textContent).toContain('Raka & Dinda')
    expect(host.textContent).toContain('Main bersama')
  })

  it('usia berjauhan menampilkan catatan gabungan', () => {
    addChild({ name: 'Kecil', bucket: '6-9' })
    addChild({ name: 'Besar', bucket: '18-24' })
    const host = renderScreen(<Home />)
    const byName = (n: string) => [...host.querySelectorAll('button[data-child]')].find((b) => b.textContent?.startsWith(n))!
    clickOn(byName('Kecil'))
    clickOn(byName('Raka'))
    clickOn(byName('Besar'))
    expect(host.textContent).toContain('Kecil & Besar')
    expect(host.textContent).toContain('Usia berjauhan')
  })

  it('bawaan durasi memfilter rekomendasi', () => {
    updateChild(getChildren()[0].id, { defaultDuration: '5' })
    const host = renderScreen(<Home />)
    expect(host.textContent).toContain('5 menit')
  })

  it('ganti anak tidak memakai override basi milik komposisi lain', () => {
    addChild({ name: 'Dinda', bucket: '6-9' })
    const rakaId = getChildren()[0].id
    sessionStorage.setItem(`home_override_idea_${isoToday()}_${rakaId}`, 'masuk-keluar')
    const host = renderScreen(<Home />)
    const shown = () => host.querySelector('#idea-slot [data-idea-open="bermain"]')?.getAttribute('href')
    expect(shown()).toBe('#/activity/masuk-keluar')
    const dinda = [...host.querySelectorAll('button[data-child]')].find((b) => b.textContent?.includes('Dinda'))!
    clickOn(dinda)
    expect(shown()).not.toBe('#/activity/masuk-keluar')
  })

  it('seleksi anak tunggal tersimpan persisten dan memfilter data mingguan dengan benar', () => {
    addChild({ name: 'Dinda', bucket: '6-9' })
    let host = renderScreen(<Home />)
    const byName = (n: string) => [...host.querySelectorAll('button[data-child]')].find((b) => b.textContent?.startsWith(n))!

    clickOn(byName('Dinda'))
    clickOn(byName('Raka'))

    expect(host.textContent).toContain('Dinda')
    expect(host.textContent).not.toContain('Raka & Dinda')

    document.body.innerHTML = ''
    host = renderScreen(<Home />)
    expect(host.textContent).toContain('Dinda')
    expect(host.textContent).not.toContain('Raka & Dinda')
  })

  it('seksi kartu si kecil sedang rewel membuka SOS modal dan gestur back (popstate) menutupnya', () => {
    const host = renderScreen(<Home />)
    const sosCard = [...host.querySelectorAll('button')].find((b) => b.textContent?.includes('Si kecil sedang rewel?'))
    expect(sosCard).toBeDefined()
    expect(host.textContent).not.toContain('Bantuan Cepat (SOS) Anak Rewel')

    clickOn(sosCard!)
    expect(host.textContent).toContain('Bantuan Cepat (SOS) Anak Rewel')

    act(() => {
      window.dispatchEvent(new PopStateEvent('popstate'))
    })

    expect(host.textContent).not.toContain('Bantuan Cepat (SOS) Anak Rewel')
  })
})
