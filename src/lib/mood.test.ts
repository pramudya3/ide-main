import { describe, it, expect } from 'vitest'
import { MOOD_META, MOODS, moodDisplay } from './mood'

describe('mood observasi', () => {
  it('empat opsi skala ketertarikan', () => {
    expect(MOODS).toEqual(['sangat-tertarik', 'tertarik', 'biasa', 'tidak-tertarik'])
    expect(MOOD_META['sangat-tertarik'].label).toBe('Sangat tertarik')
    expect(MOOD_META['tidak-tertarik'].label).toBe('Tidak tertarik')
  })
  it('label eksperimen dipetakan ke taksonomi lama', () => {
    expect(moodDisplay('antusias')).toContain('Sangat tertarik')
    expect(moodDisplay('coba-lagi')).toContain('Tidak tertarik')
    expect(moodDisplay('sangat-tertarik')).toContain('Sangat tertarik')
    expect(moodDisplay(undefined)).toBe('')
  })
})
