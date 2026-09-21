import { ACTIVITIES, SKILL_META } from '../data/activities'
import type { PlayRecord } from './types'

interface SkillCount {
  key: string
  label: string
  count: number
}

export const countSkillPlays = (records: Pick<PlayRecord, 'activityId'>[]): SkillCount[] => {
  const counts: Record<string, number> = {}
  records.forEach((r) => {
    const activity = ACTIVITIES.find((a) => a.id === r.activityId)
    activity?.skills.forEach((s) => { counts[s] = (counts[s] ?? 0) + 1 })
  })
  return Object.entries(counts)
    .map(([key, count]) => ({ key, label: SKILL_META[key]?.label ?? key, count }))
    .sort((a, b) => b.count - a.count)
}
