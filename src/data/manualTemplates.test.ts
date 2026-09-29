import { describe, it, expect } from 'vitest'
import { MANUAL_TEMPLATES, manualTemplatesByCategory } from './manualTemplates'

describe('MANUAL_TEMPLATES', () => {
  it('id unik dan kategori valid', () => {
    const ids = MANUAL_TEMPLATES.map((t) => t.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const t of MANUAL_TEMPLATES) {
      expect(['belajar', 'mandiri']).toContain(t.category)
      expect(t.title.trim().length).toBeGreaterThan(0)
      expect(t.prompt.trim().length).toBeGreaterThan(0)
    }
  })
  it('memuat template belajar dan kemandirian usulan', () => {
    const titles = MANUAL_TEMPLATES.map((t) => t.title)
    for (const need of ['Membaca buku', 'Mengenal huruf', 'Merapikan mainan', 'Mencuci tangan']) {
      expect(titles).toContain(need)
    }
  })
  it('filter per kategori', () => {
    expect(manualTemplatesByCategory('belajar').every((t) => t.category === 'belajar')).toBe(true)
    expect(manualTemplatesByCategory('mandiri').every((t) => t.category === 'mandiri')).toBe(true)
    expect(manualTemplatesByCategory('belajar').length + manualTemplatesByCategory('mandiri').length).toBe(MANUAL_TEMPLATES.length)
  })
})
