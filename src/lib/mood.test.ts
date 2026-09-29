import { describe, it, expect } from 'vitest'
import { MOOD_META, MOODS, moodDisplay } from './mood'

describe('mood observasi', () => {
  it('empat opsi dengan label dan emoji', () => {
    expect(MOODS).toEqual(['antusias', 'mengikuti', 'mengamati', 'coba-lagi'])
    expect(MOOD_META.antusias.label).toBe('Antusias')
    expect(MOOD_META['coba-lagi'].label).toBe('Coba lagi')
  })
  it('nilai lama dipetakan ke label baru', () => {
    expect(moodDisplay('sangat-tertarik')).toContain('Antusias')
    expect(moodDisplay('tertarik')).toContain('Mengikuti')
    expect(moodDisplay('biasa')).toContain('Mengamati')
    expect(moodDisplay('tidak-tertarik')).toContain('Coba lagi')
    expect(moodDisplay('antusias')).toContain('Antusias')
    expect(moodDisplay(undefined)).toBe('')
  })
})
