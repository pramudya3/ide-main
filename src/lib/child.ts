import type { Bucket, Child } from './types'

export const BUCKETS: Bucket[] = ['6-9', '9-12', '12-18', '18-24', '24-36', '36-48', '48-60']

export const bucketLabel = (bucket: Bucket): string => {
  if (bucket === '24-36') return '2–3 tahun'
  if (bucket === '36-48') return '3–4 tahun'
  if (bucket === '48-60') return '4–5 tahun'
  return `${bucket.replace('-', '–')} bulan`
}

export const localIso = (d: Date): string =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

export const isoToday = (): string => localIso(new Date())

export const monthsBetween = (birthISO: string, nowISO: string): number => {
  const [by, bm, bd] = birthISO.split('-').map(Number)
  const [ny, nm, nd] = nowISO.split('-').map(Number)
  let months = (ny - by) * 12 + (nm - bm)
  if (nd < bd) months -= 1
  return months
}

export const bucketForMonths = (months: number): Bucket | null => {
  if (months < 0) return null
  if (months < 9) return '6-9'
  if (months < 12) return '9-12'
  if (months < 18) return '12-18'
  if (months < 24) return '18-24'
  if (months < 36) return '24-36'
  if (months < 48) return '36-48'
  return '48-60'
}

export const childBucket = (child?: Child | null, nowISO?: string): Bucket | null => {
  if (!child) return null
  if (child.birthDate && nowISO) return bucketForMonths(monthsBetween(child.birthDate, nowISO))
  return child.bucket ?? null
}

export const birthDateRange = (nowISO: string): { min: string; max: string } => {
  const [y, m, d] = nowISO.split('-').map(Number)
  const pad = (n: number): string => String(n).padStart(2, '0')
  return { min: `${y - 6}-${pad(m)}-${pad(d)}`, max: nowISO }
}

export const formatBirthDateID = (birthISO: string): string => {
  const [y, m, d] = birthISO.split('-').map(Number)
  const nama = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
    .format(new Date(y, m - 1, d))
  return nama
}

export const newChildId = (): string => {
  try {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID()
  } catch {
  }
  return `c${Date.now().toString(36)}${Math.floor(Math.random() * 1e6).toString(36)}`
}
