import { describe, it, expect, beforeEach } from 'vitest'
import { AppShell } from './AppShell'
import { clickOn, renderScreen } from '../test/render'

const SOS = 'button[aria-label="Tombol Bantuan SOS Anak Tantrum"]'

beforeEach(() => {
  document.body.innerHTML = ''
})

describe('AppShell', () => {
  it('merender tombol SOS Rewel dan membuka modal saat diklik', () => {
    const host = renderScreen(
      <AppShell active="home">
        <div>Konten Utama</div>
      </AppShell>
    )

    const sosBtn = host.querySelector(SOS)
    expect(sosBtn).not.toBeNull()
    expect(sosBtn?.textContent).toContain('SOS Rewel')

    clickOn(sosBtn!)
    expect(host.textContent).toContain('Bantuan Cepat (SOS) Anak Rewel')
    expect(host.textContent).toContain('Langkah 1: Tenangkan Diri Dulu')
  })

  it('menyembunyikan tombol SOS saat hideNav true', () => {
    const host = renderScreen(
      <AppShell active="home" hideNav={true}>
        <div>Konten Detail</div>
      </AppShell>
    )
    expect(host.querySelector(SOS)).toBeNull()
  })

  it('menyembunyikan tombol SOS saat hideSos true', () => {
    const host = renderScreen(
      <AppShell active="home" hideSos={true}>
        <div>Konten Khusus</div>
      </AppShell>
    )
    expect(host.querySelector(SOS)).toBeNull()
  })

  it('tidak menaruh tombol SOS di halaman selain beranda', () => {
    for (const active of ['library', 'progress', 'profil'] as const) {
      document.body.innerHTML = ''
      const host = renderScreen(
        <AppShell active={active}>
          <div>Konten</div>
        </AppShell>
      )
      expect(host.querySelector(SOS), `halaman ${active} tidak boleh punya tombol SOS mengambang`).toBeNull()
    }
  })

  it('nav bawah tetap ada di semua halaman ber-nav', () => {
    for (const active of ['home', 'library', 'progress', 'profil'] as const) {
      document.body.innerHTML = ''
      const host = renderScreen(
        <AppShell active={active}>
          <div>Konten</div>
        </AppShell>
      )
      expect(host.querySelector('nav'), `halaman ${active} kehilangan nav`).not.toBeNull()
    }
  })

  it('nav bawah mendistribusikan tab via grid 4 kolom dengan atribut a11y', () => {
    const host = renderScreen(
      <AppShell active="library">
        <div>Konten</div>
      </AppShell>
    )
    const nav = host.querySelector('nav')
    expect(nav).not.toBeNull()
    expect(nav?.getAttribute('aria-label')).toBe('Navigasi Utama')
    expect(nav?.className).toContain('grid-cols-4')
    expect(nav?.className).toContain('border-2')
    expect(nav?.className).toContain('border-ink')

    const links = nav?.querySelectorAll('a')
    expect(links?.length).toBe(4)

    const activeLink = host.querySelector('a[aria-current="page"]')
    expect(activeLink).not.toBeNull()
    expect(activeLink?.getAttribute('href')).toBe('#/library')
    expect(activeLink?.className).toContain('bg-candy-yellow')
    expect(activeLink?.className).toContain('border-ink')

    const homeLink = host.querySelector('a[href="#/home"]')
    expect(homeLink?.getAttribute('aria-current')).toBeNull()
    expect(homeLink?.className).toContain('text-ink/75')
    expect(homeLink?.querySelector('span')?.className).toContain('text-xs')
  })
})
