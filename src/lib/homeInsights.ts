import { countSkillPlays } from './skillStats'
import { weekOf } from './journal'
import type { Activity } from './types'
import type { PlayRecord } from './types'

export const TIP_SET = [
  'Cukup 1–3 aktivitas sehari, sesuai suasana dan kondisi si kecil.',
  'Ulangi permainan yang disukai. Pengulangan yang sama justru membuat si kecil lebih nyaman.',
  'Catat satu hal kecil saja setiap hari — itu yang paling berguna untuk dilihat kembali.',
  'Kalau si kecil tidak tertarik, tidak apa-apa. Hari lain masih banyak.'
]

export const tipsFor = (childId: string, iso: string): string => {
  let seed = 0
  const key = `${childId}|${iso}`
  for (let index = 0; index < key.length; index += 1) seed = (seed * 31 + key.charCodeAt(index)) % 9973
  return TIP_SET[seed % TIP_SET.length]
}

export const weekIsoSet = (isoNow: string): Set<string> => new Set(weekOf(isoNow).map((day) => day.iso))

export const recordsInWeek = (records: PlayRecord[], isoNow: string): PlayRecord[] => {
  const inWeek = weekIsoSet(isoNow)
  return records.filter((record) => inWeek.has(record.date))
}

export interface FavoriteItem {
  activityId: string
  count: number
}

export const favoriteList = (records: PlayRecord[], limit = 3): FavoriteItem[] => {
  const counts = new Map<string, number>()
  for (const record of records) {
    counts.set(record.activityId, (counts.get(record.activityId) ?? 0) + 1)
  }
  return [...counts.entries()]
    .map(([activityId, count]) => ({ activityId, count }))
    .sort((a, b) => b.count - a.count || a.activityId.localeCompare(b.activityId))
    .slice(0, limit)
}

export const weeklySkills = (records: PlayRecord[], isoNow: string, limit = 5) =>
  countSkillPlays(recordsInWeek(records, isoNow)).slice(0, limit)

export const leastPlayedSkill = (pool: Pick<Activity, 'skills'>[], counts: Record<string, number>): string | null => {
  const order: string[] = []
  for (const activity of pool) {
    for (const skill of activity.skills) {
      if (!order.includes(skill)) order.push(skill)
    }
  }
  if (!order.length) return null
  let best = order[0]
  let bestCount = counts[best] ?? 0
  for (const skill of order.slice(1)) {
    const count = counts[skill] ?? 0
    if (count < bestCount) {
      best = skill
      bestCount = count
    }
  }
  return best
}

export const suggestBalanced = <T extends Pick<Activity, 'id' | 'skills'>>(
  pool: T[],
  excludeIds: Set<string>,
  counts: Record<string, number>
): T | null => {
  if (!pool.length) return null
  const skill = leastPlayedSkill(pool, counts)
  const fresh = pool.filter((a) => !excludeIds.has(a.id))
  const candidates = fresh.length ? fresh : pool
  if (skill) {
    const withSkill = candidates.filter((a) => a.skills.includes(skill))
    if (withSkill.length) return withSkill[0]
  }
  return candidates[0] ?? null
}
