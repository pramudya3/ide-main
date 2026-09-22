import { BUCKETS, newChildId } from '../lib/child'
import type { Bucket, Child, PlayRecord, TodayPrefs } from '../lib/types'
import { getCurrentUserId, pushChildrenToCloud, pushPlayHistoryToCloud, deleteChildHistoryFromCloud } from '../lib/supabase'
import { idbClear, idbGet, idbSet } from './idb'

const CHILD_KEY = 'hima:child'
const CHILDREN_KEY = 'hima:children'
const ACTIVE_KEY = 'hima:active'
const HISTORY_KEY = 'hima:history'
const DAILY_KEY = 'hima:dailyOffers'
const PREFS_KEY = 'hima:todayPrefs'
const LAST_PLAYED_KEY = 'hima:lastPlayed'
const PRO_KEY = 'hima:proStatus'
const MAX_HISTORY = 400

export const isoToday = (): string => new Date().toISOString().slice(0, 10)

interface State {
  children: Child[]
  activeIds: string[]
  history: PlayRecord[]
  dailyOffers: Record<string, string[]>
  todayPrefs: Record<string, TodayPrefs>
  lastPlayedId: string | null
  isPro: boolean
  proLicense: string | null
}

let state: State = {
  children: [],
  activeIds: [],
  history: [],
  dailyOffers: {},
  todayPrefs: {},
  lastPlayedId: null,
  isPro: false,
  proLicense: null
}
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

const persistChildren = (): void => {
  persist(CHILDREN_KEY, state.children)
  persist(ACTIVE_KEY, state.activeIds)
  getCurrentUserId().then((uid) => {
    if (uid) {
      pushChildrenToCloud(uid, state.children)
    }
  }).catch(() => {})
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

const isChild = (v: unknown): v is Child => {
  if (!v || typeof v !== 'object') return false
  const c = v as { id?: unknown; name?: unknown; bucket?: unknown }
  return typeof c.id === 'string' && typeof c.name === 'string' && isBucket(c.bucket)
}

const withChildIds = (history: PlayRecord[], fallbackId: string | null): PlayRecord[] =>
  fallbackId ? history.map((r) => (r.childId ? r : { ...r, childId: fallbackId })) : history

export const initStore = async (): Promise<void> => {
  const [children, activeIds, legacyChild, history, dailyOffers, todayPrefs, proStatus] = await Promise.all([
    idbGet(CHILDREN_KEY),
    idbGet(ACTIVE_KEY),
    idbGet(CHILD_KEY),
    idbGet(HISTORY_KEY),
    idbGet(DAILY_KEY),
    idbGet(PREFS_KEY),
    idbGet(PRO_KEY)
  ])
  const proObj = (proStatus as { isPro?: boolean; license?: string } | null) ?? null
  const next: State = {
    children: Array.isArray(children) ? (children as Child[]).filter(isChild) : [],
    activeIds: Array.isArray(activeIds) ? (activeIds as string[]).filter((id) => typeof id === 'string') : [],
    history: Array.isArray(history) ? (history as PlayRecord[]) : [],
    dailyOffers: (dailyOffers as Record<string, string[]>) ?? {},
    todayPrefs: (todayPrefs as Record<string, TodayPrefs>) ?? {},
    lastPlayedId: null,
    isPro: !!proObj?.isPro,
    proLicense: typeof proObj?.license === 'string' ? proObj.license : null
  }
  next.activeIds = next.activeIds.filter((id) => next.children.some((c) => c.id === id))
  const migrated: Array<[string, unknown]> = []
  if (next.children.length === 0) {
    const legacy = (legacyChild as Child | null) ?? (readLocal(CHILD_KEY) as Child | null | undefined)
    if (legacy && typeof legacy.name === 'string' && isBucket(legacy.bucket)) {
      const only: Child = { id: typeof legacy.id === 'string' ? legacy.id : newChildId(), name: legacy.name, bucket: legacy.bucket }
      next.children = [only]
      next.activeIds = [only.id]
      migrated.push([CHILDREN_KEY, next.children], [ACTIVE_KEY, next.activeIds])
    }
  }
  if (next.history.length === 0) {
    const legacy = readLocal(HISTORY_KEY)
    if (Array.isArray(legacy) && legacy.length > 0) {
      next.history = (legacy as PlayRecord[]).slice(0, MAX_HISTORY)
      migrated.push([HISTORY_KEY, next.history])
    }
  }
  next.history = withChildIds(next.history, next.children[0]?.id ?? null).slice(0, MAX_HISTORY)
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
  const doomed: string[] = []
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)
    if (k && k.startsWith('hima:')) doomed.push(k)
  }
  doomed.forEach((k) => localStorage.removeItem(k))
  state = {
    children: [],
    activeIds: [],
    history: [],
    dailyOffers: {},
    todayPrefs: {},
    lastPlayedId: null,
    isPro: false,
    proLicense: null
  }
  commit()
}

export const getChildren = (): Child[] => state.children

export const getActiveIds = (): string[] => state.activeIds

export const getActiveChildren = (): Child[] => state.activeIds
  .map((id) => state.children.find((c) => c.id === id))
  .filter((c): c is Child => !!c)

export const getChild = (): Child | null => getActiveChildren()[0] ?? null

export const addChild = (input: { name: string; bucket: Bucket; birthDate?: string; defaultDuration?: string; items?: string[] }): Child => {
  const child: Child = { id: newChildId(), name: input.name, bucket: input.bucket }
  if (typeof input.birthDate === 'string') child.birthDate = input.birthDate
  if (typeof input.defaultDuration === 'string') child.defaultDuration = input.defaultDuration
  if (Array.isArray(input.items)) child.items = input.items
  const children = [...state.children, child]
  const activeIds = state.children.length === 0 ? [child.id] : state.activeIds
  state = { ...state, children, activeIds }
  persistChildren()
  commit()
  return child
}

export const updateChild = (id: string, patch: { defaultDuration?: string; items?: string[] }): void => {
  if (!state.children.some((c) => c.id === id)) return
  const children = state.children.map((c) => {
    if (c.id !== id) return c
    const next: Child = { ...c }
    if ('defaultDuration' in patch) {
      if (typeof patch.defaultDuration === 'string') next.defaultDuration = patch.defaultDuration
      else delete next.defaultDuration
    }
    if ('items' in patch) {
      if (Array.isArray(patch.items)) next.items = patch.items
      else delete next.items
    }
    return next
  })
  state = { ...state, children }
  persistChildren()
  commit()
}

export const setActiveIds = (ids: string[]): void => {
  const clean = ids.filter((id) => state.children.some((c) => c.id === id))
  if (!clean.length) return
  state = { ...state, activeIds: clean }
  persistChildren()
  commit()
}

export const toggleActiveId = (id: string): void => {
  if (!state.children.some((c) => c.id === id)) return
  if (state.activeIds.includes(id)) {
    if (state.activeIds.length <= 1) return
    setActiveIds(state.activeIds.filter((x) => x !== id))
  } else {
    setActiveIds([...state.activeIds, id])
  }
}

export const removeChild = (id: string): void => {
  if (!state.children.some((c) => c.id === id)) return
  const children = state.children.filter((c) => c.id !== id)
  const history = state.history.filter((r) => r.childId !== id)
  let activeIds = state.activeIds.filter((x) => x !== id)
  if (!activeIds.length && children.length) activeIds = [children[0].id]
  state = { ...state, children, activeIds, history }
  persistChildren()
  persist(HISTORY_KEY, history)
  getCurrentUserId().then((uid) => {
    if (uid) {
      deleteChildHistoryFromCloud(uid, id)
    }
  }).catch(() => {})
  commit()
}

export const getHistory = (): PlayRecord[] => state.history

export const getHistoryFor = (ids: string[]): PlayRecord[] => {
  const set = new Set(ids)
  return state.history.filter((r) => r.childId && set.has(r.childId))
}

export const addPlayRecord = (
  activityId: string,
  extras: { mood?: string; behaviors?: string[] } = {},
  childIds: string[] = getActiveIds()
): void => {
  const targets = childIds.length ? childIds : getActiveIds()
  let history = state.history
  for (const childId of targets) {
    const record: PlayRecord = { date: isoToday(), activityId, childId }
    if (typeof extras.mood === 'string') record.mood = extras.mood
    if (Array.isArray(extras.behaviors)) record.behaviors = extras.behaviors
    history = [...history, record]
  }
  while (history.length > MAX_HISTORY) history.shift()
  state = { ...state, history }
  persist(HISTORY_KEY, history)
  getCurrentUserId().then((uid) => {
    if (uid && history.length) {
      pushPlayHistoryToCloud(uid, history)
    }
  }).catch(() => {})
  commit()
}

export const getPlayedIdsLast7Days = (isoNow: string = isoToday(), ids: string[] = getActiveIds()): Set<string> => {
  const last7 = new Set<string>()
  const now = new Date(isoNow)
  for (let i = 0; i < 7; i++) {
    last7.add(new Date(now.getTime() - i * 86400000).toISOString().slice(0, 10))
  }
  const set = new Set(ids)
  return new Set(
    state.history.filter((r) => last7.has(r.date) && (!r.childId || set.has(r.childId))).map((r) => r.activityId)
  )
}

export const getMonthlyPlayRecords = (isoNow: string = isoToday(), ids: string[] = getActiveIds()): PlayRecord[] => {
  const set = new Set(ids)
  return state.history.filter((r) => r.date.startsWith(isoNow.slice(0, 7)) && (!r.childId || set.has(r.childId)))
}

export const getMonthlyPlayDates = (isoNow: string = isoToday(), ids: string[] = getActiveIds()): Set<string> =>
  new Set(getMonthlyPlayRecords(isoNow, ids).map((r) => r.date))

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
  JSON.stringify(
    {
      version: 2,
      children: getChildren(),
      activeIds: getActiveIds(),
      history: getHistory(),
      isPro: getIsPro(),
      proLicense: getProLicense(),
      exportedAt: isoToday()
    },
    null,
    2
  )

export const getLastPlayedId = (): string | null => state.lastPlayedId

export const setLastPlayedId = (id: string): void => {
  state = { ...state, lastPlayedId: id }
  persist(LAST_PLAYED_KEY, id)
  commit()
}

export const getIsPro = (): boolean => state.isPro

export const getProLicense = (): string | null => state.proLicense

export const setProStatus = (isPro: boolean, license: string | null = null): void => {
  state = { ...state, isPro, proLicense: license }
  persist(PRO_KEY, { isPro, license })
  commit()
}

export const importBackupJSON = (text: string): { ok: boolean; error?: string } => {
  try {
    const data = JSON.parse(text) as {
      version?: unknown
      child?: unknown
      children?: unknown
      activeIds?: unknown
      history?: unknown
      isPro?: unknown
      proLicense?: unknown
    }
    if (!data || !Array.isArray(data.history)) {
      return { ok: false, error: 'Format backup tidak dikenali.' }
    }
    const history = (data.history as PlayRecord[]).slice(0, MAX_HISTORY)
    const backupIsPro = typeof data.isPro === 'boolean' ? data.isPro : state.isPro
    const backupLicense = typeof data.proLicense === 'string' ? data.proLicense : state.proLicense
    if (data.version === 2 && Array.isArray(data.children)) {
      const children = (data.children as unknown[]).filter(isChild)
      if (!children.length) return { ok: false, error: 'Data profil tidak valid.' }
      const known = new Set(children.map((c) => c.id))
      const wanted = Array.isArray(data.activeIds) ? (data.activeIds as unknown[]).filter((id): id is string => typeof id === 'string' && known.has(id)) : []
      const activeIds = wanted.length ? wanted : [children[0].id]
      state = {
        ...state,
        children,
        activeIds,
        history: withChildIds(history, children[0].id),
        isPro: backupIsPro,
        proLicense: backupLicense
      }
      persistChildren()
      persist(HISTORY_KEY, state.history)
      persist(PRO_KEY, { isPro: backupIsPro, license: backupLicense })
      commit()
      return { ok: true }
    }
    if (data.version !== 1 || !data.child) {
      return { ok: false, error: 'Format backup tidak dikenali.' }
    }
    const child = data.child as { name?: unknown; bucket?: unknown }
    if (typeof child.name !== 'string' || !isBucket(child.bucket)) {
      return { ok: false, error: 'Data profil tidak valid.' }
    }
    const only: Child = { id: newChildId(), name: child.name, bucket: child.bucket }
    state = {
      ...state,
      children: [only],
      activeIds: [only.id],
      history: withChildIds(history, only.id),
      isPro: backupIsPro,
      proLicense: backupLicense
    }
    persistChildren()
    persist(HISTORY_KEY, state.history)
    persist(PRO_KEY, { isPro: backupIsPro, license: backupLicense })
    commit()
    return { ok: true }
  } catch {
    return { ok: false, error: 'File backup rusak atau bukan JSON.' }
  }
}

export const hydrateFromCloud = (cloudData: {
  children?: Child[]
  history?: PlayRecord[]
  isPro?: boolean
}): void => {
  let changed = false
  let nextChildren = state.children
  let nextActiveIds = state.activeIds
  let nextHistory = state.history
  let nextIsPro = state.isPro

  if (cloudData.isPro && !state.isPro) {
    nextIsPro = true
    changed = true
  }

  if (Array.isArray(cloudData.children) && cloudData.children.length > 0) {
    // Gabungkan data anak berdasarkan ID
    const existingIds = new Set(state.children.map((c) => c.id))
    const merged = [...state.children]
    for (const c of cloudData.children) {
      if (!existingIds.has(c.id)) {
        merged.push(c)
        changed = true
      }
    }
    nextChildren = merged
    if (!nextActiveIds.length && nextChildren.length) {
      nextActiveIds = [nextChildren[0].id]
      changed = true
    }
  }

  if (Array.isArray(cloudData.history) && cloudData.history.length > 0) {
    const existingSignatures = new Set(state.history.map((h) => `${h.date}-${h.activityId}-${h.childId || ''}`))
    const mergedHistory = [...state.history]
    for (const r of cloudData.history) {
      const sig = `${r.date}-${r.activityId}-${r.childId || ''}`
      if (!existingSignatures.has(sig)) {
        mergedHistory.push(r)
        changed = true
      }
    }
    nextHistory = mergedHistory.slice(0, MAX_HISTORY)
  }

  if (changed) {
    state = {
      ...state,
      children: nextChildren,
      activeIds: nextActiveIds,
      history: nextHistory,
      isPro: nextIsPro
    }
    persistChildren()
    persist(HISTORY_KEY, state.history)
    persist(PRO_KEY, { isPro: nextIsPro, license: state.proLicense })
    commit()
  }
}

export const clearAllData = async (): Promise<void> => {
  await resetStore()
}
