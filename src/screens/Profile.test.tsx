import { describe, it, expect, beforeEach } from 'vitest'
import { Profile } from './Profile'
import { addChild, setProStatus, storeReady, resetStore, getChildren } from '../store/store'
import { allLibraryActivities } from '../lib/filter'
import { clickOn, renderScreen, submitForm, typeInto, changeDatePicker } from '../test/render'

beforeEach(async () => {
  document.body.innerHTML = ''
  location.hash = '#/profil'
  await storeReady
  await resetStore()
  addChild({ name: 'Raka', bucket: '12-18', birthDate: '2025-06-01' })
})

describe('Profile', () => {
  it('menampilkan status keanggotaan uji coba dan tombol beli pro', () => {
    const host = renderScreen(<Profile />)
    expect(host.textContent).toContain('Versi Uji Coba (Gratis)')
    expect(host.textContent).toContain('12 ide pembuka gratis')
    expect(host.textContent).toContain('Beli Pro')
  })

  it('pengguna pro melihat jumlah seluruh ide yang terbuka', () => {
    setProStatus(true)
    const host = renderScreen(<Profile />)
    expect(host.textContent).toContain('Versi Pro Aktif')
    expect(host.textContent).toContain(`Semua ${allLibraryActivities().length} ide bermain terbuka`)
  })

  it('menampilkan seksi data dan privasi dengan tautan hukum', () => {
    const host = renderScreen(<Profile />)
    expect(host.textContent).toContain('Data dan Privasi')
    expect(host.textContent).toContain('Hapus data perangkat')
    expect(host.textContent).not.toContain('Unduh data saya')
    expect(host.textContent).not.toContain('Pulihkan cadangan')
    expect(host.querySelector('input[type="file"]')).toBeNull()
    expect(host.textContent).toContain('Hapus data perangkat')
    expect(host.querySelector('a[href="#/privasi"]')).not.toBeNull()
    expect(host.querySelector('a[href="#/syarat"]')).not.toBeNull()
  })

  it('kontrol hapus tersembunyi dalam lipatan tertutup', () => {
    const host = renderScreen(<Profile />)
    const details = host.querySelector('details')
    expect(details).not.toBeNull()
    expect(details!.hasAttribute('open')).toBe(false)
    expect(details!.textContent).toContain('Opsi lanjutan: hapus data')
    expect(details!.textContent).toContain('Hapus data perangkat')
  })

  it('anak berbawaan menampilkan info saringan ide harian', async () => {
    await resetStore()
    addChild({ name: 'Sari', bucket: '9-12', birthDate: '2025-06-01', defaultDuration: '5', items: ['bola', 'kardus'] })
    const host = renderScreen(<Profile />)
    expect(host.textContent).toContain('Ide harian disaring sesuai bawaan ini.')
  })

  it('tidak menyediakan penukaran kode voucher', () => {
    const host = renderScreen(<Profile />)
    expect(host.querySelector('input[placeholder="MAIN-XXXX-YYYY"]')).toBeNull()
  })

  it('mengetuk kartu pasang aplikasi membuka panduan', () => {
    const host = renderScreen(<Profile />)
    const card = host.querySelector('[role="button"]')
    expect(card).not.toBeNull()
    expect(card!.textContent).toContain('Cara pasang aplikasi di HP')
    clickOn(card!)
    expect(host.textContent).toContain('Pasang di Layar Utama HP')
  })

  it('ketika anak dihapus semua tidak kembali ke onboarding dan menampilkan empty state tambah anak', () => {
    const host = renderScreen(<Profile />)
    const hapusBtn = [...host.querySelectorAll('button')].find((b) => b.textContent?.trim() === 'Hapus')
    expect(hapusBtn).not.toBeUndefined()
    clickOn(hapusBtn!)

    const confirmBtn = [...host.querySelectorAll('button')].find((b) => b.textContent?.includes('Ya, Hapus Anak'))
    expect(confirmBtn).not.toBeUndefined()
    clickOn(confirmBtn!)

    expect(getChildren()).toHaveLength(0)
    expect(location.hash).toBe('#/profil')
    expect(host.textContent).toContain('Belum ada profil si kecil')
    expect(host.textContent).toContain('Tambah Anak')
  })

  it('bisa membuka modal tambah anak dan menambahkan anak baru', () => {
    setProStatus(true)
    const host = renderScreen(<Profile />)
    const tambahBtn = [...host.querySelectorAll('button')].find((b) => b.textContent?.includes('+ Tambah'))
    expect(tambahBtn).not.toBeUndefined()
    clickOn(tambahBtn!)

    expect(host.textContent).toContain('Tambah Profil Anak')
    const nameInput = host.querySelector('#child-modal-name') as HTMLInputElement
    expect(nameInput).not.toBeNull()
    typeInto(nameInput, 'Dinda')
    changeDatePicker(host, 'child-modal-birthdate', '2025-08-01')

    const form = host.querySelector('form')!
    submitForm(form)

    expect(getChildren()).toHaveLength(2)
    expect(getChildren().some((c) => c.name === 'Dinda')).toBe(true)
    expect(host.textContent).toContain('Dinda')
    expect(host.textContent).toContain('Profil si kecil berhasil ditambahkan.')
  })

  it('pengguna gratis langsung melihat paywall saat menekan tambah anak kedua', () => {
    const host = renderScreen(<Profile />)
    const tambahBtn = [...host.querySelectorAll('button')].find((b) => b.textContent?.includes('+ Tambah'))
    expect(tambahBtn).not.toBeUndefined()
    clickOn(tambahBtn!)

    expect(host.querySelector('#child-modal-name')).toBeNull()
    expect(host.textContent).toContain('Buka Seluruh Ide Bermain')
    expect(getChildren()).toHaveLength(1)
  })

  it('hanya ada satu tombol tambah saat sudah punya anak', () => {
    const host = renderScreen(<Profile />)
    const tambahBtns = [...host.querySelectorAll('button')].filter((b) =>
      (b.textContent || '').trim().startsWith('+ Tambah')
    )
    expect(tambahBtns).toHaveLength(1)
  })

  it('pengguna PRO bisa menyimpan anak kedua lewat form', () => {
    setProStatus(true)
    const host = renderScreen(<Profile />)
    const tambahBtn = [...host.querySelectorAll('button')].find((b) => b.textContent?.includes('+ Tambah'))
    expect(tambahBtn).not.toBeUndefined()
    clickOn(tambahBtn!)

    typeInto(host.querySelector('#child-modal-name') as HTMLInputElement, 'Dinda')
    changeDatePicker(host, 'child-modal-birthdate', '2025-08-01')
    submitForm(host.querySelector('form')!)

    expect(getChildren()).toHaveLength(2)
    expect(getChildren().some((c) => c.name === 'Dinda')).toBe(true)
  })

  it('bisa membuka modal edit anak dan mengubah nama', () => {
    const host = renderScreen(<Profile />)
    const ubahBtn = [...host.querySelectorAll('button')].find((b) => b.textContent?.trim() === 'Ubah')
    expect(ubahBtn).not.toBeUndefined()
    clickOn(ubahBtn!)

    expect(host.textContent).toContain('Ubah Profil Anak')
    const nameInput = host.querySelector('#child-modal-name') as HTMLInputElement
    expect(nameInput.value).toBe('Raka')
    typeInto(nameInput, 'Raka Pratama')

    const form = host.querySelector('form')!
    submitForm(form)

    expect(getChildren()[0].name).toBe('Raka Pratama')
    expect(host.textContent).toContain('Raka Pratama')
    expect(host.textContent).toContain('Profil si kecil berhasil diperbarui.')
  })
})
