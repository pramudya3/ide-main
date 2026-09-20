import { describe, it, expect } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'
import { icons } from './icons'

const viewFiles = ['../views', '../components'].map((dir) => new URL(dir, import.meta.url).pathname)
  .flatMap((dir) => readdirSync(dir).filter((f) => f.endsWith('.js')).map((f) => `${dir}/${f}`))

const templateIcons = () => [...new Set(viewFiles.flatMap((f) => {
  const src = readFileSync(f, 'utf8')
  return [...src.matchAll(/data-lucide="(\w+)"/g)].map((m) => m[1])
}))]

describe('icons', () => {
  it('semua ikon di template tersedia di map refreshIcons', () => {
    const used = templateIcons()
    expect(used.length).toBeGreaterThan(0)
    for (const name of used) {
      expect(icons[name]).toBeDefined()
    }
  })
})