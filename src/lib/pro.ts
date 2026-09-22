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

export const PRO_PRICE = Number(import.meta.env.VITE_PRO_PRICE) || 25000

export const formatRupiah = (amount: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(amount).replace(/\s+/g, ' ')
}

export const PRO_PRICE_LABEL = formatRupiah(PRO_PRICE)

export const isActivityFree = (activityId: string, isPro: boolean): boolean => {
  if (isPro) return true
  return FREE_ACTIVITY_IDS.includes(activityId as (typeof FREE_ACTIVITY_IDS)[number])
}
