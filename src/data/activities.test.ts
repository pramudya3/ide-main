import { describe, it, expect } from 'vitest'
import { ACTIVITIES, categoryFor, eligibleActivities, ACTIVITY_EMOJI, LEGACY_ACTIVITY_IDS, migrateActivityId } from './activities'
import { HOME_ITEMS } from '../components/ChildDefaults'
import { matchMaterial } from '../lib/filter'
import type { Activity, Bucket } from '../lib/types'

describe('ACTIVITIES', () => {
  it('memiliki minimal 400 aktivitas total', () => {
    expect(ACTIVITIES.length).toBeGreaterThanOrEqual(400)
  })
  it('id unik', () => {
    const ids = ACTIVITIES.map((a) => a.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
  it('semua punya langkah 3-5 dan parentScript 3-5', () => {
    for (const a of ACTIVITIES) {
      expect(a.steps.length).toBeGreaterThanOrEqual(3)
      expect(a.steps.length).toBeLessThanOrEqual(5)
      expect(a.parentScript.length).toBeGreaterThanOrEqual(3)
      expect(a.parentScript.length).toBeLessThanOrEqual(5)
    }
  })
  it('mematuhi standar tauhid, diksi positif, dan kesantunan', () => {
    for (const a of ACTIVITIES) {
      const text = JSON.stringify(a).toLowerCase()
      expect(text).not.toContain('ciptaan alam')
      expect(text).not.toContain('ibu pertiwi')
      expect(text).not.toContain('mother nature')
      expect(text).not.toContain('alam mengatur')
      expect(/\bpukul\b/.test(text)).toBe(false)
      expect(/\btelanjang\b/.test(text)).toBe(false)
    }
  })
  it('id lama bermigrasi ke id baru dan emoji mengikuti', () => {
    expect(migrateActivityId('tangga-nada-gelas-air')).toBe('tebak-bunyi-gelas-air')
    expect(migrateActivityId('tidurkan-boneka-nina-bobo')).toBe('tidurkan-boneka-dengan-doa')
    expect(migrateActivityId('masuk-keluar')).toBe('masuk-keluar')
    for (const old of Object.keys(LEGACY_ACTIVITY_IDS)) {
      expect(ACTIVITIES.some((a) => a.id === old)).toBe(false)
      expect(ACTIVITY_EMOJI[migrateActivityId(old)]).toBeDefined()
    }
  })
  it('bebas aktivitas berbasis musik atau nyanyian', () => {
    const allowed = new Set<string>()
    for (const a of ACTIVITIES) {
      const text = JSON.stringify(a).toLowerCase()
      const musical = /musik|menyanyi|bernyanyi|nyanyian|\blagu\b|\bmenari\b|tarian|senandung|orkestra|nina[-\s]?bobo|tangga[-\s]?nada/.test(text)
      if (musical && !allowed.has(a.id)) {
        expect(`musik: ${a.id}`).toBe('')
      }
    }
  })
  it('setiap aktivitas memiliki pemetaan emoji', () => {
    for (const a of ACTIVITIES) {
      expect(ACTIVITY_EMOJI[a.id]).toBeDefined()
      expect(typeof ACTIVITY_EMOJI[a.id]).toBe('string')
    }
  })
  it('setiap alat punya minimal 8 ide playable di tiap rentang usia', () => {
    const keys = HOME_ITEMS.map((i) => i.v).filter((v) => v !== 'none')
    for (const key of keys) {
      for (const bucket of ['6-9', '9-12', '12-18', '18-24', '24-36', '36-48', '48-60'] as Bucket[]) {
        const playable = ACTIVITIES.filter(
          (a) =>
            a.ageBuckets.includes(bucket) &&
            (a.materials.length === 0 || a.materials.every((m) => matchMaterial({ materials: [m] } as Activity, key)))
        )
        expect(playable.length, `alat ${key} bucket ${bucket}`).toBeGreaterThanOrEqual(8)
      }
    }
  })
})

describe('categoryFor', () => {
  it('memetakan skill ke 3 kategori dasbor', () => {
    expect(categoryFor({ skills: ['motorik-kasar'] } as Activity)).toBe('bermain')
    expect(categoryFor({ skills: ['bahasa'] } as Activity)).toBe('belajar')
    expect(categoryFor({ skills: ['kemandirian'] } as Activity)).toBe('mandiri')
    expect(categoryFor({ skills: ['kreativitas'] } as Activity)).toBe('bermain')
    expect(categoryFor({ skills: ['sosial-emosional'] } as Activity)).toBe('belajar')
    expect(categoryFor({ skills: ['keingintahuan'] } as Activity)).toBe('bermain')
  })
  it('semua aktivitas punya kategori', () => {
    for (const a of ACTIVITIES) {
      expect(['bermain', 'belajar', 'mandiri']).toContain(categoryFor(a))
    }
  })
})

describe('eligibleActivities', () => {
  it('hanya mengembalikan aktivitas yang mencakup bucket dengan minimal 100 per rentang usia', () => {
    for (const bucket of ['6-9', '9-12', '12-18', '18-24', '24-36', '36-48', '48-60'] as Bucket[]) {
      const pool = eligibleActivities(bucket)
      expect(pool.length).toBeGreaterThanOrEqual(100)
      expect(pool.every((a) => a.ageBuckets.includes(bucket))).toBe(true)
    }
  })
})