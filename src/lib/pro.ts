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
