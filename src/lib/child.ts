import type { Bucket } from './types'

export const BUCKETS: Bucket[] = ['6-9', '9-12', '12-18', '18-24']

export const bucketLabel = (bucket: Bucket): string => `${bucket.replace('-', '–')} bulan`

export const newChildId = (): string => {
  try {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID()
  } catch {
  }
  return `c${Date.now().toString(36)}${Math.floor(Math.random() * 1e6).toString(36)}`
}
