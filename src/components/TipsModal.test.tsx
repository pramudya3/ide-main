import { describe, it, expect, vi, beforeEach } from 'vitest'
import { TipsModal } from './TipsModal'
import { clickOn, renderScreen } from '../test/render'

beforeEach(() => {
  document.body.innerHTML = ''
})

describe('TipsModal', () => {
  it('tidak merender apapun saat open false', () => {
    const host = renderScreen(<TipsModal open={false} onClose={() => {}} />)
    expect(host.textContent).toBe('')
  })

  it('merender dialog modal dengan daftar tips saat open true', () => {
    const host = renderScreen(<TipsModal open={true} onClose={() => {}} />)
    expect(host.querySelector('[role="dialog"]')).not.toBeNull()
    expect(host.textContent).toContain('Tips untuk Bunda')
    expect(host.textContent).toContain('Cukup 1–3 Aktivitas Sehari')
  })

  it('memfilter kategori saat tab dipilih', () => {
    const host = renderScreen(<TipsModal open={true} onClose={() => {}} />)
    const tabEksplorasi = [...host.querySelectorAll('button')].find((b) => b.textContent?.includes('Eksplorasi'))
    expect(tabEksplorasi).toBeDefined()
    clickOn(tabEksplorasi!)
    expect(host.textContent).toContain('Kekuatan Pengulangan Permainan')
  })

  it('memanggil onClose saat tombol tutup atau tombol silang diklik', () => {
    const onClose = vi.fn()
    const host = renderScreen(<TipsModal open={true} onClose={onClose} />)
    const closeBtn = [...host.querySelectorAll('button')].find((b) => b.textContent?.trim() === 'Tutup')
    expect(closeBtn).toBeDefined()
    clickOn(closeBtn!)
    expect(onClose).toHaveBeenCalledTimes(1)

    const xBtn = host.querySelector('button[aria-label="Tutup tips"]')
    expect(xBtn).not.toBeNull()
    clickOn(xBtn!)
    expect(onClose).toHaveBeenCalledTimes(2)
  })
})
