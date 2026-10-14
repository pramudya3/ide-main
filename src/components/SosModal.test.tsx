import { describe, it, expect, beforeEach, vi } from 'vitest'
import { act } from 'react'
import { SosModal } from './SosModal'
import { clickOn, renderScreen } from '../test/render'
import { addChild, resetStore, storeReady } from '../store/store'
import { _resetModalStackForTest } from './useEscapeKey'

beforeEach(async () => {
  _resetModalStackForTest()
  document.body.innerHTML = ''
  await storeReady
  await resetStore()
})

describe('SosModal', () => {
  it('tidak merender saat open false', () => {
    const host = renderScreen(<SosModal open={false} onClose={() => {}} />)
    expect(host.textContent).toBe('')
  })

  it('menampilkan langkah 1 napas dan toggle usia saat open true', () => {
    const host = renderScreen(<SosModal open={true} onClose={() => {}} />)
    expect(host.textContent).toContain('Bantuan Cepat (SOS) Anak Rewel')
    expect(host.textContent).toContain('Di Bawah 2 Tahun')
    expect(host.textContent).toContain('Usia 2–5 Tahun')
    expect(host.textContent).toContain('Tarik napas panjang, Bunda...')
    expect(host.textContent).toContain('Lanjut: Bantu Si Kecil →')
  })

  it('alur untuk anak di bawah 2 tahun fokus pada sensori fisik dan dekapan dada', () => {
    const host = renderScreen(<SosModal open={true} onClose={() => {}} />)
    const under2Tab = [...host.querySelectorAll('button')].find((b) => b.textContent?.includes('Di Bawah 2 Tahun'))
    expect(under2Tab).toBeDefined()
    clickOn(under2Tab!)

    clickOn([...host.querySelectorAll('button')].find((b) => b.textContent?.includes('Lanjut: Bantu Si Kecil'))!)
    expect(host.textContent).toContain('Lelah Berat / Mengantuk Berlebih')
    expect(host.textContent).toContain('Ingin Sesuatu (Belum Lancar Bicara)')

    const lelahBtn = [...host.querySelectorAll('button')].find((b) => b.textContent?.includes('Lelah Berat'))
    expect(lelahBtn).toBeDefined()
    clickOn(lelahBtn!)

    expect(host.textContent).toContain('Dekapan Fisik')
    expect(host.textContent).toContain('Desis Nada Rendah')
    expect(host.textContent).toContain('Shhh... shhh...')
  })

  it('alur untuk anak 2-5 tahun menampilkan pilihan emosi dan kalimat penyejuk', () => {
    const host = renderScreen(<SosModal open={true} onClose={() => {}} />)
    const above2Tab = [...host.querySelectorAll('button')].find((b) => b.textContent?.includes('Usia 2–5 Tahun'))
    expect(above2Tab).toBeDefined()
    clickOn(above2Tab!)

    clickOn([...host.querySelectorAll('button')].find((b) => b.textContent?.includes('Lanjut: Bantu Si Kecil'))!)
    expect(host.textContent).toContain('Keinginan Ditolak / Sedang Marah')

    const marahBtn = [...host.querySelectorAll('button')].find((b) => b.textContent?.includes('Keinginan Ditolak'))
    expect(marahBtn).toBeDefined()
    clickOn(marahBtn!)

    expect(host.textContent).toContain('1. Posisi & Bahasa Tubuh')
    expect(host.textContent).toContain('2. Nada Suara & Kata')
    expect(host.textContent).toContain('meniup lilin imajiner')
  })

  it('otomatis memilih mode 2-5 tahun jika anak aktif berusia di atas 2 tahun', async () => {
    addChild({ name: 'Haikal', bucket: '36-48' })
    const host = renderScreen(<SosModal open={true} onClose={() => {}} />)
    clickOn([...host.querySelectorAll('button')].find((b) => b.textContent?.includes('Lanjut: Bantu Si Kecil'))!)
    expect(host.textContent).toContain('Keinginan Ditolak / Sedang Marah')
  })

  it('tombol silang atas memanggil onClose', () => {
    const onClose = vi.fn()
    const host = renderScreen(<SosModal open={true} onClose={onClose} />)
    const closeBtn = host.querySelector('button[aria-label="Tutup panduan"]')
    expect(closeBtn).not.toBeNull()
    clickOn(closeBtn!)
    expect(onClose).toHaveBeenCalled()
  })

  it('menutup modal saat menerima event popstate (gestur back / swipe back)', () => {
    const onClose = vi.fn()
    renderScreen(<SosModal open={true} onClose={onClose} />)

    act(() => {
      window.dispatchEvent(new PopStateEvent('popstate'))
    })

    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('menutup modal via popstate meskipun pengguna sudah melangkah ke alur aksi penenang', () => {
    const onClose = vi.fn()
    const host = renderScreen(<SosModal open={true} onClose={onClose} />)

    clickOn([...host.querySelectorAll('button')].find((b) => b.textContent?.includes('Lanjut: Bantu Si Kecil'))!)
    expect(host.textContent).toContain('Langkah 2: Pilih Situasi')

    const situationBtn = host.querySelector('button p.font-black')
    expect(situationBtn).not.toBeNull()
    clickOn(situationBtn!)
    expect(host.textContent).toContain('Langkah 3: Aksi Penenang')

    act(() => {
      window.dispatchEvent(new PopStateEvent('popstate'))
    })

    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('menutup modal saat tombol Escape ditekan', () => {
    const onClose = vi.fn()
    renderScreen(<SosModal open={true} onClose={onClose} />)

    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    })

    expect(onClose).toHaveBeenCalledTimes(1)
  })
})
