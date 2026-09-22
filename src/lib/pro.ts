export const FREE_ACTIVITY_IDS = [
  'cilukba-saputangan',
  'main-tepuk',
  'masuk-keluar',
  'dorong-kardus',
  'cari-pasangan-kaos-kaki',
  'bola-masuk-keranjang',
  'mengepakkan-sayap-kupu-kupu',
  'meronce-cincin-kardus-ke-tali'
] as const

export const isActivityFree = (activityId: string, isPro: boolean): boolean => {
  if (isPro) return true
  return FREE_ACTIVITY_IDS.includes(activityId as (typeof FREE_ACTIVITY_IDS)[number])
}

export const generateLicenseCode = (): string => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let part1 = ''
  let part2 = ''
  for (let i = 0; i < 4; i++) {
    part1 += chars[Math.floor(Math.random() * chars.length)]
    part2 += chars[Math.floor(Math.random() * chars.length)]
  }
  return `MAIN-${part1}-${part2}`
}

export const isLicenseValid = (code: string): boolean => {
  const clean = code.trim().toUpperCase()
  if (!clean.startsWith('MAIN-')) return false
  const parts = clean.split('-')
  return parts.length >= 3 && parts.every((p) => p.length >= 3)
}
