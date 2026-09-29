export const MOODS = ['antusias', 'mengikuti', 'mengamati', 'coba-lagi'] as const

export type MoodKey = (typeof MOODS)[number]

export const MOOD_META: Record<MoodKey, { label: string; emoji: string }> = {
  antusias: { label: 'Antusias', emoji: '😊' },
  mengikuti: { label: 'Mengikuti', emoji: '🙂' },
  mengamati: { label: 'Mengamati', emoji: '👀' },
  'coba-lagi': { label: 'Coba lagi', emoji: '🔄' }
}

const LEGACY_MOOD: Record<string, MoodKey> = {
  'sangat-tertarik': 'antusias',
  tertarik: 'mengikuti',
  biasa: 'mengamati',
  'tidak-tertarik': 'coba-lagi'
}

export const moodDisplay = (mood: string | undefined): string => {
  if (!mood) return ''
  const key = (MOODS as readonly string[]).includes(mood) ? (mood as MoodKey) : LEGACY_MOOD[mood]
  if (!key) return ''
  return `${MOOD_META[key].emoji} ${MOOD_META[key].label}`
}
