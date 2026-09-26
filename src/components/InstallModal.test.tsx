import { describe, it, expect, vi, afterEach } from 'vitest'
import { InstallModal, detectBrowser, isIosDevice, isStandalone } from './InstallModal'
import { clickOn, renderScreen } from '../test/render'

const UA_CHROME = 'Mozilla/5.0 (Linux; Android 12; 220733SFG) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36'
const UA_WA = 'Mozilla/5.0 (Linux; Android 12; 220733SFG) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/120.0.0.0 Mobile Safari/537.36 WhatsApp/2.24.1.70'
const UA_SAMSUNG = 'Mozilla/5.0 (Linux; Android 14; SM-A546B) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/23.0 Chrome/115.0.0.0 Mobile Safari/537.36'
const UA_OLDCHROME = 'Mozilla/5.0 (Linux; Android 8.1.0; Redmi Go) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/70.0.3538.110 Mobile Safari/537.36'

const realUA = window.navigator.userAgent

const mockUA = (ua: string) => {
  Object.defineProperty(window.navigator, 'userAgent', { value: ua, configurable: true })
}

afterEach(() => {
  Object.defineProperty(window.navigator, 'userAgent', { value: realUA, configurable: true })
  document.body.innerHTML = ''
})

describe('InstallModal', () => {
  it('tidak merender apapun jika open bernilai false', () => {
    const host = renderScreen(<InstallModal open={false} onClose={() => {}} />)
    expect(host.textContent).toBe('')
  })

  it('merender panduan pasang aplikasi saat open bernilai true', () => {
    const onClose = vi.fn()
    const host = renderScreen(<InstallModal open={true} onClose={onClose} />)
    expect(host.textContent).toContain('Pasang di Layar Utama HP')
    expect(host.textContent).toContain('Buka cepat tanpa buka browser')

    const closeBtn = host.querySelector('button')
    expect(closeBtn).not.toBeNull()
    clickOn(closeBtn!)
    expect(onClose).toHaveBeenCalled()
  })

  it('fungsi utilitas isStandalone dan isIosDevice mengembalikan boolean', () => {
    expect(typeof isStandalone()).toBe('boolean')
    expect(typeof isIosDevice()).toBe('boolean')
  })

  it('detectBrowser mengenali tiap jenis peramban', () => {
    expect(detectBrowser(UA_WA)).toBe('inapp')
    expect(detectBrowser(UA_SAMSUNG)).toBe('samsung')
    expect(detectBrowser(UA_OLDCHROME)).toBe('oldchrome')
    expect(detectBrowser(UA_CHROME)).toBe('chrome')
    expect(detectBrowser('Mozilla/5.0 (Windows NT 10.0; Win64; x64) Firefox/120.0')).toBe('other')
  })

  it('browser dalam aplikasi menampilkan tombol salin tautan', async () => {
    mockUA(UA_WA)
    Object.defineProperty(window.navigator, 'clipboard', { value: { writeText: vi.fn().mockResolvedValue(undefined) }, configurable: true })
    const host = renderScreen(<InstallModal open={true} onClose={() => {}} />)
    expect(host.textContent).toContain('browser dalam aplikasi')
    const salin = [...host.querySelectorAll('button')].find((b) => b.textContent === 'Salin tautan')
    expect(salin).not.toBeUndefined()
    clickOn(salin!)
    await vi.waitFor(() => expect(host.textContent).toContain('Tautan disalin'))
  })

  it('samsung menampilkan langkah khas samsung', () => {
    mockUA(UA_SAMSUNG)
    const host = renderScreen(<InstallModal open={true} onClose={() => {}} />)
    expect(host.textContent).toContain('Langkah di Samsung Internet:')
    expect(host.textContent).toContain('Tambahkan halaman ke')
  })

  it('chrome lama menampilkan perintah update', () => {
    mockUA(UA_OLDCHROME)
    const host = renderScreen(<InstallModal open={true} onClose={() => {}} />)
    expect(host.textContent).toContain('Perbarui Chrome dulu:')
    expect(host.textContent).toContain('Update')
  })
})
