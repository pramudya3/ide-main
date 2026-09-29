import { readFileSync, readdirSync, writeFileSync } from 'node:fs'

const BUCKET_MAP = {
  '6–9 Bulan': '6-9',
  '9–12 Bulan': '9-12',
  '12–18 Bulan': '12-18',
  '18–24 Bulan': '18-24',
  '24–36 Bulan': '24-36',
  '36–48 Bulan': '36-48',
  '48–60 Bulan': '48-60'
}

const parse = (path, category) => {
  const lines = readFileSync(path, 'utf8').split('\n')
  const out = []
  let bucket = null
  for (const line of lines) {
    const h = line.match(/^## (.+) — (Belajar|Kemandirian) \(\d+\)$/)
    if (h) {
      bucket = BUCKET_MAP[h[1]]
      if (!bucket) throw new Error(`Bucket tak dikenal: ${h[1]}`)
      continue
    }
    const m = line.match(/^\d+\. (.+?) — (.+)$/)
    if (m && bucket) out.push({ title: m[1].trim(), guide: m[2].trim(), bucket, category })
  }
  return out
}

const parseLengkap = (path) => {
  const lines = readFileSync(path, 'utf8').split('\n')
  const out = new Map()
  let title = null
  let mode = null
  for (const line of lines) {
    const h = line.match(/^## (.+)$/)
    if (h) {
      title = h[1].trim()
      mode = null
      out.set(title, { steps: [], script: [] })
      continue
    }
    if (/^Langkah:$/.test(line.trim())) {
      mode = 'steps'
      continue
    }
    if (/^Kalimat:$/.test(line.trim())) {
      mode = 'script'
      continue
    }
    const m = line.match(/^- (.+)$/)
    if (m && title && mode) out.get(title)[mode].push(m[1].trim())
  }
  return out
}

const items = [
  ...parse('bank_belajar_50_per_usia.md', 'belajar'),
  ...parse('bank_mandiri_50_per_usia.md', 'mandiri')
]

const lengkap = new Map()
for (const f of readdirSync('.').filter((f) => /^bank_.+_lengkap\.md$/.test(f))) {
  const meta = f.match(/^bank_(belajar|mandiri)_([\d-]+)_lengkap\.md$/)
  if (!meta) throw new Error(`Nama berkas tak dikenal: ${f}`)
  const [, category, bucket] = meta
  for (const [title, entry] of parseLengkap(f)) {
    const key = `${category}|${bucket}|${title}`
    if (lengkap.has(key)) throw new Error(`Judul ganda: ${title} (${f})`)
    lengkap.set(key, entry)
  }
}

const counters = {}
const seenLengkap = new Set()
const rows = items.map((a) => {
  const key = `${a.category}-${a.bucket}`
  counters[key] = (counters[key] ?? 0) + 1
  const id = `bank-${key}-${String(counters[key]).padStart(2, '0')}`
  const extra = lengkap.get(`${a.category}|${a.bucket}|${a.title}`)
  if (extra) seenLengkap.add(`${a.category}|${a.bucket}|${a.title}`)
  if (extra && (extra.steps.length || extra.script.length)) {
    return `  { id: ${JSON.stringify(id)}, title: ${JSON.stringify(a.title)}, guide: ${JSON.stringify(a.guide)}, buckets: [${JSON.stringify(a.bucket)}], category: ${JSON.stringify(a.category)}, steps: ${JSON.stringify(extra.steps)}, script: ${JSON.stringify(extra.script)} }`
  }
  return `  { id: ${JSON.stringify(id)}, title: ${JSON.stringify(a.title)}, guide: ${JSON.stringify(a.guide)}, buckets: [${JSON.stringify(a.bucket)}], category: ${JSON.stringify(a.category)} }`
})

const summary = Object.entries(counters).map(([k, v]) => `${k}:${v}`).join(' ')
if (items.length !== 700) throw new Error(`Harus 700, dapat ${items.length} (${summary})`)
for (const key of lengkap.keys()) {
  if (!seenLengkap.has(key)) throw new Error(`Lengkap tak terpakai: ${key}`)
}

const src = `import type { Bucket } from '../lib/types'

export interface BankActivity {
  id: string
  title: string
  guide: string
  buckets: Bucket[]
  category: 'belajar' | 'mandiri'
  steps?: string[]
  script?: string[]
}

export const BANK_ACTIVITIES: BankActivity[] = [
${rows.join(',\n')}
]

export const bankForBucket = (bucket: Bucket, category?: BankActivity['category']): BankActivity[] =>
  BANK_ACTIVITIES.filter((a) => a.buckets.includes(bucket) && (!category || a.category === category))
`

writeFileSync('src/data/bankActivities.ts', src)
console.log(`OK ${items.length} butir (${summary})`)
