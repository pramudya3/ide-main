import { describe, it, expect } from 'vitest'
import { ACTIVITIES, SKILL_META } from './activities'
import { SKILL_DETAILS } from './skillsGuide'

const datasetKeys = (): string[] => {
  const keys = new Set<string>()
  for (const a of ACTIVITIES) for (const s of a.skills) keys.add(s)
  return [...keys]
}

describe('kelengkapan panduan skill', () => {
  it('semua kunci skill dataset punya panduan', () => {
    const missing = datasetKeys().filter((k) => !(k in SKILL_DETAILS))
    expect(missing).toEqual([])
  })

  it('semua kunci skill dataset punya label', () => {
    const missing = datasetKeys().filter((k) => !SKILL_META[k]?.label)
    expect(missing).toEqual([])
  })

  it('setiap panduan berisi label, deskripsi, manfaat, dan contoh', () => {
    for (const [key, d] of Object.entries(SKILL_DETAILS)) {
      expect(d.label, key).toBeTruthy()
      expect(d.description, key).toBeTruthy()
      expect(d.benefits.length, key).toBeGreaterThan(0)
      expect(d.homeExamples, key).toBeTruthy()
    }
  })
})
