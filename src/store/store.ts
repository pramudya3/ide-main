import { BUCKETS } from '../lib/child'
import type { Bucket, Child, PlayRecord, TodayPrefs } from '../lib/types'
import { idbClear, idbGet, idbSet } from './idb'

const CHILD_KEY = 'hima:child'
const HISTORY_KEY = 'hima:history'
const DAILY_KEY = 'hima:dailyOffers'
const PREFS_KEY = 'hima:todayPrefs'
const LAST_PLAYED_KEY = 'hima:lastPlayed'
const MAX_HISTORY = 400

export const isoToday = (): string => new Date().toISOString().slice(0, 10)

interface State {
  child: Child | null
  history: PlayRecord[]
  dailyOffers: Record<string, string[]>
  todayPrefs: Record<string, TodayPrefs>
  lastPlayedId: string | null
}

let state: State = { child: null, history: [], dailyOffers: {}, todayPrefs: {}, lastPlayedId: null }
let version = 0
const listeners = new Set<() => void>()

export const subscribe = (listener: () => void): (() => void) => {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

export const getVersion = (): number => version

const commit = (): void => {
  version += 1
  listeners.forEach((l) => l())
}

const persist = (key: string, value: unknown): void => {
  idbSet(key, value).catch(() => {})
}

const readLocal = (key: string): unknown => {
  try {
    const raw = localStorage.getItem(key)
    return raw === null ? undefined : JSON.parse(raw)
  } catch {
    return undefined
  }
}

const isBucket = (v: unknown): v is Bucket => typeof v === 'string' && (BUCKETS as string[]).includes(v)

export const initStore = async (): Promise<void> => {
  const [child, history, dailyOffers, todayPrefs] = await Promise.all([
    idbGet(CHILD_KEY),
    idbGet(HISTORY_KEY),
    idbGet(DAILY_KEY),
    idbGet(PREFS_KEY)
  ])
  const next: State = {
    child: (child as Child | null) ?? null,
    history: Array.isArray(history) ? (history as PlayRecord[]) : [],
    dailyOffers: (dailyOffers as Record<string, string[]>) ?? {},
    todayPrefs: (todayPrefs as Record<string, TodayPrefs>) ?? {},
    lastPlayedId: null
  }
  const migrated: Array<[string, unknown]> = []
  if (next.child === null) {
    const legacy = readLocal(CHILD_KEY) as Child | null | undefined
    if (legacy && typeof legacy.name === 'string' && isBucket(legacy.bucket)) {
      next.child = { name: legacy.name, bucket: legacy.bucket }
      migrated.push([CHILD_KEY, next.child])
    }
  }
  if (next.history.length === 0) {
    const legacy = readLocal(HISTORY_KEY)
    if (Array.isArray(legacy) && legacy.length > 0) {
      next.history = (legacy as PlayRecord[]).slice(0, MAX_HISTORY)
      migrated.push([HISTORY_KEY, next.history])
    }
  }
  if (Object.keys(next.dailyOffers).length === 0) {
    const legacy = readLocal(DAILY_KEY)
    if (legacy && typeof legacy === 'object') {
      next.dailyOffers = legacy as Record<string, string[]>
      migrated.push([DAILY_KEY, next.dailyOffers])
    }
  }
  if (Object.keys(next.todayPrefs).length === 0) {
    const legacy = readLocal(PREFS_KEY)
    if (legacy && typeof legacy === 'object') {
      next.todayPrefs = legacy as Record<string, TodayPrefs>
      migrated.push([PREFS_KEY, next.todayPrefs])
    }
  }
  if (next.lastPlayedId === null) {
    try {
      const raw = localStorage.getItem(LAST_PLAYED_KEY)
      if (raw) {
        try {
          const parsed: unknown = JSON.parse(raw)
          if (typeof parsed === 'string' && parsed) next.lastPlayedId = parsed
        } catch {
          next.lastPlayedId = raw
        }
      }
    } catch {
    }
  }
  state = next
  await Promise.all(migrated.map(([k, v]) => idbSet(k, v).catch(() => {})))
  commit()
}

export const storeReady: Promise<void> = initStore().catch(() => {})

export const resetStore = async (): Promise<void> => {
  await idbClear()
  localStorage.clear()
  state = { child: null, history: [], dailyOffers: {}, todayPrefs: {}, lastPlayedId: null }
  commit()
}

export const getChild = (): Child | null => state.child

export const setChild = (child: Child): void => {
  state = { ...state, child }
  persist(CHILD_KEY, child)
  commit()
}

export const getHistory = (): PlayRecord[] => state.history

export const addPlayRecord = (activityId: string, extras: { mood?: string; behaviors?: string[] } = {}): void => {
  const record: PlayRecord = { date: isoToday(), activityId }
  if (typeof extras.mood === 'string') record.mood = extras.mood
  if (Array.isArray(extras.behaviors)) record.behaviors = extras.behaviors
  const history = [...state.history, record]
  while (history.length > MAX_HISTORY) history.shift()
  state = { ...state, history }
  persist(HISTORY_KEY, history)
  commit()
}

export const getPlayedIdsLast7Days = (isoNow: string = isoToday()): Set<string> => {
  const last7 = new Set<string>()
  const now = new Date(isoNow)
  for (let i = 0; i < 7; i++) {
    last7.add(new Date(now.getTime() - i * 86400000).toISOString().slice(0, 10))
  }
  return new Set(state.history.filter((r) => last7.has(r.date)).map((r) => r.activityId))
}

export const getMonthlyPlayRecords = (isoNow: string = isoToday()): PlayRecord[] =>
  state.history.filter((r) => r.date.startsWith(isoNow.slice(0, 7)))

export const getMonthlyPlayDates = (isoNow: string = isoToday()): Set<string> =>
  new Set(getMonthlyPlayRecords(isoNow).map((r) => r.date))

export const getDailyOffers = (isoNow: string = isoToday()): string[] => state.dailyOffers[isoNow] ?? []

export const pushDailyOffer = (isoNow: string, activityId: string): void => {
  const dailyOffers = {
    ...state.dailyOffers,
    [isoNow]: [...new Set([...(state.dailyOffers[isoNow] ?? []), activityId])]
  }
  state = { ...state, dailyOffers }
  persist(DAILY_KEY, dailyOffers)
  commit()
}

export const getTodayPrefs = (isoNow: string = isoToday()): TodayPrefs | null => state.todayPrefs[isoNow] ?? null

export const setTodayPrefs = (isoNow: string, prefs: TodayPrefs | null): void => {
  const todayPrefs = { ...state.todayPrefs }
  if (prefs === null) delete todayPrefs[isoNow]
  else todayPrefs[isoNow] = prefs
  state = { ...state, todayPrefs }
  persist(PREFS_KEY, todayPrefs)
  commit()
}

export const exportBackupJSON = (): string =>
  JSON.stringify({ version: 1, child: getChild(), history: getHistory(), exportedAt: isoToday() }, null, 2)

export const getLastPlayedId = (): string | null => state.lastPlayedId

export const setLastPlayedId = (id: string): void => {
  state = { ...state, lastPlayedId: id }
  persist(LAST_PLAYED_KEY, id)
  commit()
}

export const importBackupJSON = (text: string): { ok: boolean; error?: string } => {
  try {
    const data = JSON.parse(text) as { version?: unknown; child?: unknown; history?: unknown }
    if (!data || data.version !== 1 || !data.child || !Array.isArray(data.history)) {
      return { ok: false, error: 'Format backup tidak dikenali.' }
    }
    const child = data.child as { name?: unknown; bucket?: unknown }
    if (typeof child.name !== 'string' || !isBucket(child.bucket)) {
      return { ok: false, error: 'Data profil tidak valid.' }
    }
    const clean: Child = { name: child.name, bucket: child.bucket }
    const history = (data.history as PlayRecord[]).slice(0, MAX_HISTORY)
    state = { ...state, child: clean, history }
    persist(CHILD_KEY, clean)
    persist(HISTORY_KEY, history)
    commit()
    return { ok: true }
  } catch {
    return { ok: false, error: 'File backup rusak atau bukan JSON.' }
  }
}

export const clearAllData = async (): Promise<void> => {
  await resetStore()
}
