import { describe, it, expect, beforeEach, vi } from 'vitest'
import { getIsPro, resetStore, storeReady } from '../store/store'
import { syncProFromCloud } from './proSync'

beforeEach(async () => {
  await storeReady
  await resetStore()
})

describe('syncProFromCloud', () => {
  it('tidak melakukan apa-apa tanpa user', async () => {
    const fetchStatus = vi.fn()
    expect(await syncProFromCloud(null, false, fetchStatus)).toBe(false)
    expect(fetchStatus).not.toHaveBeenCalled()
    expect(getIsPro()).toBe(false)
  })

  it('tidak menimpa saat lokal sudah PRO', async () => {
    const fetchStatus = vi.fn()
    expect(await syncProFromCloud('user-1', true, fetchStatus)).toBe(false)
    expect(fetchStatus).not.toHaveBeenCalled()
  })

  it('tetap gratis saat cloud menyebut bukan PRO', async () => {
    const fetchStatus = vi.fn(async () => false)
    expect(await syncProFromCloud('user-1', false, fetchStatus)).toBe(false)
    expect(getIsPro()).toBe(false)
  })

  it('mengaktifkan PRO lokal saat cloud menyebut PRO', async () => {
    const fetchStatus = vi.fn(async () => true)
    expect(await syncProFromCloud('user-1', false, fetchStatus)).toBe(true)
    expect(getIsPro()).toBe(true)
  })

  it('gagal baca cloud tidak merusak status lokal', async () => {
    const fetchStatus = vi.fn(async () => {
      throw new Error('jaringan putus')
    })
    expect(await syncProFromCloud('user-1', false, fetchStatus)).toBe(false)
    expect(getIsPro()).toBe(false)
  })
})
