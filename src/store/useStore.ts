import { useSyncExternalStore } from 'react'
import {
  getActiveChildren,
  getChild,
  getChildren,
  getConsent,
  getHistory,
  getIsPro,
  getLastPlayedId,
  getDayPhoto,
  getDayPhotos,
  getMilestoneChecks,
  getJournalNotes,
  getTodayPrefs,
  getOutboxCount,
  getStorageError,
  getVersion,
  storeReady,
  subscribe
} from './store'
import type { Child, DayPhoto, JournalNote, PlayRecord, TodayPrefs } from '../lib/types'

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

export const useDayPhoto = (childId: string, date: string): DayPhoto | null => {
  useSyncExternalStore(subscribe, getVersion)
  return getDayPhoto(childId, date)
}

export const useMilestoneChecks = (childId: string): Record<string, string> => {
  useSyncExternalStore(subscribe, getVersion)
  return getMilestoneChecks(childId)
}

export const useJournalNotes = (childId: string): JournalNote[] => {
  useSyncExternalStore(subscribe, getVersion)
  return getJournalNotes(childId)
}

export const useDayPhotos = (childId: string): Record<string, DayPhoto> => {
  useSyncExternalStore(subscribe, getVersion)
  return getDayPhotos(childId)
}

export const useIsPro = (): boolean => {
  useSyncExternalStore(subscribe, getVersion)
  return getIsPro()
}

export const useConsent = (): { v: number; at: string } | null => {
  useSyncExternalStore(subscribe, getVersion)
  return getConsent()
}

export const useOutboxCount = (): number => {
  useSyncExternalStore(subscribe, getVersion)
  return getOutboxCount()
}

export const useStorageError = (): string | null => {
  useSyncExternalStore(subscribe, getVersion)
  return getStorageError()
}
