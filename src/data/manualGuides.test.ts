import { describe, it, expect } from 'vitest'
import { MANUAL_GUIDES, guideFor } from './manualGuides'
import { MANUAL_TEMPLATES } from './manualTemplates'
import type { Bucket } from '../lib/types'

const belajarIds = MANUAL_TEMPLATES.filter((t) => t.category === 'belajar').map((t) => t.id)

describe('MANUAL_GUIDES', () => {
  it('setiap template belajar punya 3 kelompok usia', () => {
    for (const id of belajarIds) {
      for (const group of ['6-18', '18-36', '36-60'] as const) {
        const g = MANUAL_GUIDES.find((x) => x.templateId === id && x.ageGroup === group)
        expect(g, `${id} ${group}`).toBeDefined()
      }
    }
  })
  it('maksimal 3 kalimat dan 60 kata', () => {
    for (const g of MANUAL_GUIDES) {
      const sentences = g.text.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean)
      expect(sentences.length, g.templateId).toBeLessThanOrEqual(3)
      expect(g.text.split(/\s+/).length, g.templateId).toBeLessThanOrEqual(60)
    }
  })
  it('lolos standar tauhid, diksi, dan tanpa musik', () => {
    for (const g of MANUAL_GUIDES) {
      const text = g.text.toLowerCase()
      for (const banned of ['ciptaan alam', 'ibu pertiwi', 'mother nature', 'alam mengatur']) {
        expect(text, g.templateId).not.toContain(banned)
      }
      expect(/\bpukul\b/.test(text)).toBe(false)
      expect(/\btelanjang\b/.test(text)).toBe(false)
      expect(/musik|menyanyi|bernyanyi|nyanyian/.test(text)).toBe(false)
    }
  })
})

describe('guideFor', () => {
  it('memetakan bucket ke kelompok usia', () => {
    const cases: Array<[Bucket, string]> = [
      ['6-9', 'Pangku si kecil'],
      ['12-18', 'Pangku si kecil'],
      ['18-24', 'Bacakan satu buku gambar'],
      ['24-36', 'Bacakan satu buku gambar'],
      ['36-48', 'Bacakan cerita pendek'],
      ['48-60', 'Bacakan cerita pendek']
    ]
    for (const [bucket, snippet] of cases) {
      expect(guideFor('belajar-membaca-buku', bucket)?.text).toContain(snippet)
    }
  })
  it('null untuk template tanpa panduan', () => {
    expect(guideFor('belajar-membaca-buku', '6-9')).not.toBeNull()
    expect(guideFor('tidak-ada', '6-9')).toBeNull()
  })
})
