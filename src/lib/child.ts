import type { Bucket } from './types'

export const BUCKETS: Bucket[] = ['6-9', '9-12', '12-18', '18-24']

export const bucketLabel = (bucket: Bucket): string => `${bucket.replace('-', '–')} bulan`
