import { describe, it, expect, beforeEach } from 'vitest'
import { useState } from 'react'
import { ChildModal } from './ChildModal'
import { clickOn, renderScreen, submitForm, typeInto, changeDatePicker } from '../test/render'

beforeEach(() => {
  document.body.innerHTML = ''
})

const childOlah = {
  id: 'c1',
  name: 'Raka',
  bucket: '24-36' as const,
  birthDate: '2024-01-01',
  defaultDuration: '5',
  items: ['bola']
}

const Harness = ({ child = null }: { child?: typeof childOlah | null }) => {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" data-testid="buka" onClick={() => setOpen(true)}>
        buka
      </button>
      <ChildModal open={open} child={child} onClose={() => setOpen(false)} onSave={() => setOpen(false)} />
    </>
  )
}

const nama = (host: HTMLElement) => (host.querySelector('#child-modal-name') as HTMLInputElement).value
const item = (host: HTMLElement, v: string) => host.querySelector<HTMLButtonElement>(`[data-item="${v}"]`)!
const durasi = (host: HTMLElement, v: string) => host.querySelector<HTMLButtonElement>(`[data-duration="${v}"]`)!
const pilih = (host: HTMLElement, label: string) => {
  const el = [...host.querySelectorAll('button')].find((b) => b.textContent?.trim().startsWith(label))!
  clickOn(el)
  return el
}

describe('ChildModal', () => {
  it('form tambah kosong saat pertama dibuka', () => {
    const host = renderScreen(<Harness />)
    clickOn(host.querySelector('[data-testid="buka"]')!)
    expect(nama(host)).toBe('')
    expect(durasi(host, '10').className).toContain('is-selected')
  })

  it('form kosong kembali saat ditutup lalu dibuka lagi tanpa submit', () => {
    const host = renderScreen(<Harness />)
    clickOn(host.querySelector('[data-testid="buka"]')!)
    typeInto(host.querySelector('#child-modal-name') as HTMLInputElement, 'Dinda')
    changeDatePicker(host, 'child-modal-birthdate', '2025-06-15')
    durasi(host, '15')
    pilih(host, 'Bola')
    pilih(host, 'Kain')
    expect(nama(host)).toBe('Dinda')

    clickOn(host.querySelector('button[aria-label="Tutup"]')!)
    expect(host.querySelector('#child-modal-name')).toBeNull()

    clickOn(host.querySelector('[data-testid="buka"]')!)
    expect(nama(host)).toBe('')
    expect(durasi(host, '10').className).toContain('is-selected')
    expect(item(host, 'bola').className).not.toContain('is-selected')
    expect(item(host, 'kain').className).not.toContain('is-selected')
    expect(host.querySelector<HTMLSelectElement>('#child-modal-birthdate-day')?.value).toBe('')
  })

  it('form kosong kembali setelah simpan, bukan menyalin data ke anak berikutnya', () => {
    const host = renderScreen(<Harness />)
    clickOn(host.querySelector('[data-testid="buka"]')!)
    typeInto(host.querySelector('#child-modal-name') as HTMLInputElement, 'Dinda')
    changeDatePicker(host, 'child-modal-birthdate', '2025-06-15')
    durasi(host, '15')
    pilih(host, 'Bola')
    submitForm(host.querySelector('form')!)

    clickOn(host.querySelector('[data-testid="buka"]')!)
    expect(nama(host)).toBe('')
    expect(durasi(host, '10').className).toContain('is-selected')
    expect(item(host, 'bola').className).not.toContain('is-selected')
  })

  it('perubahan yang dibatalkan tidak bocor ke pembukaan berikutnya', () => {
    const host = renderScreen(<Harness />)
    clickOn(host.querySelector('[data-testid="buka"]')!)
    typeInto(host.querySelector('#child-modal-name') as HTMLInputElement, 'Percobaan')
    clickOn(host.querySelector('button[aria-label="Tutup"]')!)

    clickOn(host.querySelector('[data-testid="buka"]')!)
    expect(nama(host)).toBe('')
  })

  it('pesan galat hilang saat dibuka kembali', () => {
    const host = renderScreen(<Harness />)
    clickOn(host.querySelector('[data-testid="buka"]')!)
    submitForm(host.querySelector('form')!)
    expect(host.textContent).toContain('Tulis nama si kecil')

    clickOn(host.querySelector('button[aria-label="Tutup"]')!)
    clickOn(host.querySelector('[data-testid="buka"]')!)
    expect(host.textContent).not.toContain('Tulis nama si kecil')
  })

  it('mode ubah memuat data anak yang diberikan', () => {
    const host = renderScreen(<Harness child={childOlah} />)
    clickOn(host.querySelector('[data-testid="buka"]')!)
    expect(nama(host)).toBe('Raka')
    expect(durasi(host, '5').className).toContain('is-selected')
    expect(item(host, 'bola').className).toContain('is-selected')
  })

  it('ganti anak memuat data anak yang lain, bukan sisa form sebelumnya', () => {
    const host = renderScreen(<Harness child={childOlah} />)
    clickOn(host.querySelector('[data-testid="buka"]')!)
    typeInto(host.querySelector('#child-modal-name') as HTMLInputElement, 'Salah ketik')
    clickOn(host.querySelector('button[aria-label="Tutup"]')!)

    clickOn(host.querySelector('[data-testid="buka"]')!)
    expect(nama(host)).toBe('Raka')
  })
})
