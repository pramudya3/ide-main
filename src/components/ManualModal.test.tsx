import { describe, it, expect, beforeEach, vi } from 'vitest'
import { ManualModal } from './ManualModal'
import { getHistory, storeReady, resetStore, addChild } from '../store/store'
import { clickOn, renderScreen } from '../test/render'

beforeEach(async () => {
  document.body.innerHTML = ''
  sessionStorage.clear()
  await storeReady
  await resetStore()
  addChild({ name: 'Raka', bucket: '9-12' })
})

describe('ManualModal', () => {
  it('menyimpan aktivitas manual belajar beserta catatan', () => {
    const onClose = vi.fn()
    const host = renderScreen(<ManualModal open category="belajar" onClose={onClose} />)
    clickOn(host.querySelector('[data-template="belajar-membaca-buku"]')!)
    clickOn(host.querySelector('[data-obs="mengikuti"]')!)
    const note = host.querySelector('#manual-note') as HTMLTextAreaElement
    note.value = 'Buku: Aku Sayang Allah'
    note.dispatchEvent(new Event('input', { bubbles: true }))
    clickOn(host.querySelector('[data-save-manual]')!)
    const saved = getHistory().find((r) => r.activityId === 'manual:belajar-membaca-buku')
    expect(saved?.source).toBe('manual')
    expect(saved?.category).toBe('belajar')
    expect(saved?.title).toBe('Membaca buku')
    expect(saved?.note).toBe('Buku: Aku Sayang Allah')
    expect(saved?.mood).toBe('mengikuti')
    expect(onClose).toHaveBeenCalled()
  })

  it('wajib memilih respons si kecil', () => {
    const host = renderScreen(<ManualModal open category="belajar" onClose={() => {}} />)
    clickOn(host.querySelector('[data-template="belajar-membaca-buku"]')!)
    clickOn(host.querySelector('[data-save-manual]')!)
    expect(getHistory()).toHaveLength(0)
    expect(host.textContent).toContain('respons si kecil')
  })

  it('menampilkan panduan sesuai usia dan bisa disalin ke catatan', () => {
    const host = renderScreen(<ManualModal open category="belajar" onClose={() => {}} />)
    clickOn(host.querySelector('[data-template="belajar-membaca-buku"]')!)
    expect(host.querySelector('[data-testid="manual-guide"]')?.textContent).toContain('Pangku si kecil')
    clickOn(host.querySelector('[data-salin-catatan]')!)
    expect((host.querySelector('#manual-note') as HTMLTextAreaElement).value).toContain('Berhasil')
  })

  it('wajib memilih template atau menulis sendiri', () => {
    const host = renderScreen(<ManualModal open category="mandiri" onClose={() => {}} />)
    clickOn(host.querySelector('[data-save-manual]')!)
    expect(getHistory()).toHaveLength(0)
    expect(host.textContent).toContain('Pilih salah satu')
  })
})
