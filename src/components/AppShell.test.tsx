import { describe, it, expect, beforeEach } from 'vitest'
import { AppShell } from './AppShell'
import { clickOn, renderScreen } from '../test/render'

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

    const sosBtn = host.querySelector('button[aria-label="Tombol Bantuan SOS Anak Tantrum"]')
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
    const sosBtn = host.querySelector('button[aria-label="Tombol Bantuan SOS Anak Tantrum"]')
    expect(sosBtn).toBeNull()
  })

  it('menyembunyikan tombol SOS saat hideSos true', () => {
    const host = renderScreen(
      <AppShell active="home" hideSos={true}>
        <div>Konten Khusus</div>
      </AppShell>
    )
    const sosBtn = host.querySelector('button[aria-label="Tombol Bantuan SOS Anak Tantrum"]')
    expect(sosBtn).toBeNull()
  })
})
