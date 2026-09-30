export type Bucket = '6-9' | '9-12' | '12-18' | '18-24' | '24-36' | '36-48' | '48-60'

export interface Child {
  id: string
  name: string
  bucket: Bucket
  birthDate?: string
  defaultDuration?: string
  items?: string[]
  updatedAt?: string
}

export interface PlayDefaults {
  duration?: string
  items?: string[]
}

export type Energy = 'calm' | 'chill' | 'active'

export type Location = 'indoor' | 'outdoor'

export type TimeOfDay = 'pagi' | 'siang_sore' | 'malam' | 'kapan_saja'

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
  timeOfDay?: TimeOfDay
}

export interface PlayRecord {
  id?: string
  createdAt?: string
  date: string
  activityId: string
  childId?: string
  mood?: string
  behaviors?: string[]
  source?: 'ide' | 'manual' | 'bank'
  category?: 'bermain' | 'belajar' | 'mandiri'
  title?: string
  note?: string
}

export interface DayPhoto {
  dataUrl: string
  caption?: string
  updatedAt: string
}

export interface JournalNote {
  id: string
  childId: string
  date: string
  text: string
  createdAt: string
}

export interface ChildTombstone {
  id: string
  deletedAt: string
}

export interface CloudData {
  children?: Child[]
  history?: PlayRecord[]
  tombstones?: ChildTombstone[]
  isPro?: boolean
}

export type SyncOperation =
  | { id: string; type: 'upsert-child'; child: Child; updatedAt: string }
  | { id: string; type: 'delete-child'; childId: string; deletedAt: string }
  | { id: string; type: 'append-history'; record: PlayRecord }
  | { id: string; type: 'set-pro'; isPro: true }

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
