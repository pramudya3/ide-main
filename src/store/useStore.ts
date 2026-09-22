import { useSyncExternalStore } from 'react'
import {
  getActiveChildren,
  getChild,
  getChildren,
  getHistory,
  getIsPro,
  getLastPlayedId,
  getProLicense,
  getTodayPrefs,
  getVersion,
  storeReady,
  subscribe
} from './store'
import type { Child, PlayRecord, TodayPrefs } from '../lib/types'

export { storeReady }

export const useChild = (): Child | null => {
  useSyncExternalStore(subscribe, getVersion)
  return getChild()
}

export const useChildren = (): Child[] => {
  useSyncExternalStore(subscribe, getVersion)
  return getChildren()
}

export const useActiveChildren = (): Child[] => {
  useSyncExternalStore(subscribe, getVersion)
  return getActiveChildren()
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

export const useIsPro = (): boolean => {
  useSyncExternalStore(subscribe, getVersion)
  return getIsPro()
}

export const useProLicense = (): string | null => {
  useSyncExternalStore(subscribe, getVersion)
  return getProLicense()
}
