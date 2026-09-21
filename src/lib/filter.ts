import type { Activity, Bucket } from './types'

export const matchMaterial = (activity: Activity, material: string): boolean => {
  if (!material) return true
  if (material === 'none') return activity.materials.length === 0
  const q = material.toLowerCase()
  return activity.materials.some((m) => m.toLowerCase().includes(q))
}

interface FilterOpts {
  bucket?: Bucket | ''
  maxDuration?: number
  energy?: string
  skill?: string
  material?: string
}

export const filterActivities = (activities: Activity[], { bucket, maxDuration, energy, skill, material }: FilterOpts = {}): Activity[] =>
  activities.filter((a) => {
    if (bucket && !a.ageBuckets.includes(bucket)) return false
    if (maxDuration && a.durationMin > maxDuration) return false
    if (energy && a.energy !== energy) return false
    if (skill && !a.skills.includes(skill)) return false
    if (material && !matchMaterial(a, material)) return false
    return true
  })
