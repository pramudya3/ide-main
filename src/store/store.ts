import { BUCKETS, isoToday, localIso, newChildId } from '../lib/child'
import { PRIVACY_VERSION } from '../data/legal'
import type {
  Bucket,
  Child,
  ChildTombstone,
  CloudData,
  DayPhoto,
  JournalNote,
  PlayRecord,
  SyncOperation,
  TodayPrefs
} from '../lib/types'
import { migrateActivityId } from '../data/activities'
import { idbClear, idbDeleteKeys, idbDeletePrefix, idbGet, idbSetMany } from './idb'

export const LOCAL_WORKSPACE = 'local'

const CHILD_KEY = 'hima:child'
const CHILDREN_KEY = 'hima:children'
const ACTIVE_KEY = 'hima:active'
const HISTORY_KEY = 'hima:history'
const DAILY_KEY = 'hima:dailyOffers'
const PREFS_KEY = 'hima:todayPrefs'
const LAST_PLAYED_KEY = 'hima:lastPlayed'
const PRO_KEY = 'hima:proStatus'
const CONSENT_KEY = 'hima:consent'
const OUTBOX_KEY = 'hima:outbox'
const TOMBSTONES_KEY = 'hima:tombstones'
const PHOTOS_KEY = 'hima:photos'
const MILESTONES_KEY = 'hima:milestones'
const JOURNAL_KEY = 'hima:journalNotes'

const STATE_KEYS = [
  CHILD_KEY,
  CHILDREN_KEY,
  ACTIVE_KEY,
  HISTORY_KEY,
  DAILY_KEY,
  PREFS_KEY,
  LAST_PLAYED_KEY,
  PRO_KEY,
  CONSENT_KEY,
  OUTBOX_KEY,
  TOMBSTONES_KEY,
  PHOTOS_KEY,
  MILESTONES_KEY,
  JOURNAL_KEY
]

interface State {
  children: Child[]
  activeIds: string[]
  history: PlayRecord[]
  dailyOffers: Record<string, string[]>
  todayPrefs: Record<string, TodayPrefs>
  lastPlayedId: string | null
  isPro: boolean
  consent: { v: number; at: string } | null
  outbox: SyncOperation[]
  tombstones: ChildTombstone[]
  photos: Record<string, Record<string, DayPhoto>>
  milestones: Record<string, Record<string, string>>
  journal: JournalNote[]
  storageError: string | null
}

const emptyState = (): State => ({
  children: [],
  activeIds: [],
  history: [],
  dailyOffers: {},
  todayPrefs: {},
  lastPlayedId: null,
  isPro: false,
  consent: null,
  outbox: [],
  tombstones: [],
  photos: {},
  milestones: {},
  journal: [],
  storageError: null
})

let state: State = emptyState()
let workspaceId: string = LOCAL_WORKSPACE
let version = 0
let loadPromise: Promise<void> | null = null
let writePromise: Promise<void> = Promise.resolve()
let persistenceRequested = false
const listeners = new Set<() => void>()

const requestPersistentStorage = (): void => {
  if (persistenceRequested || typeof navigator === 'undefined' || !navigator.storage?.persist) return
  persistenceRequested = true
  void navigator.storage.persist().catch(() => {})
}

const nowIso = (): string => new Date().toISOString()

export { isoToday, localIso }

const storageKey = (key: string, workspace = workspaceId): string => {
  if (workspace === LOCAL_WORKSPACE) return key
  const suffix = key.startsWith('hima:') ? key.slice(5) : key
  return `hima:workspace:${workspace}:${suffix}`
}

const readLocal = (key: string): unknown => {
  try {
    const raw = localStorage.getItem(key)
    return raw === null ? undefined : JSON.parse(raw)
  } catch {
    return undefined
  }
}

const isBucket = (value: unknown): value is Bucket =>
  typeof value === 'string' && (BUCKETS as string[]).includes(value)

const isChild = (value: unknown): value is Child => {
  if (!value || typeof value !== 'object') return false
  const child = value as { id?: unknown; name?: unknown; bucket?: unknown; updatedAt?: unknown }
  return (
    typeof child.id === 'string' &&
    typeof child.name === 'string' &&
    isBucket(child.bucket) &&
    (child.updatedAt === undefined || typeof child.updatedAt === 'string')
  )
}

const isLegacyChild = (value: unknown): value is { name: string; bucket: Bucket; id?: string; birthDate?: string; defaultDuration?: string; items?: string[]; updatedAt?: string } => {
  if (!value || typeof value !== 'object') return false
  const child = value as { id?: unknown; name?: unknown; bucket?: unknown; updatedAt?: unknown }
  return typeof child.name === 'string' && isBucket(child.bucket) && (child.updatedAt === undefined || typeof child.updatedAt === 'string')
}

const isPlayRecord = (value: unknown): value is PlayRecord => {
  if (!value || typeof value !== 'object') return false
  const record = value as { date?: unknown; activityId?: unknown; childId?: unknown; behaviors?: unknown; source?: unknown; category?: unknown; title?: unknown; note?: unknown }
  return (
    typeof record.date === 'string' &&
    typeof record.activityId === 'string' &&
    (record.childId === undefined || typeof record.childId === 'string') &&
    (record.behaviors === undefined || Array.isArray(record.behaviors)) &&
    (record.source === undefined || record.source === 'ide' || record.source === 'manual' || record.source === 'bank') &&
    (record.category === undefined || record.category === 'bermain' || record.category === 'belajar' || record.category === 'mandiri') &&
    (record.title === undefined || typeof record.title === 'string') &&
    (record.note === undefined || typeof record.note === 'string')
  )
}

const isTombstone = (value: unknown): value is ChildTombstone => {
  if (!value || typeof value !== 'object') return false
  const tombstone = value as { id?: unknown; deletedAt?: unknown }
  return typeof tombstone.id === 'string' && typeof tombstone.deletedAt === 'string'
}

const isDayPhoto = (value: unknown): value is DayPhoto => {
  if (!value || typeof value !== 'object') return false
  const photo = value as { dataUrl?: unknown; caption?: unknown; updatedAt?: unknown }
  return (
    typeof photo.dataUrl === 'string' &&
    photo.dataUrl.startsWith('data:image/') &&
    (photo.caption === undefined || typeof photo.caption === 'string') &&
    (photo.updatedAt === undefined || typeof photo.updatedAt === 'string')
  )
}

const isJournalNote = (value: unknown): value is JournalNote => {
  if (!value || typeof value !== 'object') return false
  const note = value as { id?: unknown; childId?: unknown; date?: unknown; text?: unknown; createdAt?: unknown }
  return (
    typeof note.id === 'string' &&
    typeof note.childId === 'string' &&
    typeof note.date === 'string' &&
    typeof note.text === 'string' &&
    typeof note.createdAt === 'string'
  )
}

const isSyncOperation = (value: unknown): value is SyncOperation => {
  if (!value || typeof value !== 'object') return false
  const operation = value as { id?: unknown; type?: unknown; child?: unknown; updatedAt?: unknown; childId?: unknown; deletedAt?: unknown; record?: unknown; isPro?: unknown }
  if (typeof operation.id !== 'string') return false
  if (operation.type === 'upsert-child') return isChild(operation.child) && typeof operation.updatedAt === 'string'
  if (operation.type === 'delete-child') return typeof operation.childId === 'string' && typeof operation.deletedAt === 'string'
  if (operation.type === 'append-history') return isPlayRecord(operation.record)
  return operation.type === 'set-pro' && operation.isPro === true
}

const hash = (value: string): string => {
  let result = 2166136261
  for (let index = 0; index < value.length; index += 1) {
    result ^= value.charCodeAt(index)
    result = Math.imul(result, 16777619)
  }
  return (result >>> 0).toString(36)
}

const recordSignature = (record: PlayRecord): string =>
  [record.date, record.activityId, record.childId ?? '', record.mood ?? '', (record.behaviors ?? []).join(',')].join('|')

const normalizeRecord = (value: PlayRecord, index: number): PlayRecord => {
  const id = typeof value.id === 'string' && value.id ? value.id : `legacy-${hash(recordSignature(value))}-${index}`
  const createdAt = typeof value.createdAt === 'string' ? value.createdAt : `${value.date}T12:00:00.000Z`
  return { ...value, activityId: migrateActivityId(value.activityId), id, createdAt }
}

const withChildIds = (history: PlayRecord[], fallbackId: string | null): PlayRecord[] =>
  fallbackId ? history.map((record) => (record.childId ? record : { ...record, childId: fallbackId })) : history

const timestamp = (value: string | undefined): number => {
  if (!value) return 0
  const parsed = Date.parse(value)
  return Number.isNaN(parsed) ? 0 : parsed
}

const readState = async (workspace: string): Promise<State> => {
  const [childrenValue, activeValue, historyValue, dailyValue, prefsValue, lastPlayedValue, proValue, consentValue, outboxValue, tombstonesValue, photosValue, milestonesValue, journalValue] =
    await Promise.all([
      idbGet(storageKey(CHILDREN_KEY, workspace)),
      idbGet(storageKey(ACTIVE_KEY, workspace)),
      idbGet(storageKey(HISTORY_KEY, workspace)),
      idbGet(storageKey(DAILY_KEY, workspace)),
      idbGet(storageKey(PREFS_KEY, workspace)),
      idbGet(storageKey(LAST_PLAYED_KEY, workspace)),
      idbGet(storageKey(PRO_KEY, workspace)),
      idbGet(storageKey(CONSENT_KEY, workspace)),
      idbGet(storageKey(OUTBOX_KEY, workspace)),
      idbGet(storageKey(TOMBSTONES_KEY, workspace)),
      idbGet(storageKey(PHOTOS_KEY, workspace)),
      idbGet(storageKey(MILESTONES_KEY, workspace)),
      idbGet(storageKey(JOURNAL_KEY, workspace))
    ])

  let children = Array.isArray(childrenValue) ? childrenValue.filter(isChild) : []
  let activeIds = Array.isArray(activeValue) ? activeValue.filter((id): id is string => typeof id === 'string') : []
  let history = Array.isArray(historyValue) ? historyValue.filter(isPlayRecord).map(normalizeRecord) : []
  const dailyOffers = (dailyValue as Record<string, string[]> | null) ?? {}
  const todayPrefs = (prefsValue as Record<string, TodayPrefs> | null) ?? {}
  const proObj = (proValue as { isPro?: boolean } | null) ?? null
  const consentValueTyped = consentValue as { v?: unknown; at?: unknown } | null
  const consent = consentValueTyped?.v === PRIVACY_VERSION ? { v: PRIVACY_VERSION, at: String(consentValueTyped.at) } : null
  const outbox = Array.isArray(outboxValue) ? outboxValue.filter(isSyncOperation) : []
  const tombstones = Array.isArray(tombstonesValue) ? tombstonesValue.filter(isTombstone) : []
  const journal = Array.isArray(journalValue) ? journalValue.filter(isJournalNote) : []
  const legacyMilestones: Record<string, string> = {}
  const legacyPhotos: Record<string, DayPhoto> = {}
  const milestones: Record<string, Record<string, string>> = {}
  if (milestonesValue && typeof milestonesValue === 'object') {
    for (const [key, value] of Object.entries(milestonesValue as Record<string, unknown>)) {
      if (typeof value === 'string') legacyMilestones[key] = value
      else if (value && typeof value === 'object') {
        const scoped: Record<string, string> = {}
        for (const [id, date] of Object.entries(value as Record<string, unknown>)) {
          if (typeof date === 'string') scoped[id] = date
        }
        milestones[key] = scoped
      }
    }
  }
  const photos: Record<string, Record<string, DayPhoto>> = {}
  if (photosValue && typeof photosValue === 'object') {
    for (const [key, value] of Object.entries(photosValue as Record<string, unknown>)) {
      if (isDayPhoto(value)) legacyPhotos[key] = { ...value, updatedAt: value.updatedAt ?? `${key}T12:00:00.000Z` }
      else if (value && typeof value === 'object') {
        const scoped: Record<string, DayPhoto> = {}
        for (const [date, photo] of Object.entries(value as Record<string, unknown>)) {
          if (isDayPhoto(photo)) scoped[date] = { ...photo, updatedAt: photo.updatedAt ?? `${date}T12:00:00.000Z` }
        }
        photos[key] = scoped
      }
    }
  }

  if (workspace === LOCAL_WORKSPACE) {
    if (children.length === 0) {
      const legacy = readLocal(CHILD_KEY) as { name: string; bucket: Bucket; id?: string; birthDate?: string; defaultDuration?: string; items?: string[]; updatedAt?: string } | undefined
      if (isLegacyChild(legacy)) {
        const migrated: Child = {
          ...legacy,
          id: legacy.id || newChildId(),
          updatedAt: legacy.updatedAt || nowIso()
        }
        children = [migrated]
        activeIds = [migrated.id]
      }
    }
    if (history.length === 0) {
      const legacy = readLocal(HISTORY_KEY)
      if (Array.isArray(legacy) && legacy.length) history = legacy.filter(isPlayRecord).map(normalizeRecord)
    }
    if (Object.keys(dailyOffers).length === 0) {
      const legacy = readLocal(DAILY_KEY)
      if (legacy && typeof legacy === 'object') Object.assign(dailyOffers, legacy)
    }
    if (Object.keys(todayPrefs).length === 0) {
      const legacy = readLocal(PREFS_KEY)
      if (legacy && typeof legacy === 'object') Object.assign(todayPrefs, legacy)
    }
  }

  let lastPlayedId: string | null = typeof lastPlayedValue === 'string' && lastPlayedValue ? lastPlayedValue : null
  if (lastPlayedId === null && workspace === LOCAL_WORKSPACE) {
    const legacy = readLocal(LAST_PLAYED_KEY)
    if (typeof legacy === 'string' && legacy) lastPlayedId = legacy
  }

  children = children.filter((child) => !tombstones.some((tombstone) => tombstone.id === child.id && timestamp(child.updatedAt) <= timestamp(tombstone.deletedAt)))
  activeIds = activeIds.filter((id) => children.some((child) => child.id === id))
  if (!activeIds.length && children.length) activeIds = [children[0].id]
  history = withChildIds(history, children[0]?.id ?? null)

  const legacyOwner = children[0]?.id
  if (legacyOwner) {
    if (Object.keys(legacyMilestones).length) {
      milestones[legacyOwner] = { ...milestones[legacyOwner], ...legacyMilestones }
    }
    if (Object.keys(legacyPhotos).length) {
      photos[legacyOwner] = { ...photos[legacyOwner], ...legacyPhotos }
    }
  }

  return {
    children,
    activeIds,
    history,
    dailyOffers,
    todayPrefs,
    lastPlayedId,
    isPro: Boolean(proObj?.isPro),
    consent,
    outbox,
    tombstones,
    photos,
    milestones,
    journal: journal.filter((note) => children.some((child) => child.id === note.childId)),
    storageError: null
  }
}

const stateEntries = (snapshot: State, workspace: string): Array<[string, unknown]> => [
  [storageKey(CHILDREN_KEY, workspace), snapshot.children],
  [storageKey(ACTIVE_KEY, workspace), snapshot.activeIds],
  [storageKey(HISTORY_KEY, workspace), snapshot.history],
  [storageKey(DAILY_KEY, workspace), snapshot.dailyOffers],
  [storageKey(PREFS_KEY, workspace), snapshot.todayPrefs],
  [storageKey(LAST_PLAYED_KEY, workspace), snapshot.lastPlayedId],
  [storageKey(PRO_KEY, workspace), { isPro: snapshot.isPro }],
  [storageKey(CONSENT_KEY, workspace), snapshot.consent],
  [storageKey(OUTBOX_KEY, workspace), snapshot.outbox],
  [storageKey(TOMBSTONES_KEY, workspace), snapshot.tombstones],
  [storageKey(PHOTOS_KEY, workspace), snapshot.photos],
  [storageKey(MILESTONES_KEY, workspace), snapshot.milestones],
  [storageKey(JOURNAL_KEY, workspace), snapshot.journal]
]

const commit = (): void => {
  version += 1
  listeners.forEach((listener) => listener())
}

const schedulePersist = (): void => {
  const snapshot: State = {
    ...state,
    children: [...state.children],
    activeIds: [...state.activeIds],
    history: [...state.history],
    outbox: [...state.outbox],
    tombstones: [...state.tombstones],
    photos: { ...state.photos },
    milestones: { ...state.milestones }
  }
  const workspace = workspaceId
  const write = idbSetMany(stateEntries(snapshot, workspace))
  writePromise = writePromise
    .then(() => write)
    .catch(() => {
      if (!state.storageError) {
        state = { ...state, storageError: 'Penyimpanan perangkat gagal. Jangan tutup aplikasi sebelum menyimpan ulang.' }
        commit()
      }
    })
}

export const subscribe = (listener: () => void): (() => void) => {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

export const getVersion = (): number => version

export const getWorkspaceId = (): string => workspaceId

export const getStorageError = (): string | null => state.storageError

export const getOutbox = (): SyncOperation[] => state.outbox.map((operation) => ({ ...operation }))

export const getOutboxCount = (): number => state.outbox.length

export const getTombstones = (): ChildTombstone[] => state.tombstones.map((tombstone) => ({ ...tombstone }))

export const initStore = async (): Promise<void> => {
  if (loadPromise) return loadPromise
  loadPromise = (async () => {
    requestPersistentStorage()
    const loadingWorkspace = workspaceId
    const next = await readState(loadingWorkspace)
    if (workspaceId !== loadingWorkspace) return
    state = next
    schedulePersist()
    commit()
  })()
  try {
    await loadPromise
  } finally {
    loadPromise = null
  }
}

const initialStoreLoad = initStore().catch(() => {
  if (!state.storageError) {
    state = { ...state, storageError: 'Penyimpanan perangkat tidak dapat dibaca.' }
    commit()
  }
})

const storeLoadTimeout = new Promise<void>((resolve) => {
  const timer = setTimeout(resolve, 3000)
  const maybeTimer = timer as unknown as { unref?: () => void }
  maybeTimer.unref?.()
})

export const storeReady: Promise<void> = Promise.race([initialStoreLoad, storeLoadTimeout])

const clearWorkspaceStorage = async (workspace: string): Promise<void> => {
  if (workspace === LOCAL_WORKSPACE) {
    await idbDeleteKeys(STATE_KEYS)
    for (const key of [CHILD_KEY, HISTORY_KEY, DAILY_KEY, PREFS_KEY, LAST_PLAYED_KEY]) {
      try {
        localStorage.removeItem(key)
      } catch {}
    }
    return
  }
  await idbDeletePrefix(`hima:workspace:${workspace}:`)
}

const loadAfterClear = async (workspace: string): Promise<State> => readState(workspace)

export const setWorkspace = async (workspace: string): Promise<void> => {
  if (workspace === workspaceId) return
  await storeReady
  await flushStore()
  const next = await readState(workspace)
  workspaceId = workspace
  state = next
  commit()
}

export const resetStore = async (): Promise<void> => {
  await storeReady
  await flushStore()
  await clearWorkspaceStorage(workspaceId)
  try {
    sessionStorage.clear()
  } catch {}
  state = emptyState()
  commit()
}

export const clearWorkspace = async (workspace: string): Promise<void> => {
  await storeReady
  await flushStore()
  await clearWorkspaceStorage(workspace)
  if (workspace === workspaceId) {
    workspaceId = LOCAL_WORKSPACE
    state = await loadAfterClear(LOCAL_WORKSPACE)
  }
  commit()
}

export const clearAllData = async (): Promise<void> => {
  await storeReady
  await flushStore()
  await idbClear()
  const doomed: string[] = []
  for (let index = 0; index < localStorage.length; index += 1) {
    const key = localStorage.key(index)
    if (key?.startsWith('hima:')) doomed.push(key)
  }
  doomed.forEach((key) => localStorage.removeItem(key))
  try {
    sessionStorage.clear()
  } catch {}
  workspaceId = LOCAL_WORKSPACE
  state = emptyState()
  commit()
}

export const flushStore = async (): Promise<void> => {
  await writePromise
}

export const getConsent = (): { v: number; at: string } | null => state.consent

export const setConsent = (v: number = PRIVACY_VERSION): void => {
  const consent = { v, at: nowIso() }
  state = { ...state, consent }
  schedulePersist()
  commit()
}

export const getChildren = (): Child[] => state.children

export const getActiveIds = (): string[] => state.activeIds

export const getActiveChildren = (): Child[] => state.activeIds
  .map((id) => state.children.find((child) => child.id === id))
  .filter((child): child is Child => Boolean(child))

export const getChild = (): Child | null => getActiveChildren()[0] ?? null

const enqueue = (operation: SyncOperation): void => {
  state = { ...state, outbox: [...state.outbox, operation] }
  if (typeof window !== 'undefined') window.dispatchEvent(new Event('hima:sync-request'))
}

export const addChild = (input: { name: string; bucket: Bucket; birthDate?: string; defaultDuration?: string; items?: string[] }): Child => {
  const child: Child = {
    id: newChildId(),
    name: input.name,
    bucket: input.bucket,
    updatedAt: nowIso()
  }
  if (typeof input.birthDate === 'string') child.birthDate = input.birthDate
  if (typeof input.defaultDuration === 'string') child.defaultDuration = input.defaultDuration
  if (Array.isArray(input.items)) child.items = input.items
  const children = [...state.children, child]
  const activeIds = state.children.length === 0 ? [child.id] : state.activeIds
  state = { ...state, children, activeIds }
  enqueue({ id: newChildId(), type: 'upsert-child', child: { ...child }, updatedAt: child.updatedAt as string })
  schedulePersist()
  commit()
  return child
}

export const updateChild = (
  id: string,
  patch: { name?: string; bucket?: Bucket; birthDate?: string; defaultDuration?: string; items?: string[] }
): void => {
  const current = state.children.find((child) => child.id === id)
  if (!current) return
  const updatedAt = nowIso()
  const children = state.children.map((child) => {
    if (child.id !== id) return child
    const next: Child = { ...child }
    if (typeof patch.name === 'string' && patch.name.trim()) next.name = patch.name.trim()
    if (patch.bucket) next.bucket = patch.bucket
    if ('birthDate' in patch) {
      if (typeof patch.birthDate === 'string') next.birthDate = patch.birthDate
      else delete next.birthDate
    }
    if ('defaultDuration' in patch) {
      if (typeof patch.defaultDuration === 'string') next.defaultDuration = patch.defaultDuration
      else delete next.defaultDuration
    }
    if ('items' in patch) {
      if (Array.isArray(patch.items)) next.items = patch.items
      else delete next.items
    }
    next.updatedAt = updatedAt
    return next
  })
  const child = children.find((entry) => entry.id === id)
  if (!child) return
  state = { ...state, children }
  enqueue({ id: newChildId(), type: 'upsert-child', child: { ...child }, updatedAt })
  schedulePersist()
  commit()
}

export const setActiveIds = (ids: string[]): void => {
  const clean = ids.filter((id) => state.children.some((child) => child.id === id))
  if (!clean.length) return
  state = { ...state, activeIds: clean }
  schedulePersist()
  commit()
}

export const toggleActiveId = (id: string): void => {
  if (!state.children.some((child) => child.id === id)) return
  if (state.activeIds.includes(id)) {
    if (state.activeIds.length <= 1) return
    setActiveIds(state.activeIds.filter((value) => value !== id))
  } else {
    setActiveIds([...state.activeIds, id])
  }
}

export const removeChild = (id: string): void => {
  if (!state.children.some((child) => child.id === id)) return
  const children = state.children.filter((child) => child.id !== id)
  const history = state.history.filter((record) => record.childId !== id)
  let activeIds = state.activeIds.filter((value) => value !== id)
  if (!activeIds.length && children.length) activeIds = [children[0].id]
  const deletedAt = nowIso()
  const tombstones = [...state.tombstones.filter((tombstone) => tombstone.id !== id), { id, deletedAt }]
  const journal = state.journal.filter((note) => note.childId !== id)
  state = { ...state, children, activeIds, history, tombstones, journal }
  enqueue({ id: newChildId(), type: 'delete-child', childId: id, deletedAt })
  schedulePersist()
  commit()
}

export const getHistory = (): PlayRecord[] => state.history

export const getHistoryFor = (ids: string[]): PlayRecord[] => {
  const set = new Set(ids)
  return state.history.filter((record) => record.childId && set.has(record.childId))
}

export const addPlayRecord = (
  activityId: string,
  extras: { mood?: string; behaviors?: string[]; source?: 'ide' | 'manual' | 'bank'; category?: 'bermain' | 'belajar' | 'mandiri'; title?: string; note?: string } = {},
  childIds: string[] = getActiveIds()
): void => {
  const targets = [...new Set(childIds.length ? childIds : getActiveIds())]
  const createdAt = nowIso()
  let history = [...state.history]
  for (const childId of targets) {
    const record: PlayRecord = {
      id: newChildId(),
      createdAt,
      date: isoToday(),
      activityId,
      childId
    }
    if (typeof extras.mood === 'string') record.mood = extras.mood
    if (Array.isArray(extras.behaviors)) record.behaviors = extras.behaviors
    record.source = extras.source ?? 'ide'
    if (extras.category) record.category = extras.category
    if (typeof extras.title === 'string' && extras.title.trim()) record.title = extras.title.trim()
    if (typeof extras.note === 'string' && extras.note.trim()) record.note = extras.note.trim()
    history.push(record)
    enqueue({ id: newChildId(), type: 'append-history', record: { ...record } })
  }
  state = { ...state, history }
  schedulePersist()
  commit()
}

export const updatePlayRecordFeedback = (
  activityId: string,
  extras: { mood?: string; behaviors?: string[]; note?: string },
  childIds: string[] = getActiveIds()
): void => {
  const targets = new Set(childIds)
  const date = isoToday()
  const latestByChild = new Map<string, string>()
  for (let index = state.history.length - 1; index >= 0; index -= 1) {
    const record = state.history[index]
    if (record.activityId !== activityId || record.date !== date || !record.childId || !targets.has(record.childId)) continue
    if (!latestByChild.has(record.childId)) latestByChild.set(record.childId, record.id ?? recordSignature(record))
  }
  let changed = false
  const history = state.history.map((record) => {
    if (!record.childId || latestByChild.get(record.childId) !== (record.id ?? recordSignature(record))) return record
    const next: PlayRecord = { ...record }
    if (typeof extras.mood === 'string') next.mood = extras.mood
    if (Array.isArray(extras.behaviors) && extras.behaviors.length) next.behaviors = extras.behaviors
    if (typeof extras.note === 'string') {
      const trimmed = extras.note.trim()
      if (trimmed) next.note = trimmed
      else delete next.note
    }
    if (next.mood !== record.mood || JSON.stringify(next.behaviors) !== JSON.stringify(record.behaviors) || next.note !== record.note) {
      changed = true
      enqueue({ id: newChildId(), type: 'append-history', record: { ...next } })
    }
    return next
  })
  if (!changed) return
  state = { ...state, history }
  schedulePersist()
  commit()
}

export const getPlayedIdsLast7Days = (isoNow: string = isoToday(), ids: string[] = getActiveIds()): Set<string> => {
  const last7 = new Set<string>()
  const now = new Date(isoNow)
  for (let offset = 0; offset < 7; offset += 1) {
    last7.add(localIso(new Date(now.getTime() - offset * 86400000)))
  }
  const set = new Set(ids)
  return new Set(state.history.filter((record) => last7.has(record.date) && (!record.childId || set.has(record.childId))).map((record) => record.activityId))
}

export const getWeekDays = (isoNow: string = isoToday()): { dayName: string; iso: string }[] => {
  const [year, month, day] = isoNow.split('-').map(Number)
  const ref = new Date(year, month - 1, day)
  const dayOfWeek = (ref.getDay() + 6) % 7
  const monday = new Date(year, month - 1, day - dayOfWeek)
  const days = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']
  return days.map((dayName, index) => {
    const current = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + index)
    const currentYear = current.getFullYear()
    const currentMonth = String(current.getMonth() + 1).padStart(2, '0')
    const currentDay = String(current.getDate()).padStart(2, '0')
    return { dayName, iso: `${currentYear}-${currentMonth}-${currentDay}` }
  })
}

export const getWeeklyPlayRecords = (isoNow: string = isoToday(), ids: string[] = getActiveIds()): PlayRecord[] => {
  const weekSet = new Set(getWeekDays(isoNow).map((day) => day.iso))
  const set = new Set(ids)
  return state.history.filter((record) => weekSet.has(record.date) && (!record.childId || set.has(record.childId)))
}

export const getMonthlyPlayRecords = (isoNow: string = isoToday(), ids: string[] = getActiveIds()): PlayRecord[] => {
  const set = new Set(ids)
  return state.history.filter((record) => record.date.startsWith(isoNow.slice(0, 7)) && (!record.childId || set.has(record.childId)))
}

export const getMonthlyPlayDates = (isoNow: string = isoToday(), ids: string[] = getActiveIds()): Set<string> =>
  new Set(getMonthlyPlayRecords(isoNow, ids).map((record) => record.date))

export const getPlayRecordsByDate = (date: string, ids: string[] = getActiveIds()): PlayRecord[] => {
  const set = new Set(ids)
  return state.history.filter((record) => record.date === date && (!record.childId || set.has(record.childId)))
}

export const getPlayedActivityIdsByDate = (date: string, ids: string[] = getActiveIds()): Set<string> =>
  new Set(getPlayRecordsByDate(date, ids).map((record) => record.activityId))

export const getPlayedDatesInRange = (startIso: string, endIso: string, ids: string[] = getActiveIds()): Set<string> => {
  const set = new Set(ids)
  return new Set(
    state.history
      .filter((record) => record.date >= startIso && record.date <= endIso && (!record.childId || set.has(record.childId)))
      .map((record) => record.date)
  )
}

export const getDailyOffers = (isoNow: string = isoToday()): string[] => state.dailyOffers[isoNow] ?? []

export const pushDailyOffer = (isoNow: string, activityId: string): void => {
  const dailyOffers = {
    ...state.dailyOffers,
    [isoNow]: [...new Set([...(state.dailyOffers[isoNow] ?? []), activityId])]
  }
  state = { ...state, dailyOffers }
  schedulePersist()
  commit()
}

export const getTodayPrefs = (isoNow: string = isoToday()): TodayPrefs | null => state.todayPrefs[isoNow] ?? null

export const setTodayPrefs = (isoNow: string, prefs: TodayPrefs | null): void => {
  const todayPrefs = { ...state.todayPrefs }
  if (prefs === null) delete todayPrefs[isoNow]
  else todayPrefs[isoNow] = prefs
  state = { ...state, todayPrefs }
  schedulePersist()
  commit()
}

export const getLastPlayedId = (): string | null => state.lastPlayedId

export const setLastPlayedId = (id: string): void => {
  state = { ...state, lastPlayedId: id }
  schedulePersist()
  commit()
}

export const getDayPhoto = (childId: string, date: string): DayPhoto | null => state.photos[childId]?.[date] ?? null

export const getDayPhotos = (childId: string): Record<string, DayPhoto> => ({ ...(state.photos[childId] ?? {}) })

const PHOTO_RETENTION_DAYS = 90

const prunePhotos = (photos: Record<string, Record<string, DayPhoto>>, isoNow: string): Record<string, Record<string, DayPhoto>> => {
  const cutoff = localIso(new Date(new Date(isoNow).getTime() - PHOTO_RETENTION_DAYS * 86400000))
  const out: Record<string, Record<string, DayPhoto>> = {}
  for (const [childId, byDate] of Object.entries(photos)) {
    const kept: Record<string, DayPhoto> = {}
    for (const [date, photo] of Object.entries(byDate)) {
      if (date >= cutoff) kept[date] = photo
    }
    out[childId] = kept
  }
  return out
}

export const setDayPhoto = (childId: string, date: string, patch: { dataUrl?: string; caption?: string }): void => {
  if (patch.dataUrl !== undefined && !patch.dataUrl.startsWith('data:image/')) {
    throw new Error('Format foto tidak didukung.')
  }
  const prev = state.photos[childId]?.[date]
  const dataUrl = patch.dataUrl ?? prev?.dataUrl
  if (!dataUrl) throw new Error('Foto belum ada.')
  const caption = (patch.caption !== undefined ? patch.caption : prev?.caption ?? '').trim().slice(0, 140)
  const next: DayPhoto = { dataUrl, updatedAt: nowIso() }
  if (caption) next.caption = caption
  const scoped: Record<string, Record<string, DayPhoto>> = {
    ...state.photos,
    [childId]: { ...state.photos[childId], [date]: next }
  }
  state = { ...state, photos: prunePhotos(scoped, isoToday()) }
  schedulePersist()
  commit()
}

export const deleteDayPhoto = (childId: string, date: string): void => {
  if (!state.photos[childId]?.[date]) return
  const byDate = { ...state.photos[childId] }
  delete byDate[date]
  state = { ...state, photos: { ...state.photos, [childId]: byDate } }
  schedulePersist()
  commit()
}

export const getMilestoneChecks = (childId: string): Record<string, string> => ({ ...state.milestones[childId] })

export const setMilestoneCheck = (childId: string, id: string, done: boolean): void => {
  const scoped = { ...state.milestones[childId] }
  if (done) scoped[id] = isoToday()
  else delete scoped[id]
  state = { ...state, milestones: { ...state.milestones, [childId]: scoped } }
  schedulePersist()
  commit()
}

const NOTE_MAX_LENGTH = 300

export const getJournalNotes = (childId: string): JournalNote[] =>
  state.journal
    .filter((note) => note.childId === childId)
    .sort((a, b) => (a.date === b.date ? b.createdAt.localeCompare(a.createdAt) : b.date.localeCompare(a.date)))

export const addJournalNote = (childId: string, text: string, date: string = isoToday()): JournalNote | null => {
  const trimmed = text.trim().slice(0, NOTE_MAX_LENGTH)
  if (!trimmed || !childId) return null
  const note: JournalNote = { id: newChildId(), childId, date, text: trimmed, createdAt: nowIso() }
  state = { ...state, journal: [...state.journal, note] }
  schedulePersist()
  commit()
  return note
}

export const deleteJournalNote = (childId: string, id: string): void => {
  if (!state.journal.some((note) => note.id === id && note.childId === childId)) return
  state = { ...state, journal: state.journal.filter((note) => note.id !== id || note.childId !== childId) }
  schedulePersist()
  commit()
}

export const getIsPro = (): boolean => state.isPro
export const setProStatus = (isPro: boolean): void => {
  state = { ...state, isPro }
  if (isPro) enqueue({ id: newChildId(), type: 'set-pro', isPro: true })
  schedulePersist()
  commit()
}

export const acknowledgeSyncOperation = (id: string): void => {
  if (!state.outbox.some((operation) => operation.id === id)) return
  state = { ...state, outbox: state.outbox.filter((operation) => operation.id !== id) }
  schedulePersist()
  commit()
}

export const getWorkspaceDataAvailable = async (workspace: string): Promise<boolean> => {
  const data = await readState(workspace)
  return data.children.length > 0 || data.history.length > 0
}

export const getLocalDataAvailable = async (): Promise<boolean> => getWorkspaceDataAvailable(LOCAL_WORKSPACE)

export const importLocalData = async (targetWorkspace?: string): Promise<boolean> => {
  const local = await readState(LOCAL_WORKSPACE)
  if (!local.children.length && !local.history.length) return false
  if (workspaceId === LOCAL_WORKSPACE) {
    if (!targetWorkspace) return false
    await setWorkspace(targetWorkspace)
  } else if (targetWorkspace && targetWorkspace !== workspaceId) {
    await setWorkspace(targetWorkspace)
  }
  const now = nowIso()
  const childMap = new Map(state.children.map((child) => [child.id, child]))
  const outbox = [...state.outbox]
  for (const child of local.children) {
    const candidate = { ...child, updatedAt: child.updatedAt || now }
    const current = childMap.get(child.id)
    if (!current || timestamp(candidate.updatedAt) >= timestamp(current.updatedAt)) {
      childMap.set(child.id, candidate)
      outbox.push({ id: newChildId(), type: 'upsert-child', child: { ...candidate }, updatedAt: candidate.updatedAt as string })
    }
  }
  const historyMap = new Map(state.history.map((record) => [record.id ?? recordSignature(record), record]))
  for (const record of local.history) {
    const normalized = normalizeRecord(record, historyMap.size)
    const key = normalized.id ?? recordSignature(normalized)
    if (!historyMap.has(key)) {
      historyMap.set(key, normalized)
      outbox.push({ id: newChildId(), type: 'append-history', record: { ...normalized } })
    }
  }
  const children = [...childMap.values()]
  const history = [...historyMap.values()]
  const activeIds = state.activeIds.filter((id) => children.some((child) => child.id === id))
  if (!activeIds.length && children.length) activeIds.push(children[0].id)
  const hadPro = state.isPro
  const isPro = state.isPro || local.isPro
  state = {
    ...state,
    children,
    history,
    activeIds,
    dailyOffers: { ...local.dailyOffers, ...state.dailyOffers },
    todayPrefs: { ...local.todayPrefs, ...state.todayPrefs },
    isPro,
    consent: state.consent ?? local.consent,
    outbox
  }
  if (local.isPro && !hadPro) enqueue({ id: newChildId(), type: 'set-pro', isPro: true })
  schedulePersist()
  await flushStore()
  await clearWorkspaceStorage(LOCAL_WORKSPACE)
  commit()
  return true
}

export const replaceLocalFromCloud = (cloudData: CloudData): void => {
  const childMap = new Map(state.children.map((child) => [child.id, child]))
  const tombstoneMap = new Map(state.tombstones.map((tombstone) => [tombstone.id, tombstone]))
  for (const tombstone of cloudData.tombstones ?? []) {
    if (!isTombstone(tombstone)) continue
    const current = childMap.get(tombstone.id)
    if (!current || timestamp(current.updatedAt) <= timestamp(tombstone.deletedAt)) {
      childMap.delete(tombstone.id)
      tombstoneMap.set(tombstone.id, tombstone)
    }
  }
  for (const child of cloudData.children ?? []) {
    if (!isChild(child)) continue
    const tombstone = tombstoneMap.get(child.id)
    if (tombstone && timestamp(child.updatedAt) <= timestamp(tombstone.deletedAt)) continue
    const current = childMap.get(child.id)
    if (!current || timestamp(child.updatedAt) > timestamp(current.updatedAt)) {
      childMap.set(child.id, child)
      tombstoneMap.delete(child.id)
    }
  }
  const historyMap = new Map(state.history.map((record) => [record.id ?? recordSignature(record), record]))
  const localSignatures = new Set(state.history.map(recordSignature))
  for (const value of cloudData.history ?? []) {
    if (!isPlayRecord(value)) continue
    const record = normalizeRecord(value, historyMap.size)
    const legacyId = !value.id || value.id.startsWith(`${record.date}-${record.activityId}-`) || value.id.startsWith('legacy-')
    if (legacyId && localSignatures.has(recordSignature(record))) continue
    const key = record.id ?? recordSignature(record)
    if (!historyMap.has(key)) {
      historyMap.set(key, record)
      localSignatures.add(recordSignature(record))
    }
  }
  const children = [...childMap.values()].filter((child) => !tombstoneMap.has(child.id) || timestamp(child.updatedAt) > timestamp(tombstoneMap.get(child.id)?.deletedAt))
  const childIds = new Set(children.map((child) => child.id))
  const history = [...historyMap.values()].filter((record) => !record.childId || !tombstoneMap.has(record.childId) || childIds.has(record.childId))
  const activeIds = state.activeIds.filter((id) => children.some((child) => child.id === id))
  if (!activeIds.length && children.length) activeIds.push(children[0].id)
  state = {
    ...state,
    children,
    history,
    activeIds,
    tombstones: [...tombstoneMap.values()],
    isPro: state.isPro || cloudData.isPro === true
  }
  schedulePersist()
  commit()
}
