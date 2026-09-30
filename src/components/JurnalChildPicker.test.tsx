import { describe, it, expect, beforeEach } from 'vitest'
import { JurnalChildPicker } from './JurnalChildPicker'
import { clickOn, renderScreen } from '../test/render'
import type { Child } from '../lib/types'

const kid = (id: string, name: string, bucket: Child['bucket'] = '12-18'): Child => ({ id, name, bucket })

const NOOP = (): void => {}

beforeEach(() => {
  document.body.innerHTML = ''
  sessionStorage.clear()
})

const radios = (host: HTMLElement): HTMLElement[] => [...host.querySelectorAll<HTMLElement>('[role="radio"][data-child]')]
const checkedName = (host: HTMLElement): string | null =>
  host.querySelector<HTMLElement>('[role="radio"][data-child][aria-checked="true"]')?.textContent ?? null

describe('JurnalChildPicker', () => {
  it('satu anak: satu baris penuh, tanpa radiogroup karena tidak ada yang harus dipilih', () => {
    const host = renderScreen(
      <JurnalChildPicker profiles={[kid('a', 'Dinda', '18-24')]} selectedId="a" isoNow="2026-09-30" onSelect={NOOP} onManage={NOOP} />
    )
    const baris = host.querySelector('[data-jurnal-anak]')!
    expect(baris.getAttribute('aria-haspopup')).toBe('dialog')
    expect(baris.className).toContain('w-full')
    expect(baris.textContent).toContain('Dinda')
    expect(baris.textContent).toContain('18–24 bulan')
    expect(host.querySelector('[role="radiogroup"]')).toBeNull()
    expect(radios(host)).toHaveLength(0)
    expect(baris.querySelector('svg')).not.toBeNull()
  })

  it('satu anak: mengetuk baris membuka sheet Pilih Anak dan Kelola Profil Anak', () => {
    let Kelola = 0
    const host = renderScreen(
      <JurnalChildPicker profiles={[kid('a', 'Dinda', '18-24')]} selectedId="a" isoNow="2026-09-30" onSelect={NOOP} onManage={() => { Kelola += 1 }} />
    )
    expect(host.querySelector('[role="dialog"]')).toBeNull()

    clickOn(host.querySelector('[data-jurnal-anak]')!)
    const sheet = host.querySelector('[role="dialog"]')!
    expect(sheet.textContent).toContain('Pilih Anak')
    expect(sheet.getAttribute('aria-modal')).toBe('true')
    expect(host.querySelector('[data-sheet-child]')?.getAttribute('aria-checked')).toBe('true')

    clickOn(host.querySelector('[data-kelola-anak]')!)
    expect(Kelola).toBe(1)
  })

  it('dua anak: dua kartu berbagi lebar, tanpa rail, tanpa tombol Lainnya', () => {
    const host = renderScreen(
      <JurnalChildPicker
        profiles={[kid('a', 'Dinda', '18-24'), kid('b', 'Rafa', '36-48')]}
        selectedId="a"
        isoNow="2026-09-30"
        onSelect={NOOP}
        onManage={NOOP}
      />
    )
    const group = host.querySelector('[role="radiogroup"]')!
    expect(group.className).toContain('grid-cols-2')
    expect(group.className).not.toContain('card-rail')
    expect(host.textContent).not.toContain('Lainnya')
    expect(radios(host).map((r) => Math.round(r.getBoundingClientRect().width))).toEqual([radios(host)[0].getBoundingClientRect().width, radios(host)[0].getBoundingClientRect().width])
  })

  it('memilih kartu memberi tahu induk dan memindahkan centang', () => {
    const pilih: string[] = []
    const host = renderScreen(
      <JurnalChildPicker
        profiles={[kid('a', 'Dinda', '18-24'), kid('b', 'Rafa', '36-48')]}
        selectedId="a"
        isoNow="2026-09-30"
        onSelect={(id) => pilih.push(id)}
        onManage={NOOP}
      />
    )
    clickOn(host.querySelector('[data-child="b"]')!)
    expect(pilih).toEqual(['b'])
    expect(checkedName(host)).toContain('Dinda')
  })

  it('kartu aktif memakai mint is-active, bukan kuning', () => {
    const host = renderScreen(
      <JurnalChildPicker
        profiles={[kid('a', 'Dinda', '18-24'), kid('b', 'Rafa', '36-48')]}
        selectedId="a"
        isoNow="2026-09-30"
        onSelect={NOOP}
        onManage={NOOP}
      />
    )
    const aktif = host.querySelector('[data-child="a"]')!
    const nonaktif = host.querySelector('[data-child="b"]')!
    expect(aktif.className).toContain('is-active')
    expect(nonaktif.className).not.toContain('is-active')
    expect(host.innerHTML).not.toContain('bg-candy-yellow')
  })

  it('tiga anak: rail horizontal, kartu lebar tetap, bisa digeser', () => {
    const host = renderScreen(
      <JurnalChildPicker
        profiles={[kid('a', 'Dinda', '18-24'), kid('b', 'Rafa', '36-48'), kid('c', 'Naya', '24-36')]}
        selectedId="a"
        isoNow="2026-09-30"
        onSelect={NOOP}
        onManage={NOOP}
      />
    )
    expect(host.querySelector('[role="radiogroup"]')?.className).toContain('card-rail')
    for (const radio of radios(host)) {
      expect(radio.className).toContain('child-card-others')
      expect(radio.className).toContain('shrink-0')
    }
  })

  it('lima anak: rail plus ubin Lainnya yang membuka sheet', () => {
    const profiles = [
      kid('a', 'Dinda', '18-24'),
      kid('b', 'Rafa', '36-48'),
      kid('c', 'Naya', '24-36'),
      kid('d', 'Fadli', '48-60'),
      kid('e', 'Bimo', '9-12')
    ]
    const host = renderScreen(
      <JurnalChildPicker profiles={profiles} selectedId="a" isoNow="2026-09-30" onSelect={NOOP} onManage={NOOP} />
    )
    expect(radios(host)).toHaveLength(5)
    const lain = [...host.querySelectorAll<HTMLElement>('.child-more-card')]
    expect(lain).toHaveLength(1)
    expect(lain[0].textContent).toContain('Lainnya')

    clickOn(lain[0])
    expect(host.querySelector('[role="dialog"]')?.textContent).toContain('Pilih Anak')
  })

  it('panah keyboard memindahkan centang dalam radiogroup', () => {
    const pilih: string[] = []
    const host = renderScreen(
      <JurnalChildPicker
        profiles={[kid('a', 'Dinda', '18-24'), kid('b', 'Rafa', '36-48'), kid('c', 'Naya', '24-36')]}
        selectedId="a"
        isoNow="2026-09-30"
        onSelect={(id) => pilih.push(id)}
        onManage={NOOP}
      />
    )
    const first = host.querySelector<HTMLElement>('[data-child="a"]')!
    first.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }))
    expect(pilih).toEqual(['b'])
    first.dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }))
    expect(pilih).toEqual(['b', 'c'])
  })

  it('tidak pernah memakai emoji atau gambar sebagai identitas anak', () => {
    const host = renderScreen(
      <JurnalChildPicker
        profiles={[kid('a', 'Dinda', '18-24'), kid('b', 'Rafa', '36-48')]}
        selectedId="a"
        isoNow="2026-09-30"
        onSelect={NOOP}
        onManage={NOOP}
      />
    )
    expect(host.querySelector('img')).toBeNull()
    expect(host.textContent).not.toMatch(/[\u{1F300}-\u{1FAFF}]/u)
  })
})
