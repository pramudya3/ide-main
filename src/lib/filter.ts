import type { Activity, Bucket } from './types'
import { categoryFor, type Category } from '../data/activities'

export const matchMaterial = (activity: Activity, material: string): boolean => {
  if (!material) return true
  if (material === 'none') return activity.materials.length === 0
  const q = material.toLowerCase()
  return activity.materials.some((m) => m.toLowerCase().includes(q))
}

interface FilterOpts {
  searchQuery?: string
  bucket?: Bucket | ''
  duration?: number
  maxDuration?: number
  energy?: string
  skill?: string
  material?: string
  category?: Category
}

export const filterActivities = (activities: Activity[], { searchQuery, bucket, duration, maxDuration, energy, skill, material, category }: FilterOpts = {}): Activity[] => {
  const query = searchQuery?.trim().toLowerCase()
  return activities.filter((a) => {
    if (category && categoryFor(a) !== category) return false
    if (bucket && !a.ageBuckets.includes(bucket)) return false
    if (duration && a.durationMin !== duration) return false
    if (maxDuration && a.durationMin > maxDuration) return false
    if (energy && a.energy !== energy) return false
    if (skill && !a.skills.includes(skill)) return false
    if (material && !matchMaterial(a, material)) return false
    if (query) {
      const matchTitle = a.title.toLowerCase().includes(query)
      const matchMat = a.materials.some((m) => m.toLowerCase().includes(query))
      const matchSkill = a.skills.some((s) => s.toLowerCase().includes(query))
      const matchSteps = a.steps.some((st) => st.toLowerCase().includes(query))
      if (!matchTitle && !matchMat && !matchSkill && !matchSteps) return false
    }
    return true
  })
}
