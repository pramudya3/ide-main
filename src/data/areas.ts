export interface AreaMeta {
  key: string
  label: string
  short: string
  field: string
  text: string
}

export const AREA_META: Record<string, AreaMeta> = {
  'motorik-kasar': { key: 'motorik-kasar', label: 'Motorik kasar', short: 'Motorik', field: 'bg-candy-peach-soft', text: 'text-orange-900' },
  kognitif: { key: 'kognitif', label: 'Kognitif', short: 'Kognitif', field: 'bg-candy-yellow/45', text: 'text-yellow-900' },
  bahasa: { key: 'bahasa', label: 'Bahasa', short: 'Bahasa', field: 'bg-candy-sky-soft', text: 'text-sky-900' },
  'motorik-halus': { key: 'motorik-halus', label: 'Motorik halus', short: 'Motorik', field: 'bg-candy-lav', text: 'text-purple-900' },
  'sosial-emosional': { key: 'sosial-emosional', label: 'Sosial & emosi', short: 'Sosial', field: 'bg-candy-pink', text: 'text-rose-900' },
  kemandirian: { key: 'kemandirian', label: 'Kemandirian', short: 'Kemandirian', field: 'bg-candy-lime-soft', text: 'text-lime-900' }
}

export const AREA_FILTERS: Array<{ key: string; label: string; match: string[] }> = [
  { key: 'semua', label: 'Semua', match: [] },
  { key: 'motorik', label: 'Motorik', match: ['motorik-kasar', 'motorik-halus'] },
  { key: 'kognitif', label: 'Kognitif', match: ['kognitif'] },
  { key: 'bahasa', label: 'Bahasa', match: ['bahasa'] },
  { key: 'sosial', label: 'Sosial', match: ['sosial-emosional'] },
  { key: 'kemandirian', label: 'Kemandirian', match: ['kemandirian'] }
]

export const areaMeta = (key: string): AreaMeta =>
  AREA_META[key] ?? { key, label: key, short: key, field: 'bg-paper', text: 'text-ink' }
