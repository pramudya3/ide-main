import { ACTIVITIES, SKILL_META } from '../data/activities'

export const countSkillPlays = (records) => {
  const counts = {}
  records.forEach((r) => {
    const activity = ACTIVITIES.find((a) => a.id === r.activityId)
    activity?.skills.forEach((s) => { counts[s] = (counts[s] ?? 0) + 1 })
  })
  return Object.entries(counts)
    .map(([key, count]) => ({ key, label: SKILL_META[key]?.label ?? key, count }))
    .sort((a, b) => b.count - a.count)
}