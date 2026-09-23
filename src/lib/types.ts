export type Bucket = '6-9' | '9-12' | '12-18' | '18-24' | '24-36' | '36-48' | '48-60'

export interface Child {
  id: string
  name: string
  bucket: Bucket
  birthDate?: string
  defaultDuration?: string
  items?: string[]
}

export interface PlayDefaults {
  duration?: string
  items?: string[]
}

export type Energy = 'calm' | 'chill' | 'active'

export type Location = 'indoor' | 'outdoor'

export interface Activity {
  id: string
  title: string
  ageBuckets: Bucket[]
  durationMin: number
  energy: Energy
  location: Location
  materials: string[]
  prep: string
  steps: string[]
  parentScript: string[]
  skills: string[]
  ifNotInterested: string[]
  variation: string
}

export interface PlayRecord {
  date: string
  activityId: string
  childId?: string
  mood?: string
  behaviors?: string[]
}

export interface TodayPrefs {
  mood?: string
  duration?: string
  location?: string
  preference?: string
}

export type RouteName = 'home' | 'progress' | 'profil' | 'onboarding' | 'library' | 'activity' | 'selesai' | 'privasi' | 'syarat'

export interface Route {
  name: RouteName
  id?: string
}
