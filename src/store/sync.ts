import { ensureProProfile, markChildDeletedToCloud, pullCloudData, upsertChildToCloud, upsertPlayHistoryToCloud } from '../lib/supabase'
import type { SyncOperation } from '../lib/types'
import {
  acknowledgeSyncOperation,
  flushStore,
  getChildren,
  getIsPro,
  getOutbox,
  getOutboxCount,
  getTombstones,
  getWorkspaceId,
  replaceLocalFromCloud,
  storeReady
} from './store'

let activeUserId: string | null = null
let running: Promise<boolean> | null = null
let retryTimer: ReturnType<typeof setTimeout> | undefined
let retryDelay = 1000
let listenersInstalled = false

const isOffline = (): boolean => typeof navigator !== 'undefined' && navigator.onLine === false

const installListeners = (): void => {
  if (listenersInstalled || typeof window === 'undefined') return
  listenersInstalled = true
  window.addEventListener('online', () => { void requestSync() })
  window.addEventListener('focus', () => { void requestSync() })
  window.addEventListener('hima:sync-request', () => { void requestSync() })
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') void requestSync()
  })
}

const scheduleRetry = (): void => {
  if (!activeUserId || isOffline() || retryTimer) return
  retryTimer = setTimeout(() => {
    retryTimer = undefined
    void requestSync()
  }, retryDelay)
  retryDelay = Math.min(retryDelay * 2, 60000)
}

const timestamp = (value: string | undefined): number => {
  if (!value) return 0
  const parsed = Date.parse(value)
  return Number.isNaN(parsed) ? 0 : parsed
}

const applyOperation = async (operation: SyncOperation, userId: string): Promise<void> => {
  if (operation.type === 'upsert-child') {
    const tombstone = getTombstones().find((entry) => entry.id === operation.child.id)
    if (tombstone && timestamp(operation.updatedAt) <= timestamp(tombstone.deletedAt)) return
    const current = getChildren().find((child) => child.id === operation.child.id)
    if (current && timestamp(operation.updatedAt) < timestamp(current.updatedAt)) return
  }
  if (operation.type === 'upsert-child') {
    await upsertChildToCloud(userId, operation.child)
  } else if (operation.type === 'delete-child') {
    await markChildDeletedToCloud(userId, operation.childId, operation.deletedAt)
  } else if (operation.type === 'append-history') {
    await upsertPlayHistoryToCloud(userId, operation.record)
  } else {
    await ensureProProfile(userId)
  }
}

const runSync = async (): Promise<boolean> => {
  if (!activeUserId || isOffline()) return false
  if (running) return running
  const userId = activeUserId
  running = (async () => {
    try {
      await storeReady
      if (activeUserId !== userId || getWorkspaceId() !== userId) return false
      const cloudData = await pullCloudData(userId)
      if (!cloudData) throw new Error('Data cloud belum dapat diambil.')
      if (activeUserId !== userId) return false
      replaceLocalFromCloud(cloudData)
      for (const operation of getOutbox()) {
        if (activeUserId !== userId || getWorkspaceId() !== userId) return false
        await applyOperation(operation, userId)
        acknowledgeSyncOperation(operation.id)
      }
      if (getIsPro()) await ensureProProfile(userId)
      await flushStore()
      retryDelay = 1000
      if (getOutboxCount() > 0) scheduleRetry()
      return true
    } catch {
      scheduleRetry()
      return false
    } finally {
      running = null
    }
  })()
  return running
}

export const setSyncUser = (userId: string | null): void => {
  activeUserId = userId
  if (retryTimer) {
    clearTimeout(retryTimer)
    retryTimer = undefined
  }
  retryDelay = 1000
  installListeners()
  if (userId) void requestSync()
}

export const requestSync = async (): Promise<boolean> => {
  installListeners()
  if (!activeUserId || isOffline()) return false
  return runSync()
}

export const syncNow = async (userId?: string): Promise<boolean> => {
  if (userId) activeUserId = userId
  installListeners()
  if (!activeUserId || isOffline()) return false
  const result = await runSync()
  return result && getOutboxCount() === 0
}
