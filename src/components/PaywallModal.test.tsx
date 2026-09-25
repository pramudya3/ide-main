import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { act } from 'react'
import { PaywallModal } from './PaywallModal'
import { resetStore, setProStatus, storeReady } from '../store/store'
import { clickOn, renderScreen, typeInto } from '../test/render'

vi.mock('../store/useAuth', () => ({
  useAuth: () => ({
    user: { id: 'user-1', email: 'bunda@example.com' },
    loginWithGoogle: async () => {},
    isConfigured: false
  })
}))

vi.mock('../lib/supabase', async (importOriginal) => {
  const mod = await importOriginal<typeof import('../lib/supabase')>()
  return { ...mod, ensureProProfile: vi.fn(async () => {}), recordPaymentSuccess: vi.fn(async () => {}) }
})

beforeEach(async () => {
  document.body.innerHTML = ''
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
})
