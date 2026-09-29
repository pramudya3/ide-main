import { readFileSync, writeFileSync } from 'node:fs'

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

const items = [
  ...parse('bank_belajar_50_per_usia.md', 'belajar'),
  ...parse('bank_mandiri_50_per_usia.md', 'mandiri')
]

const counters = {}
const rows = items.map((a) => {
  const key = `${a.category}-${a.bucket}`
  counters[key] = (counters[key] ?? 0) + 1
  const id = `bank-${key}-${String(counters[key]).padStart(2, '0')}`
  return `  { id: ${JSON.stringify(id)}, title: ${JSON.stringify(a.title)}, guide: ${JSON.stringify(a.guide)}, buckets: [${JSON.stringify(a.bucket)}], category: ${JSON.stringify(a.category)} }`
})

const summary = Object.entries(counters).map(([k, v]) => `${k}:${v}`).join(' ')
if (items.length !== 700) throw new Error(`Harus 700, dapat ${items.length} (${summary})`)

const src = `import type { Bucket } from '../lib/types'

export interface BankActivity {
  id: string
  title: string
  guide: string
  buckets: Bucket[]
  category: 'belajar' | 'mandiri'
}

export const BANK_ACTIVITIES: BankActivity[] = [
${rows.join(',\n')}
]

export const bankForBucket = (bucket: Bucket, category?: BankActivity['category']): BankActivity[] =>
  BANK_ACTIVITIES.filter((a) => a.buckets.includes(bucket) && (!category || a.category === category))
`

writeFileSync('src/data/bankActivities.ts', src)
console.log(`OK ${items.length} butir (${summary})`)
