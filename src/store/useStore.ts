import { useSyncExternalStore } from 'react'
import { getChild, getHistory, getLastPlayedId, getTodayPrefs, getVersion, storeReady, subscribe } from './store'
import type { Child, PlayRecord, TodayPrefs } from '../lib/types'

export { storeReady }

export const useChild = (): Child | null => {
  useSyncExternalStore(subscribe, getVersion)
  return getChild()
}

export const useHistory = (): PlayRecord[] => {
  useSyncExternalStore(subscribe, getVersion)
  return getHistory()
}

export const useTodayPrefs = (isoNow: string): TodayPrefs | null => {
  useSyncExternalStore(subscribe, getVersion)
  return getTodayPrefs(isoNow)
}

export const useLastPlayedId = (): string | null => {
  useSyncExternalStore(subscribe, getVersion)
  return getLastPlayedId()
}
