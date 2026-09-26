import { describe, it, expect, beforeEach, vi } from 'vitest'
import { act } from 'react'
import { SkillInfoModal } from './SkillInfoModal'
import { clickOn, renderScreen } from '../test/render'

beforeEach(() => {
  document.body.innerHTML = ''
})

describe('SkillInfoModal', () => {
  it('kunci dikenal menampilkan panduan lengkap', () => {
    const host = renderScreen(<SkillInfoModal skillKey="kognitif" onClose={() => {}} />)
    expect(host.textContent).toContain('Kognitif')
    expect(host.textContent).toContain('Kenapa penting?')
    expect(host.textContent).toContain('Manfaat bagi si kecil')
  })

  it('tiga kunci fokus punya penjelasan berbeda', () => {
    const a = renderScreen(<SkillInfoModal skillKey="fokus" onClose={() => {}} />)
    document.body.innerHTML = ''
    const b = renderScreen(<SkillInfoModal skillKey="daya-fokus" onClose={() => {}} />)
    document.body.innerHTML = ''
    const c = renderScreen(<SkillInfoModal skillKey="konsentrasi" onClose={() => {}} />)
    const texts = [a.textContent, b.textContent, c.textContent]
    expect(new Set(texts).size).toBe(3)
  })

  it('kunci tanpa panduan menampilkan fallback, bukan kosong', () => {
    const host = renderScreen(<SkillInfoModal skillKey="gravitasi" onClose={() => {}} />)
    expect(host.textContent).toContain('Kenapa penting?')
    expect(host.textContent).toContain('Contoh di rumah')
  })

  it('tombol tutup memanggil onClose', () => {
    const onClose = vi.fn()
    const host = renderScreen(<SkillInfoModal skillKey="fokus" onClose={onClose} />)
    const tutup = [...host.querySelectorAll('button')].find((b) => b.textContent === 'Mengerti')
    clickOn(tutup!)
    expect(onClose).toHaveBeenCalled()
  })

  it('skillKey null tidak merender apapun', () => {
    const host = renderScreen(<SkillInfoModal skillKey={null} onClose={() => {}} />)
    expect(host.textContent).toBe('')
  })

  it('tombol Escape memanggil onClose', () => {
    const onClose = vi.fn()
    renderScreen(<SkillInfoModal skillKey="fokus" onClose={onClose} />)
    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    })
    expect(onClose).toHaveBeenCalled()
  })

  it('tombol selain Escape tidak memanggil onClose', () => {
    const onClose = vi.fn()
    renderScreen(<SkillInfoModal skillKey="fokus" onClose={onClose} />)
    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }))
    })
    expect(onClose).not.toHaveBeenCalled()
  })
})
