export const FREE_ACTIVITY_IDS = [
  'cilukba-saputangan',
  'main-tepuk',
  'masuk-keluar',
  'dorong-kardus',
  'cari-pasangan-kaos-kaki',
  'bola-masuk-keranjang',
  'mengepakkan-sayap-kupu-kupu',
  'meronce-cincin-kardus-ke-tali',
  'jepit-jemuran-pelangi',
  'tepuk-irama-suku-kata-nama',
  'patung-membeku-saat-seruan-berhenti',
  'meniru-ketukan-pola-tepuk-tangan'
] as const

export const PRO_PRICE = Number(import.meta.env.VITE_PRO_PRICE) || 49000

export const FREE_CHILD_LIMIT = 1

export const canAddChild = (childCount: number, isPro: boolean): boolean =>
  isPro || childCount < FREE_CHILD_LIMIT

export const PRO_ANCHOR = 149000

export const formatRupiah = (amount: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(amount).replace(/\s+/g, ' ')
}

export const PRO_PRICE_LABEL = formatRupiah(PRO_PRICE)

export const PRO_ANCHOR_LABEL = formatRupiah(PRO_ANCHOR)

export const isActivityFree = (activityId: string, isPro: boolean): boolean => {
  if (isPro) return true
  return FREE_ACTIVITY_IDS.includes(activityId as (typeof FREE_ACTIVITY_IDS)[number])
}
