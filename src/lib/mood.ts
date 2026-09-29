export const MOODS = ['sangat-tertarik', 'tertarik', 'biasa', 'tidak-tertarik'] as const

export type MoodKey = (typeof MOODS)[number]

export const MOOD_META: Record<MoodKey, { label: string; emoji: string }> = {
  'sangat-tertarik': { label: 'Sangat tertarik', emoji: '😊' },
  tertarik: { label: 'Tertarik', emoji: '🙂' },
  biasa: { label: 'Biasa saja', emoji: '😐' },
  'tidak-tertarik': { label: 'Tidak tertarik', emoji: '😴' }
}

const RENAMED_MOOD: Record<string, MoodKey> = {
  antusias: 'sangat-tertarik',
  mengikuti: 'tertarik',
  mengamati: 'biasa',
  'coba-lagi': 'tidak-tertarik'
}

export const moodDisplay = (mood: string | undefined): string => {
  if (!mood) return ''
  const key = (MOODS as readonly string[]).includes(mood) ? (mood as MoodKey) : RENAMED_MOOD[mood]
  if (!key) return ''
  return `${MOOD_META[key].emoji} ${MOOD_META[key].label}`
}
