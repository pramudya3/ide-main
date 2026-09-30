import type { Activity, PlayDefaults, TodayPrefs } from './types'
import { CATEGORIES, categoryFor, timeOfDayFor } from '../data/activities'
import type { Category } from '../data/activities'
import type { BankActivity } from '../data/bankActivities'
import { matchMaterial } from './filter'

export const hashStr = (input: string): number => {
  let h = 2166136261
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return (h >>> 0) % 4294967295
}

const preferEasySort = (pool: Activity[]): Activity[] =>
  [...pool].sort((a, b) => (a.prep === 'none' ? -1 : 1) - (b.prep === 'none' ? -1 : 1) || a.durationMin - b.durationMin)

interface RecommendOpts {
  pool: Activity[]
  playedIds?: Set<string>
  offeredIds?: string[]
  isoNow: string
  preferEasy?: boolean
}

export const dailyRecommendation = ({ pool, playedIds = new Set(), offeredIds = [], isoNow, preferEasy = true }: RecommendOpts): Activity | null => {
  if (!pool.length) return null
  let candidates = pool.filter((a) => !playedIds.has(a.id) && !offeredIds.includes(a.id))
  if (!candidates.length) {
    candidates = pool.filter((a) => !offeredIds.includes(a.id))
  }
  if (!candidates.length) {
    candidates = pool
  }
  const sorted = preferEasy ? preferEasySort(candidates) : candidates
  const idx = hashStr(`${isoNow}|${sorted.length}`) % sorted.length
  return sorted[idx]
}

interface DailyListOpts extends RecommendOpts {
  activeKey?: string
  count?: number
}

export const dailyList = ({ pool, playedIds = new Set(), offeredIds = [], isoNow, activeKey = '', count = 5, preferEasy = true }: DailyListOpts): Activity[] => {
  if (!pool.length || count <= 0) return []
  const sorted = preferEasy ? preferEasySort(pool) : [...pool]
  const offset = hashStr(`${activeKey}|${isoNow}`) % sorted.length
  const rotated = [...sorted.slice(offset), ...sorted.slice(0, offset)]
  const fresh = rotated.filter((a) => !playedIds.has(a.id) && !offeredIds.includes(a.id))
  const seen = new Set<string>()
  const out: Activity[] = []
  for (const a of fresh) {
    if (out.length >= count) break
    if (!seen.has(a.id)) {
      seen.add(a.id)
      out.push(a)
    }
  }
  if (out.length < count) {
    for (const a of rotated) {
      if (out.length >= count) break
      if (!seen.has(a.id) && !offeredIds.includes(a.id)) {
        seen.add(a.id)
        out.push(a)
      }
    }
  }
  if (out.length < count) {
    for (const a of rotated) {
      if (out.length >= count) break
      if (!seen.has(a.id)) {
        seen.add(a.id)
        out.push(a)
      }
    }
  }
  return out
}

export type CircadianSlotKey = 'pagi' | 'siang_sore' | 'malam'

interface DailyTopOpts extends RecommendOpts {
  activeKey?: string
  slotKey?: CircadianSlotKey
}

export const dailyTopByCategory = ({ pool, playedIds = new Set(), offeredIds = [], isoNow, activeKey = '', slotKey, preferEasy = true }: DailyTopOpts): Record<Category, Activity | null> => {
  const out = {} as Record<Category, Activity | null>
  for (const category of CATEGORIES) {
    let sub = pool.filter((a) => categoryFor(a) === category)
    if (slotKey) {
      sub = [...sub].sort((a, b) => {
        const aMatch = timeOfDayFor(a) === slotKey ? 0 : 1
        const bMatch = timeOfDayFor(b) === slotKey ? 0 : 1
        return aMatch - bMatch
      })
    }
    const keyWithSlot = slotKey ? `${activeKey}|${category}|${slotKey}` : `${activeKey}|${category}`
    out[category] = dailyList({ pool: sub, playedIds, offeredIds, isoNow, activeKey: keyWithSlot, count: 1, preferEasy })[0] ?? null
  }
  return out
}

export const circadianSlotForHour = (hour: number): CircadianSlotKey => {
  if (hour < 12) return 'pagi'
  if (hour < 18) return 'siang_sore'
  return 'malam'
}

export const CIRCADIAN_SLOT_META = {
  pagi: {
    label: 'Pagi',
    time: 'Direkomendasikan pagi',
    category: 'belajar' as const,
    focus: 'Belajar',
    badge: 'Direkomendasikan pagi · Belajar'
  },
  siang_sore: {
    label: 'Siang/Sore',
    time: 'Direkomendasikan siang/sore',
    category: 'bermain' as const,
    focus: 'Bermain',
    badge: 'Direkomendasikan siang/sore · Bermain'
  },
  malam: {
    label: 'Malam',
    time: 'Direkomendasikan malam',
    category: 'mandiri' as const,
    focus: 'Kemandirian',
    badge: 'Direkomendasikan malam · Kemandirian'
  }
} as const

interface NextAlternativeOpts extends RecommendOpts {
  currentId: string | undefined
}

export const dailyBankTop = ({
  pool,
  playedIds = new Set(),
  isoNow,
  activeKey = ''
}: {
  pool: BankActivity[]
  playedIds?: Set<string>
  isoNow: string
  activeKey?: string
}): BankActivity | null => {
  if (!pool.length) return null
  const offset = hashStr(`${activeKey}|${isoNow}`) % pool.length
  const rotated = [...pool.slice(offset), ...pool.slice(0, offset)]
  return rotated.find((a) => !playedIds.has(a.id)) ?? rotated[0] ?? null
}

export const nextAlternative = ({ pool, playedIds = new Set(), offeredIds = [], isoNow, currentId }: NextAlternativeOpts): Activity | null => {
  const notCurrent = pool.filter((a) => a.id !== currentId)
  if (!notCurrent.length) return null
  let options = notCurrent.filter((a) => !playedIds.has(a.id) && !offeredIds.includes(a.id))
  if (!options.length) options = notCurrent.filter((a) => !offeredIds.includes(a.id))
  if (!options.length) options = notCurrent
  const idx = hashStr(`${isoNow}|${currentId}|${options.length}`) % options.length
  return options[idx]
}

const energyFor = (prefs: TodayPrefs): string | null => {
  const mood = prefs.mood
  if (mood === 'ceria') return 'active'
  if (mood === 'santai') return 'chill'
  if (mood === 'ngantuk' || mood === 'rewel') return 'calm'
  return null
}

export const filterByPrefs = (pool: Activity[], prefs: TodayPrefs = {}): Activity[] => {
  if (!pool.length) return []
  const byPref = prefs.preference === 'tenang' ? (a: Activity) => a.energy === 'calm' || a.energy === 'chill'
    : prefs.preference === 'aktif' ? (a: Activity) => a.energy === 'active' || a.energy === 'chill'
    : null
  const moodEnergy = energyFor(prefs)
  const byMood = moodEnergy ? (a: Activity) => a.energy === moodEnergy : null
  const byDur = prefs.duration && prefs.duration !== 'bebas'
    ? (a: Activity) => a.durationMin <= Number(prefs.duration)
    : null
  const byLoc = prefs.location && prefs.location !== 'bebas'
    ? (a: Activity) => a.location === (prefs.location === 'luar' ? 'outdoor' : 'indoor')
    : null
  const predicates = [byPref, byMood, byDur, byLoc].filter((f): f is (a: Activity) => boolean => f !== null)
  for (let k = 0; k <= predicates.length; k++) {
    const attempt = pool.filter((a) => predicates.slice(k).every((f) => f(a)))
    if (attempt.length) return attempt
  }
  return pool
}

interface QuickPlayOpts {
  pool: Activity[]
  duration?: string
  condition?: string
  material?: string
  seed?: number
}

export const quickPlayPicker = ({ pool, duration, condition, material, seed = Date.now() }: QuickPlayOpts): Activity | null => {
  if (!pool.length) return null

  const condEnergy = condition === 'aktif' ? 'active'
    : condition === 'santai' ? 'chill'
    : condition === 'bosan' ? 'active'
    : null

  const byDur = duration ? (a: Activity) => a.durationMin <= Number(duration) : null
  const byCond = condEnergy ? (a: Activity) => a.energy === condEnergy || a.energy === 'chill' : null
  const byMat = material === 'none'
    ? (a: Activity) => a.materials.length === 0
    : material
      ? (a: Activity) => a.materials.some((m) => m.toLowerCase().includes((material as string).toLowerCase()))
      : null

  const predicates = [byMat, byDur, byCond].filter((f): f is (a: Activity) => boolean => f !== null)
  let candidates = pool

  for (let k = 0; k <= predicates.length; k++) {
    const subset = pool.filter((a) => predicates.slice(k).every((fn) => fn(a)))
    if (subset.length) {
      candidates = subset
      break
    }
  }

  const sorted = preferEasySort(candidates)
  const idx = hashStr(String(seed)) % sorted.length
  return sorted[idx]
}

export const jointPool = (pools: Activity[][]): { pool: Activity[]; relaxed: boolean } => {
  if (!pools.length) return { pool: [], relaxed: false }
  const [first, ...rest] = pools
  const inter = first.filter((a) => rest.every((p) => p.some((b) => b.id === a.id)))
  if (inter.length) return { pool: inter, relaxed: false }
  const seen = new Set<string>()
  const union = pools.flat().filter((a) => (seen.has(a.id) ? false : (seen.add(a.id), true)))
  return { pool: union, relaxed: union.length > 0 }
}

export const applyDefaults = (pool: Activity[], defaults: PlayDefaults): { pool: Activity[]; constrained: boolean } => {
  if (!pool.length) return { pool, constrained: false }
  let out = pool
  const max = defaults.duration && defaults.duration !== 'bebas' ? Number(defaults.duration) : null
  if (max) {
    const attempt = out.filter((a) => a.durationMin <= max)
    if (attempt.length) out = attempt
  }
  const items = (defaults.items ?? []).filter((i) => i && i !== 'none')
  const onlyNone = (defaults.items ?? []).length > 0 && items.length === 0
  if (onlyNone) {
    const attempt = out.filter((a) => a.materials.length === 0)
    if (attempt.length) out = attempt
  } else if (items.length) {
    const attempt = out.filter((a) => a.materials.length === 0 || a.materials.every((m) => items.some((s) => matchMaterial({ materials: [m] } as Activity, s))))
    if (attempt.length) out = attempt
  }
  return { pool: out, constrained: out.length < pool.length }
}
