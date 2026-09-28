import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { act } from 'react'
import { PaywallModal } from './PaywallModal'
import { resetStore, setProStatus, storeReady } from '../store/store'
import { clickOn, renderScreen, typeInto } from '../test/render'

const mockAuth = vi.hoisted(() => ({
  user: { id: 'user-1', email: 'bunda@example.com' } as { id: string; email: string } | null,
  isConfigured: false,
  loginWithGoogle: async () => {}
}))

vi.mock('../store/useAuth', () => ({
  useAuth: () => ({
    user: mockAuth.user,
    loginWithGoogle: mockAuth.loginWithGoogle,
    isConfigured: mockAuth.isConfigured
  })
}))

vi.mock('../lib/supabase', async (importOriginal) => {
  const mod = await importOriginal<typeof import('../lib/supabase')>()
  return { ...mod, ensureProProfile: vi.fn(async () => {}), recordPaymentSuccess: vi.fn(async () => {}) }
})

beforeEach(async () => {
  document.body.innerHTML = ''
  mockAuth.user = { id: 'user-1', email: 'bunda@example.com' }
  mockAuth.isConfigured = false
  await storeReady
  await resetStore()
})

afterEach(() => {
  vi.unstubAllEnvs()
})

describe('PaywallModal', () => {
  it('menampilkan penawaran bila belum Pro', () => {
    const host = renderScreen(<PaywallModal open={true} onClose={() => {}} />)
    expect(host.textContent).toContain('Buka Seluruh Ide Bermain')
  })

  it('tidak menampilkan penawaran bila sudah Pro', () => {
    setProStatus(true)
    const onClose = vi.fn()
    const host = renderScreen(<PaywallModal open={true} onClose={onClose} />)
    expect(host.textContent).not.toContain('Buka Seluruh Ide Bermain')
    expect(onClose).toHaveBeenCalled()
  })

  it('tukar voucher saat login menampilkan layar sukses tanpa menutup modal', async () => {
    vi.stubEnv('VITE_VOUCHER_CODES', 'HIMA-TEST-123')
    const onClose = vi.fn()
    const host = renderScreen(<PaywallModal open={true} onClose={onClose} />)
    typeInto(host.querySelector('#kode-voucher') as HTMLInputElement, 'hima-test-123')
    const tukar = [...host.querySelectorAll('button')].find((b) => b.textContent === 'Tukar')
    expect(tukar).not.toBeUndefined()
    clickOn(tukar!)
    await act(async () => {})
    expect(host.textContent).toContain('Alhamdulillah, Versi Pro Aktif!')
    expect(onClose).not.toHaveBeenCalled()
  })

  it('menyembunyikan kolom voucher bila belum masuk saat supabase aktif', () => {
    mockAuth.user = null
    mockAuth.isConfigured = true
    const host = renderScreen(<PaywallModal open={true} onClose={() => {}} />)
    expect(host.querySelector('#kode-voucher')).toBeNull()
    expect([...host.querySelectorAll('button')].some((b) => b.textContent === 'Tukar')).toBe(false)
    expect(host.textContent).toContain('Masuk dengan Google untuk menukar kode voucher')
  })

  it('menampilkan kolom voucher bila sudah masuk saat supabase aktif', () => {
    mockAuth.user = { id: 'user-1', email: 'bunda@example.com' }
    mockAuth.isConfigured = true
    const host = renderScreen(<PaywallModal open={true} onClose={() => {}} />)
    expect(host.querySelector('#kode-voucher')).not.toBeNull()
    expect([...host.querySelectorAll('button')].some((b) => b.textContent === 'Tukar')).toBe(true)
  })

  it('tetap menampilkan kolom voucher bila supabase tidak dikonfigurasi', () => {
    mockAuth.user = null
    mockAuth.isConfigured = false
    const host = renderScreen(<PaywallModal open={true} onClose={() => {}} />)
    expect(host.querySelector('#kode-voucher')).not.toBeNull()
  })
})
