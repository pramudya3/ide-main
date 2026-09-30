import { act } from 'react'
import { describe, it, expect, vi } from 'vitest'
import { ChildRail } from './ChildRail'
import { clickOn, renderScreen } from '../test/render'
import type { Child } from '../lib/types'

const NOW = '2026-09-30'

const dinda: Child = { id: 'c1', name: 'Dinda', bucket: '18-24' }
const rafa: Child = { id: 'c2', name: 'Rafa', bucket: '36-48' }
const aisyah: Child = { id: 'c3', name: 'Aisyah', bucket: '48-60' }

const renderRail = (profiles: Child[], onToggle = () => {}, onAdd = () => {}, activeIds?: string[]) =>
  renderScreen(
    <ChildRail
      profiles={profiles}
      activeIds={activeIds ?? [profiles[0]?.id ?? '']}
      isoNow={NOW}
      onToggle={onToggle}
      onAdd={onAdd}
    />
  )

const sizeRail = (host: HTMLElement, scrollWidth: number, clientWidth: number, scrollLeft = 0) => {
  const rail = host.querySelector('[data-rail]') as HTMLElement
  Object.defineProperty(rail, 'scrollWidth', { value: scrollWidth, configurable: true })
  Object.defineProperty(rail, 'clientWidth', { value: clientWidth, configurable: true })
  Object.defineProperty(rail, 'scrollLeft', { value: scrollLeft, configurable: true, writable: true })
  act(() => {
    rail.dispatchEvent(new Event('scroll'))
  })
  return rail
}

describe('ChildRail', () => {
  it('satu anak tampil sebagai kartu status, bukan pilihan', () => {
    const host = renderRail([dinda])
    const section = host.querySelector('[data-testid="siapa-yang-main"]')!
    expect(section.textContent).toContain('Siapa yang main?')
    expect(section.textContent).toContain('Dinda')
    expect(section.textContent).toContain('18–24 bulan')

    const card = section.querySelector('[data-child]')!
    expect(card.tagName).toBe('DIV')
    expect(card.className).toContain('is-selected')
    expect(card.textContent).toContain('Sedang bermain bersama')
    expect(section.querySelector('button[data-child]')).toBeNull()
  })

  it('dua anak jadi tombol pilihan yang bisa ditukar', () => {
    const onToggle = vi.fn()
    const host = renderRail([dinda, rafa], onToggle)
    const buttons = [...host.querySelectorAll('button[data-child]')]
    expect(buttons).toHaveLength(2)
    expect(buttons[0].getAttribute('aria-pressed')).toBe('true')
    expect(buttons[1].getAttribute('aria-pressed')).toBe('false')
    expect(buttons[1].textContent).toContain('Rafa')
    expect(buttons[1].textContent).toContain('3–4 tahun')
    clickOn(buttons[1])
    expect(onToggle).toHaveBeenCalledWith('c2')
  })

  it('anak aktif ditandai dengan aria-pressed, bukan hanya warna', () => {
    const host = renderRail([dinda, rafa, aisyah], () => {}, () => {}, ['c1', 'c3'])
    const pressed = [...host.querySelectorAll('button[data-child]')].map((b) => b.getAttribute('aria-pressed'))
    expect(pressed).toEqual(['true', 'false', 'true'])
  })

  it('panah geser disembunyikan saat baris masih muat', () => {
    const host = renderRail([dinda, rafa])
    sizeRail(host, 380, 400, 0)
    expect(host.querySelector('[data-rail-prev]')).toBeNull()
    expect(host.querySelector('[data-rail-next]')).toBeNull()
  })

  it('panah geser muncul saat baris meluap dan mati di ujungnya', () => {
    const host = renderRail([dinda, rafa, aisyah])
    const rail = sizeRail(host, 900, 400, 0)
    const prev = host.querySelector('[data-rail-prev]') as HTMLButtonElement
    const next = host.querySelector('[data-rail-next]') as HTMLButtonElement
    expect(prev).not.toBeNull()
    expect(next).not.toBeNull()
    expect(prev.disabled).toBe(true)
    expect(next.disabled).toBe(false)

    sizeRail(host, 900, 400, 500)
    expect((host.querySelector('[data-rail-prev]') as HTMLButtonElement).disabled).toBe(false)
    expect((host.querySelector('[data-rail-next]') as HTMLButtonElement).disabled).toBe(true)

    expect(() => clickOn(host.querySelector('[data-rail-prev]')!)).not.toThrow()
    expect(rail).not.toBeNull()
  })

  it('kartu tambah anak selalu ada di ujung baris', () => {
    const onAdd = vi.fn()
    const host = renderRail([dinda], () => {}, onAdd)
    const rail = host.querySelector('[data-rail]')!
    const add = host.querySelector('[data-tambah-anak]')!
    expect(rail.lastElementChild).toBe(add)
    expect(add.textContent).toContain('Tambah')
    clickOn(add)
    expect(onAdd).toHaveBeenCalled()
  })

  it('usia mengikuti tanggal lahir, bukan bucket lama', () => {
    const host = renderRail([{ id: 'c9', name: 'Naya', bucket: '6-9', birthDate: '2024-01-15' }])
    expect(host.textContent).toContain('Naya')
    expect(host.textContent).toContain('2–3 tahun')
  })
})
