import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const mocks = vi.hoisted(() => ({
  pull: vi.fn(),
  upsertChild: vi.fn(),
  deleteChild: vi.fn(),
  upsertHistory: vi.fn(),
  ensurePro: vi.fn()
}))

vi.mock('../lib/supabase', () => ({
  pullCloudData: mocks.pull,
  upsertChildToCloud: mocks.upsertChild,
  markChildDeletedToCloud: mocks.deleteChild,
  upsertPlayHistoryToCloud: mocks.upsertHistory,
  ensureProProfile: mocks.ensurePro
}))

import { addChild, addPlayRecord, getOutboxCount, LOCAL_WORKSPACE, resetStore, setWorkspace } from './store'
import { requestSync, setSyncUser, syncNow } from './sync'

const cloudEmpty = { children: [], history: [], tombstones: [], isPro: false }

beforeEach(async () => {
  setSyncUser(null)
  Object.defineProperty(navigator, 'onLine', { configurable: true, value: true })
  await resetStore()
  await setWorkspace(LOCAL_WORKSPACE)
  mocks.pull.mockReset().mockResolvedValue(cloudEmpty)
  mocks.upsertChild.mockReset().mockResolvedValue(undefined)
  mocks.deleteChild.mockReset().mockResolvedValue(undefined)
  mocks.upsertHistory.mockReset().mockResolvedValue(undefined)
  mocks.ensurePro.mockReset().mockResolvedValue(undefined)
})

afterEach(() => {
  setSyncUser(null)
})

describe('sync coordinator', () => {
  it('menarik cloud lalu mengirim outbox sampai acknowledgement', async () => {
    await setWorkspace('user-a')
    addChild({ name: 'Raka', bucket: '12-18' })
    addPlayRecord('main-tepuk')

    const result = await syncNow('user-a')

    expect(result).toBe(true)
    expect(mocks.pull).toHaveBeenCalledWith('user-a')
    expect(mocks.upsertChild).toHaveBeenCalledOnce()
    expect(mocks.upsertHistory).toHaveBeenCalledOnce()
    expect(getOutboxCount()).toBe(0)
  })

  it('menahan operasi ketika server gagal lalu mengirim ulang', async () => {
    await setWorkspace('user-a')
    addChild({ name: 'Raka', bucket: '12-18' })
    mocks.upsertChild.mockRejectedValueOnce(new Error('offline'))

    expect(await syncNow('user-a')).toBe(false)
    expect(getOutboxCount()).toBe(1)

    expect(await syncNow('user-a')).toBe(true)
    expect(getOutboxCount()).toBe(0)
  })

  it('tidak mengubah data lokal ketika pull cloud gagal', async () => {
    await setWorkspace('user-a')
    addChild({ name: 'Raka', bucket: '12-18' })
    mocks.pull.mockResolvedValue(null)

    expect(await requestSync()).toBe(false)
    expect(getOutboxCount()).toBe(1)
  })
})
