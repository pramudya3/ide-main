import type { Activity, Bucket } from './types'
import { ACTIVITIES, categoryFor, type Category } from '../data/activities'
import { BANK_ACTIVITIES, type BankActivity } from '../data/bankActivities'

const BANK_MATERIALS: Record<BankActivity['category'], string[]> = {
  belajar: ['buku', 'gambar'],
  mandiri: ['benda', 'perawatan']
}

const toActivity = (bank: BankActivity): Activity => ({
  id: bank.id,
  title: bank.title,
  ageBuckets: bank.buckets,
  durationMin: 5,
  energy: 'calm',
  location: 'indoor',
  materials: BANK_MATERIALS[bank.category],
  prep: 'none',
  steps: bank.steps?.length ? bank.steps : [bank.guide],
  parentScript: bank.script ?? [],
  skills: [bank.category === 'belajar' ? 'bahasa' : 'kemandirian'],
  ifNotInterested: [],
  variation: ''
})

const bankAsActivities: Activity[] = BANK_ACTIVITIES.map(toActivity)

const categoryOverrides = new Map<string, Category>(
  BANK_ACTIVITIES.map((bank) => [bank.id, bank.category])
)

export const libraryCategoryOf = (activity: Activity): Category =>
  categoryOverrides.get(activity.id) ?? categoryFor(activity)

export const allLibraryActivities = (): Activity[] => [...ACTIVITIES, ...bankAsActivities]

export const libraryCategoryCounts = (): Record<Category, number> => {
  const counts = { bermain: 0, belajar: 0, mandiri: 0 } as Record<Category, number>
  for (const activity of allLibraryActivities()) counts[libraryCategoryOf(activity)] += 1
  return counts
}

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
    if (category && libraryCategoryOf(a) !== category) return false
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
