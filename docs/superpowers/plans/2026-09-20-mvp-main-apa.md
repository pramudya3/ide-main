# Hari Ini Main Apa? MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Static offline-first PWA: satu rekomendasi aktivitas harian sesuai umur anak (6–24 bulan), detail aktivitas, selesai 1-ketukan, progress + Play Garden, dan share ke WhatsApp.

**Architecture:** 100% statis (PRD §8). Vite bundle Tailwind v4 + Lucide + vanilla JS. Hash router. Data aktivitas = JS module. State (child, riwayat, daily offers) = localStorage. Rekomendasi harian deterministic, sesuai PRD §6.

**Tech Stack:** Vite 6, Tailwind CSS v4 (`@tailwindcss/vite`), vanilla JS, `lucide` (icons), `vite-plugin-pwa`, `vitest`. No backend, no DB, no framework UI.

**Spec:** `prd-main-apa-v2.md`

## Global Constraints

- Semua kopi UI Bahasa Indonesia.
- Bucket umur: `6-9`, `9-12`, `12-18`, `18-24` (string).
- Ikon antarmuka = Lucide SVG, BUKAN emoji. Emoji hanya di konten aktivitas & Play Garden.
- Warna neobrutal: kuning `#FACC15`, aksen pastel (pink `#FBCFE8`, biru `#BFDBFE`, hijau `#BBF7D0`, oranye `#FED7AA`), text `#111`, `border-2 border-black`, hard shadow `shadow-[4px_4px_0_#111]`.
- Font: `Fredoka` (400–700) via Google Fonts, `--font-sans` di `@theme`.
- Button active: `active:translate-x-0.5 active:translate-y-0.5 active:shadow-none`.
- Touch target ≥ 44px, focus ring jelas, hormati `prefers-reduced-motion`.
- `Selesai` = 1 ketukan (no multi-step logging). Tidak ada fitur premium/payment, filter, mood, multi-child, toast-wizard di MVP.
- Progress disimpan localStorage **plus** tombol Export/Import backup JSON di halaman Profil.
- Aktivitas tidak cocok bucket → tidak muncul & tidak bisa dibuka (redirect home).
- Riwayat: cap 400 entri (drop tertua).

## Review Focus

- **Anak di luar rentang 6–24 bulan:** onboarding reject, tampil pesan minta tanggal lahir valid.
- **Pool rekomendasi kosong** (bucket tanpa aktivitas): tampil pesan "Belum ada ide untuk umur ini", tidak crash, tidak render `undefined`.
- **Hari sama, kunjungan ulang:** rekomendasi deterministic idem; "Ide lain?" sekali sehari tidak bisa dipakai berulang.
- **Belum pernah main (history kosong):** progress tetap render Play Garden tahap 🌱 dan angka 0.
- **Import backup rusak/format salah:** tolak dengan pesan, data lama tidak tertimpa.
- **Aktivitas id tidak dikenal di URL:** redirect ke home, bukan layar putih.

---

### Task 1: Scaffold project (Vite + Tailwind + PWA)

**Files:**
- Create: `package.json`, `vite.config.js`, `index.html`, `.gitignore`
- Create: `src/main.js`, `src/style.css`
- Create: `public/icon.svg`, `public/favicon.svg`

**Interfaces:**
- Produces: NPM scripts `dev`/`build`/`preview`/`test`; Vite config dengan Tailwind + VitePWA; `main.js` mounting app; `style.css` import Tailwind + theme font.

- [ ] **Step 1: Write `package.json`**

```json
{
  "name": "main-apa",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "test": "vitest run"
  },
  "devDependencies": {
    "@tailwindcss/vite": "^4.0.0",
    "jsdom": "^25.0.0",
    "tailwindcss": "^4.0.0",
    "vite": "^6.0.0",
    "vite-plugin-pwa": "^0.21.0",
    "vitest": "^3.0.0"
  },
  "dependencies": {
    "lucide": "^0.475.0"
  }
}
```

- [ ] **Step 2: Write `vite.config.js`**

```js
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg', 'favicon.svg'],
      manifest: {
        name: 'Hari Ini Main Apa?',
        short_name: 'Main Apa?',
        description: 'Setiap hari satu ide bermain untuk si kecil.',
        theme_color: '#FACC15',
        background_color: '#FFFDF5',
        display: 'standalone',
        start_url: '/#/home',
        icons: [
          { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' }
        ]
      },
      workbox: { globPatterns: ['**/*.{js,css,html,svg,png}'] }
    })
  ],
  test: {
    environment: 'jsdom',
    setupFiles: ['src/test/setup.js']
  }
})
```

> Note: lucide versi aktual per `npm install`; impor ikon pakai `lucide`.

- [ ] **Step 3: Write `index.html`**

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <meta name="description" content="Setiap hari satu ide bermain untuk si kecil. Aktivitas sederhana pakai benda di rumah.">
  <meta name="theme-color" content="#FACC15">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&display=swap" rel="stylesheet">
  <title>Hari Ini Main Apa?</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="/src/main.js"></script>
</body>
</html>
```

- [ ] **Step 4: Write `src/style.css`**

```css
@import "tailwindcss";

@theme {
  --font-sans: "Fredoka", ui-sans-serif, system-ui, sans-serif;
  --color-paper: #FFFDF5;
  --color-ink: #111111;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

- [ ] **Step 5: Write `.gitignore`**

```
node_modules/
dist/
dev-dist/
.DS_Store
```

- [ ] **Step 6: Write `public/icon.svg`** — persegi kuning neobrutal dengan shadow hitam, bentuk sprout:

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <rect x="16" y="16" width="480" height="480" rx="96" fill="#FACC15" stroke="#111" stroke-width="16"/>
  <circle cx="256" cy="256" r="120" fill="#FFFDF5" stroke="#111" stroke-width="16"/>
  <path d="M256 340V180" stroke="#111" stroke-width="24" stroke-linecap="round"/>
  <path d="M256 200c-50-8-80-42-90-92 75 5 120 40 130 92z" fill="#111"/>
  <path d="M256 200c50-8 80-42 90-92-75 5-120 40-130 92z" fill="#111"/>
</svg>
```

- [ ] **Step 7: Write `public/favicon.svg`**

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 512 512">
  <rect x="16" y="16" width="480" height="480" rx="96" fill="#FACC15" stroke="#111" stroke-width="16"/>
  <circle cx="256" cy="256" r="120" fill="#FFFDF5" stroke="#111" stroke-width="16"/>
  <path d="M256 340V180" stroke="#111" stroke-width="24" stroke-linecap="round"/>
  <path d="M256 200c-50-8-80-42-90-92 75 5 120 40 130 92z" fill="#111"/>
</svg>
```

- [ ] **Step 8: Write `src/test/setup.js`** — setup vitest (localStorage tersedia di jsdom; bersihkan antar test)

```js
import { beforeEach } from 'vitest'

beforeEach(() => localStorage.clear())
```

- [ ] **Step 9: Write `src/main.js` (stub sementara)**

```js
import './style.css'
import { createIcons } from 'lucide'

document.querySelector('#app').innerHTML = '<p class="text-center mt-8">Main Apa? v0.1</p>'
createIcons()
```

- [ ] **Step 10: Install dan verifikasi build**

Run: `npm install && npm run build`
Expected: build lulus; `dist/` punya `index.html`, `manifest.webmanifest`, `registerSW.js`, `dev-dist/` sementara untuk dev.

- [ ] **Step 11: Commit**

```bash
git init
git add -A
git commit -m "chore: scaffold vite + tailwind + pwa"
```

---

### Task 2: Activity dataset + age helpers

**Files:**
- Create: `src/data/activities.js`
- Create: `src/data/activities.test.js`

**Interfaces:**
- Produces:
  - `export const ACTIVITIES: Activity[]` — ≥20 aktivitas, shape PRD §7:
    `{ id, title, ageBuckets[], durationMin, energy, location, materials[], prep, steps[], parentScript[], skills[], ifNotInterested[], variation }`
  - `export function ageBucketFor(months: number): string | null`
  - `export function computeAgeMonths(birthDateISO: string, now?: Date): number`
  - `export function eligibleActivities(bucket: string): Activity[]`
  - `export const ENERGY_META = { calm: {label:'Tenang', color:'...'}, ... }`, `export const SKILL_META = { ... }` (emoji untuk konten? TIDAK — label teks saja; visual pakai Lucide di view).

- [ ] **Step 1: Write test gagal `src/data/activities.test.js`**

```js
import { describe, it, expect } from 'vitest'
import { ACTIVITIES, ageBucketFor, computeAgeMonths, eligibleActivities } from './activities'

describe('ageBucketFor', () => {
  it('maps umur ke bucket yang benar', () => {
    expect(ageBucketFor(5)).toBeNull()
    expect(ageBucketFor(6)).toBe('6-9')
    expect(ageBucketFor(9)).toBe('9-12')
    expect(ageBucketFor(12)).toBe('12-18')
    expect(ageBucketFor(18)).toBe('18-24')
    expect(ageBucketFor(24)).toBe('18-24')
    expect(ageBucketFor(30)).toBeNull()
  })
})

describe('computeAgeMonths', () => {
  it('menghitung bulan dari tanggal lahir', () => {
    expect(computeAgeMonths('2025-01-15', new Date('2025-07-15'))).toBe(6)
    expect(computeAgeMonths('2025-01-15', new Date('2026-01-14'))).toBe(12)
  })
})

describe('ACTIVITIES', () => {
  it('memiliki minimal 20 aktivitas', () => {
    expect(ACTIVITIES.length).toBeGreaterThanOrEqual(20)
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
})

describe('eligibleActivities', () => {
  it('hanya mengembalikan aktivitas yang mencakup bucket', () => {
    for (const bucket of ['6-9', '9-12', '12-18', '18-24']) {
      const pool = eligibleActivities(bucket)
      expect(pool.length).toBeGreaterThanOrEqual(5)
      expect(pool.every((a) => a.ageBuckets.includes(bucket))).toBe(true)
    }
  })
})
```

- [ ] **Step 2: Run, pastikan fail**

Run: `npx vitest run src/data/activities.test.js`
Expected: FAIL (modul tidak ada).

- [ ] **Step 3: Write `src/data/activities.js`**

Implementasi helpers + dataset ≥20 aktivitas Bahasa Indonesia. Contoh 4 aktivitas awal (lanjutkan ≥20 total, target ≥5 per bucket):

```js
export const ageBucketFor = (months) => {
  if (months >= 6 && months <= 9) return '6-9'
  if (months > 9 && months <= 12) return '9-12'
  if (months > 12 && months <= 18) return '12-18'
  if (months > 18 && months <= 24) return '18-24'
  return null
}

export const computeAgeMonths = (birthDateISO, now = new Date()) => {
  const birth = new Date(birthDateISO)
  let months = (now.getFullYear() - birth.getFullYear()) * 12
  months += now.getMonth() - birth.getMonth()
  if (now.getDate() < birth.getDate()) months -= 1
  return months
}

export const ACTIVITIES = [
  {
    id: 'masuk-keluar',
    title: 'Masuk & Keluar',
    ageBuckets: ['9-12', '12-18'],
    durationMin: 10,
    energy: 'chill',
    location: 'indoor',
    materials: ['mangkuk', 'benda kecil aman'],
    prep: 'none',
    steps: [
      'Siapkan satu mangkuk besar kosong.',
      'Letakkan 3 benda aman di samping mangkuk.',
      'Masukkan benda satu per satu sambil bilang "Masuk!"',
      'Keluarkan sambil bilang "Keluar!"',
      'Biarkan si kecil mencoba sendiri.'
    ],
    parentScript: ['"Ini bola."', '"Bola masuk!"', '"Satu lagi! Masuk!"', '"Ayo kamu coba."'],
    skills: ['motorik-halus', 'bahasa', 'sebab-akibat'],
    ifNotInterested: ['Coba dengan benda yang lebih menarik', 'IKUTIKAN: mainkan dulu sendiri dengan ekspresi ceria', 'Jangan dipaksa, coba lagi nanti'],
    variation: 'Ganti mangkuk dengan ember atau kardus agar suara beda.'
  }
  // ... +19 aktivitas lagi: dorong-kardus, cari-pasangan-kaos-kaki, cilukba, menyusun-gelas,
  // bola-masuk-keranjang, menarin-dan-pause, lihat-cermin, merobek-kertas, celup-celup-air,
  // dorong-bola-bolak-balik, tutup-buka-kotak, telepon-gelas, menyimpan-benda-ke-dalam,
  // obstacle-tali-rendah, tarik-kereta-kain, mengisi-botol, main-tepuk (titik-titik air hujan),
  // lambaikan-sapu, bunyikan-gelang, berdiri-berpegangan.
]

export const eligibleActivities = (bucket) => ACTIVITIES.filter((a) => a.ageBuckets.includes(bucket))

export const ENERGY_META = {
  calm: { label: 'Tenang' },
  chill: { label: 'Santai' },
  active: { label: 'Aktif' }
}

export const SKILL_META = {
  'motorik-halus': { label: 'Motorik halus' },
  'motorik-kasar': { label: 'Motorik kasar' },
  bahasa: { label: 'Bahasa' },
  'sebab-akibat': { label: 'Sebab-akibat' },
  'sosial-emosional': { label: 'Sosial-emosional' },
  sensorik: { label: 'Sensorik' }
}
```

> Isi 20+ aktivitas lengkap dengan steps/parentScript/material sesuai template. Tiap aktivitas: 3–5 langkah, 3–5 parent script, minimal 1 skill yang ada di `SKILL_META`.

- [ ] **Step 4: Run, pastikan pass**

Run: `npx vitest run src/data/activities.test.js`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/data
git commit -m "feat: activity dataset + age helpers"
```

---

### Task 3: Storage layer (localStorage + backup)

**Files:**
- Create: `src/lib/storage.js`
- Create: `src/lib/storage.test.js`

**Interfaces:**
- Produces:
  - `const CHILD_KEY = 'hima:child'`
  - `const HISTORY_KEY = 'hima:history'`
  - `const DAILY_KEY = 'hima:dailyOffers'`
  - `getChild(): { name, birthDate } | null`
  - `setChild(child: { name, birthDate })`
  - `addPlayRecord(activityId: string)` → push `{ date: 'YYYY-MM-DD', activityId }`, cap 400
  - `getHistory(): Array<{ date, activityId }>`
  - `getPlayedIdsLast7Days(isoNow: string): Set<string>`
  - `getPlayCountThisMonth(isoNow: string): number`
  - `getMonthlyPlayDates(isoNow: string): Set<string>` (untuk Play Garden stage)
  - `getDailyOffers(isoNow: string): string[]` — list aktivitas yang sudah ditawarkan hari ini via "Ide lain?"
  - `pushDailyOffer(isoNow: string, activityId: string)`
  - `exportBackupJSON(): string`
  - `importBackupJSON(text: string): { ok: boolean; error?: string }`

- [ ] **Step 1: Write test gagal `src/lib/storage.test.js`**

```js
import { describe, it, expect, beforeEach } from 'vitest'
import {
  getChild, setChild, addPlayRecord, getHistory, getPlayedIdsLast7Days,
  getPlayCountThisMonth, getDailyOffers, pushDailyOffer, exportBackupJSON, importBackupJSON
} from './storage'

const ISO = (d) => d.toISOString().slice(0, 10)

beforeEach(() => {
  localStorage.clear()
})

describe('child profile', () => {
  it('set & get child', () => {
    setChild({ name: 'Raka', birthDate: '2025-01-15' })
    expect(getChild()).toEqual({ name: 'Raka', birthDate: '2025-01-15' })
  })
  it('getChild null bila kosong', () => {
    expect(getChild()).toBeNull()
  })
})

describe('play history', () => {
  it('addPlayRecord menyimpan dengan tanggal hari ini', () => {
    addPlayRecord('masuk-keluar')
    const h = getHistory()
    expect(h.length).toBe(1)
    expect(h[0].activityId).toBe('masuk-keluar')
    expect(h[0].date).toBe(ISO(new Date()))
  })

  it('cap 400 entri (drop tertua)', () => {
    for (let i = 0; i < 405; i++) addPlayRecord('a')
    expect(getHistory().length).toBe(400)
  })
})

describe('daily offers', () => {
  it('push & get per hari', () => {
    const today = ISO(new Date())
    pushDailyOffer(today, 'a')
    pushDailyOffer(today, 'b')
    expect(getDailyOffers(today)).toEqual(['a', 'b'])
  })
  it('terpisah per tanggal', () => {
    pushDailyOffer('2026-01-01', 'a')
    expect(getDailyOffers('2026-01-02')).toEqual([])
  })
})

describe('export/import', () => {
  it('menghasilkan JSON yang bisa diimport kembali', () => {
    setChild({ name: 'Raka', birthDate: '2025-01-15' })
    addPlayRecord('masuk-keluar')
    const json = exportBackupJSON()
    localStorage.clear()
    const res = importBackupJSON(json)
    expect(res.ok).toBe(true)
    expect(getChild()).toEqual({ name: 'Raka', birthDate: '2025-01-15' })
    expect(getHistory().length).toBe(1)
  })
  it('menolak JSON rusak tanpa menimpa data', () => {
    setChild({ name: 'Lama', birthDate: '2025-01-15' })
    const res = importBackupJSON('{rusak')
    expect(res.ok).toBe(false)
    expect(getChild().name).toBe('Lama')
  })
})
```

- [ ] **Step 2: Run, pastikan fail**

Run: `npx vitest run src/lib/storage.test.js`
Expected: FAIL (modul tidak ada).

- [ ] **Step 3: Write `src/lib/storage.js`**

```js
const CHILD_KEY = 'hima:child'
const HISTORY_KEY = 'hima:history'
const DAILY_KEY = 'hima:dailyOffers'
const MAX_HISTORY = 400
const isoToday = () => new Date().toISOString().slice(0, 10)

const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
}
const write = (key, value) => localStorage.setItem(key, JSON.stringify(value))

export const getChild = () => read(CHILD_KEY, null)
export const setChild = (child) => write(CHILD_KEY, child)

export const getHistory = () => read(HISTORY_KEY, [])
export const addPlayRecord = (activityId) => {
  const history = getHistory()
  history.push({ date: isoToday(), activityId })
  while (history.length > MAX_HISTORY) history.shift()
  write(HISTORY_KEY, history)
}

export const getPlayedIdsLast7Days = (isoNow = isoToday()) => {
  const last7 = new Set()
  const now = new Date(isoNow)
  for (let i = 0; i < 7; i++) {
    last7.add(new Date(now.getTime() - i * 86400000).toISOString().slice(0, 10))
  }
  return new Set(getHistory().filter((r) => last7.has(r.date)).map((r) => r.activityId))
}

export const getMonthlyPlayDates = (isoNow = isoToday()) => {
  const month = isoNow.slice(0, 7)
  return new Set(getHistory().filter((r) => r.date.startsWith(month)).map((r) => r.date))
}
export const getPlayCountThisMonth = (isoNow = isoToday()) => getMonthlyPlayDates(isoNow).size

export const getDailyOffers = (isoNow = isoToday()) => read(DAILY_KEY, {})[isoNow] ?? []
export const pushDailyOffer = (isoNow, activityId) => {
  const offers = read(DAILY_KEY, {})
  offers[isoNow] = [...new Set([...(offers[isoNow] ?? []), activityId])]
  write(DAILY_KEY, offers)
}

export const exportBackupJSON = () =>
  JSON.stringify({ version: 1, child: getChild(), history: getHistory(), exportedAt: isoToday() }, null, 2)

export const importBackupJSON = (text) => {
  try {
    const data = JSON.parse(text)
    if (!data || data.version !== 1 || !data.child || !Array.isArray(data.history)) {
      return { ok: false, error: 'Format backup tidak dikenali.' }
    }
    if (typeof data.child.name !== 'string' || typeof data.child.birthDate !== 'string') {
      return { ok: false, error: 'Data profil tidak valid.' }
    }
    write(CHILD_KEY, data.child)
    write(HISTORY_KEY, data.history.slice(0, MAX_HISTORY))
    return { ok: true }
  } catch {
    return { ok: false, error: 'File backup rusak atau bukan JSON.' }
  }
}
```

- [ ] **Step 4: Run, pastikan pass**

Run: `npx vitest run src/lib/storage.test.js`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib
git commit -m "feat: localStorage layer + backup import/export"
```

---

### Task 4: Recommendation engine (deterministik harian)

**Files:**
- Create: `src/lib/recommend.js`
- Create: `src/lib/recommend.test.js`

**Interfaces:**
- Consumes: `eligibleActivities`, `getPlayedIdsLast7Days`, `getDailyOffers`, `pushDailyOffer` (semua dari Task 2/3).
- Produces:
  - `dailyRecommendation(activityPool, opts)` → Activity | null
    - `opts = { playedIds: Set<string>, offeredIds: string[], isoNow: string, preferEasy?: boolean }`
  - `hashStr(input: string): number` (deterministic)
  - `nextAlternative(activityPool, playedIds, offeredIds, isoNow, currentId)` → Activity | null (dipakai "Ide lain?", 1x/hari)

- [ ] **Step 1: Write test gagal `src/lib/recommend.test.js`**

```js
import { describe, it, expect } from 'vitest'
import { dailyRecommendation, hashStr, nextAlternative } from './recommend'
import { ACTIVITIES } from '../data/activities'

const bucket = '9-12'
const pool = ACTIVITIES.filter((a) => a.ageBuckets.includes(bucket))

describe('hashStr', () => {
  it('deterministik: input sama -> output sama', () => {
    expect(hashStr('aaa')).toBe(hashStr('aaa'))
    expect(hashStr('aaa')).not.toBe(hashStr('aab'))
  })
})

describe('dailyRecommendation', () => {
  it('deterministik per (seed, tanggal)', () => {
    const opts = { pool, playedIds: new Set(), offeredIds: [], isoNow: '2026-01-15' }
    const a = dailyRecommendation(opts)
    const b = dailyRecommendation(opts)
    expect(a.id).toBe(b.id)
  })
  it('tidak mengembalikan aktivitas yang baru dimainkan 7 hari', () => {
    const played = new Set(pool.map((a) => a.id))
    const res = dailyRecommendation({ pool, playedIds: played, offeredIds: [], isoNow: '2026-01-15' })
    expect(res).toBeNull()
  })
  it('mengembalikan null bila pool kosong', () => {
    expect(dailyRecommendation({ pool: [], playedIds: new Set(), offeredIds: [], isoNow: '2026-01-15' })).toBeNull()
  })
  it('tidak memilih aktivitas yang sudah ditawarkan hari ini', () => {
    const selected = dailyRecommendation({ pool, playedIds: new Set(), offeredIds: [], isoNow: '2026-01-15' })
    const res = dailyRecommendation({
      pool, playedIds: new Set(), offeredIds: [selected.id], isoNow: '2026-01-15'
    })
    expect(res.id).not.toBe(selected.id)
  })
})

describe('nextAlternative', () => {
  it('mengembalikan aktivitas lain dari pool (bukan current)', () => {
    const current = pool[0]
    const res = nextAlternative({ pool, playedIds: new Set(), offeredIds: [current.id], isoNow: '2026-01-15', currentId: current.id })
    expect(res).not.toBeNull()
    expect(res.id).not.toBe(current.id)
  })
  it('null ketika semua alternatif sudah dipakai', () => {
    const current = pool[0]
    const offered = [current.id, ...pool.slice(1).map((a) => a.id)]
    const res = nextAlternative({ pool, playedIds: new Set(), offeredIds: offered, isoNow: '2026-01-15', currentId: current.id })
    expect(res).toBeNull()
  })
})
```

- [ ] **Step 2: Run, pastikan fail**

Run: `npx vitest run src/lib/recommend.test.js`
Expected: FAIL (modul tidak ada).

- [ ] **Step 3: Write `src/lib/recommend.js`**

```js
export const hashStr = (input) => {
  let h = 2166136261
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return (h >>> 0) % 4294967295
}

const preferEasySort = (pool) =>
  [...pool].sort((a, b) => (a.prep === 'none' ? -1 : 1) - (b.prep === 'none' ? -1 : 1) || a.durationMin - b.durationMin)

export const dailyRecommendation = ({ pool, playedIds = new Set(), offeredIds = [], isoNow, preferEasy = true }) => {
  if (!pool.length) return null
  let candidates = pool.filter((a) => !playedIds.has(a.id) && !offeredIds.includes(a.id))
  if (!candidates.length) candidates = pool.filter((a) => !offeredIds.includes(a.id))
  if (!candidates.length) return null
  const sorted = preferEasy ? preferEasySort(candidates) : candidates
  const idx = hashStr(`${isoNow}|${sorted.length}`) % sorted.length
  return sorted[idx]
}

export const nextAlternative = ({ pool, playedIds = new Set(), offeredIds = [], isoNow, currentId }) => {
  const options = pool
    .filter((a) => a.id !== currentId)
    .filter((a) => !playedIds.has(a.id))
    .filter((a) => !offeredIds.includes(a.id))
  if (!options.length) return null
  const idx = hashStr(`${isoNow}|${currentId}|${options.length}`) % options.length
  return options[idx]
}
```

- [ ] **Step 4: Run, pastikan pass**

Run: `npx vitest run src/lib/recommend.test.js`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/recommend.js src/lib/recommend.test.js
git commit -m "feat: deterministic daily recommendation"
```

---

### Task 5: Layout components + bottom nav + router

**Files:**
- Create: `src/lib/router.js`
- Create: `src/components/layout.js`
- Create: `src/lib/router.test.js` (opsional, menguji parseRoute saja)

**Interfaces:**
- Produces:
  - `parseRoute(hash) → { name: 'home'|'progress'|'profil'|'onboarding'|'activity', id?: string }`
  - `navigate(path: string)` (set `location.hash`)
  - `renderLayout(app, { active: string, children: string })` → string HTML shell: header? (tidak di semua halaman), nav bawah 3 tab (Home/Progress/Profil) dengan Lucide icon; tombol aktif warnanya beda.
  - `icon(name)` helper → Mengembalikan string SVG lucide agar dipakai di template string.

- [ ] **Step 1: Write test gagal `src/lib/router.test.js`**

```js
import { describe, it, expect } from 'vitest'
import { parseRoute } from './router'

describe('parseRoute', () => {
  it('home', () => expect(parseRoute('#/home')).toEqual({ name: 'home' }))
  it('progress', () => expect(parseRoute('#/progress')).toEqual({ name: 'progress' }))
  it('profil', () => expect(parseRoute('#/profil')).toEqual({ name: 'profil' }))
  it('onboarding', () => expect(parseRoute('#/onboarding')).toEqual({ name: 'onboarding' }))
  it('activity dengan id', () => expect(parseRoute('#/activity/masuk-keluar')).toEqual({ name: 'activity', id: 'masuk-keluar' }))
  it('route tidak dikenal -> home', () => expect(parseRoute('#/nonesense')).toEqual({ name: 'home' }))
  it('hash kosong -> home', () => expect(parseRoute('')).toEqual({ name: 'home' }))
})
```

- [ ] **Step 2: Run, pastikan fail**

Run: `npx vitest run src/lib/router.test.js`
Expected: FAIL.

- [ ] **Step 3: Write `src/lib/router.js`**

```js
export const parseRoute = (hash = location.hash) => {
  const [name, id] = hash.replace(/^#\//, '').split('/')
  if (name === 'activity') return { name: 'activity', id }
  if (['home', 'progress', 'profil', 'onboarding'].includes(name)) return { name }
  return { name: 'home' }
}
```

- [ ] **Step 4: Run, pastikan pass**

Run: `npx vitest run src/lib/router.test.js`
Expected: PASS.

- [ ] **Step 5: Write `src/components/layout.js`**

```js
const ICONS = { home: 'House', progress: 'Sprout', profil: 'UserRound' }
export const navItem = ({ name, label, active }) => `
  <a href="#/${name}" class="flex flex-col items-center gap-0.5 py-1 px-4 min-h-[44px] justify-center ${
    active ? 'text-black' : 'text-black/50'
  }">
    <i data-lucide="${ICONS[name]}" class="w-6 h-6"></i>
    <span class="text-xs font-semibold">${label}</span>
  </a>
`

export const renderLayout = ({ children, active = 'home', hideNav = false }) => `
  <div class="min-h-dvh bg-paper text-ink max-w-md mx-auto flex flex-col">
    <main class="flex-1 px-4 pt-4 pb-24">${children}</main>
    ${
      hideNav
        ? ''
        : `<nav class="fixed bottom-0 inset-x-0 max-w-md mx-auto bg-paper border-t-2 border-black flex justify-around shadow-[0_-4px_0_#111]">
            ${navItem({ name: 'home', label: 'Home', active: active === 'home' })}
            ${navItem({ name: 'progress', label: 'Progress', active: active === 'progress' })}
            ${navItem({ name: 'profil', label: 'Profil', active: active === 'profil' })}
          </nav>`
    }
  </div>
`
```
> Setelah render, `main.js` memanggil `createIcons()` untuk mengaktifkan tag `<i data-lucide>`.

- [ ] **Step 6: Commit**

```bash
git add src/lib/router.js src/lib/router.test.js src/components/layout.js
git commit -m "feat: router + layout + bottom nav"
```

---

### Task 6: Views — onboarding, home, activity, progress, profil + wiring di main.js

**Files:**
- Create: `src/views/onboarding.js`
- Create: `src/views/home.js`
- Create: `src/views/activity.js`
- Create: `src/views/progress.js`
- Create: `src/views/profile.js`
- Modify: `src/main.js`

**Interfaces:**
- Consumes: semua dari Task 1–5.
- Produces:
  - `renderOnboarding(): string` — form nama + tanggal lahir; submit → `setChild` → navigate `#/home`.
  - `renderHome(context): string` — sapaan, card rekomendasi hari ini, tombol "Ide lain?" (sekali), statistik mini.
  - `renderActivity(id, context): string` — jika id tidak dikenal/umur tak cocok → return null (main redirect home). Detail + tombol Selesai → `addPlayRecord` → navigate progress.
  - `renderProgress(context): string` — jumlah main bulan ini, Play Garden stage emoji, rentang hari.
  - `renderProfile(context): string` — data anak, Export/Import JSON, tombol reset.
  - `appState()` helper → membungkus getChild/age/rekomendasi yang dibutuhkan view (boleh di `src/lib/app.js`).

- [ ] **Step 1: Write `src/lib/app.js` (state context helper)**

```js
import { getChild, getPlayCountThisMonth } from './storage'
import { computeAgeMonths, ageBucketFor, eligibleActivities } from '../data/activities'
import { dailyRecommendation, nextAlternative } from './recommend'

export const appState = () => {
  const child = getChild()
  if (!child) return { child: null }
  const months = computeAgeMonths(child.birthDate)
  const bucket = ageBucketFor(months)
  const pool = bucket ? eligibleActivities(bucket) : []
  const isoNow = new Date().toISOString().slice(0, 10)
  return {
    child,
    bucket,
    pool,
    isoNow,
    playedThisMonth: getPlayCountThisMonth(isoNow)
  }
}
```

> Catatan: kelak view-level daily offer tersimpan via `getDailyOffers`/`pushDailyOffer` (Task 3). Helpers ber-urutan tetap di view.

- [ ] **Step 2: Write `src/views/onboarding.js`**

```js
import { setChild } from '../lib/storage'
import { computeAgeMonths, ageBucketFor } from '../data/activities'
import { renderLayout } from '../components/layout'

export const renderOnboarding = () => renderLayout({
  hideNav: true,
  children: `
    <div class="rounded-2xl border-2 border-black bg-[#FACC15] shadow-[4px_4px_0_#111] p-5 mb-6">
      <h1 class="text-2xl font-bold">Hari Ini Main Apa?</h1>
      <p class="font-medium">Setiap hari, satu ide bermain untuk si kecil.</p>
    </div>
    <form id="onboard-form" class="space-y-4">
      <label class="block">
        <span class="font-semibold">Nama si kecil</span>
        <input id="child-name" required type="text" placeholder="mis. Raka"
          class="mt-1 w-full rounded-xl border-2 border-black bg-white px-3 py-2.5 min-h-[44px] font-medium focus:outline-none focus:ring-4 focus:ring-pink-300" />
      </label>
      <label class="block">
        <span class="font-semibold">Tanggal lahir</span>
        <input id="child-birth" required type="date"
          class="mt-1 w-full rounded-xl border-2 border-black bg-white px-3 py-2.5 min-h-[44px] font-medium focus:outline-none focus:ring-4 focus:ring-pink-300" />
      </label>
      <p id="onboard-error" class="hidden text-sm font-semibold text-red-600"></p>
      <button type="submit"
        class="w-full rounded-xl border-2 border-black bg-[#FBCFE8] px-4 py-3 min-h-[48px] font-bold shadow-[4px_4px_0_#111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none">
        Mulai bermain
      </button>
    </form>
  `
})

export const initOnboarding = () => {
  document.getElementById('onboard-form').addEventListener('submit', (e) => {
    e.preventDefault()
    const name = document.getElementById('child-name').value.trim()
    const birth = document.getElementById('child-birth').value
    const months = computeAgeMonths(birth)
    const bucket = ageBucketFor(months)
    const err = document.getElementById('onboard-error')
    if (!name || !birth) { err.textContent = 'Lengkap keduanya ya, Bunda.'; err.classList.remove('hidden'); return }
    if (!bucket || months < 6) {
      err.textContent = 'Aktivitas ini untuk anak 6–24 bulan. Mohon periksa tanggal lahirnya ya.'
      err.classList.remove('hidden')
      return
    }
    setChild({ name, birthDate: birth })
    location.hash = '#/home'
  })
}
```

- [ ] **Step 3: Write `src/views/home.js`**

```js
import { getChild, getDailyOffers, pushDailyOffer, getPlayCountThisMonth, getPlayedIdsLast7Days } from '../lib/storage'
import { computeAgeMonths, ageBucketFor, eligibleActivities } from '../data/activities'
import { dailyRecommendation, nextAlternative } from '../lib/recommend'
import { renderLayout } from '../components/layout'

const pickToday = () => {
  const child = getChild()
  const isoNow = new Date().toISOString().slice(0, 10)
  const bucket = ageBucketFor(computeAgeMonths(child.birthDate))
  const pool = bucket ? eligibleActivities(bucket) : []
  const playedIds = getPlayedIdsLast7Days(isoNow)
  const offeredIds = getDailyOffers(isoNow)
  return dailyRecommendation({ pool, playedIds, offeredIds, isoNow })
}

const changeIdea = (view) => {
  const child = getChild()
  const isoNow = new Date().toISOString().slice(0, 10)
  const bucket = ageBucketFor(computeAgeMonths(child.birthDate))
  const pool = bucket ? eligibleActivities(bucket) : []
  const playedIds = getPlayedIdsLast7Days(isoNow)
  const offeredIds = getDailyOffers(isoNow)
  const current = view.querySelector('[data-activity]')?.dataset.activity
  const next = nextAlternative({ pool, playedIds, offeredIds, isoNow, currentId: current })
  if (next) pushDailyOffer(isoNow, next.id)
  view.innerHTML = cardFor(next, true)
  wireShare(view)
}

// cardFor(next, changed): render HTML card aktivitas (kunung, judul, durasi, skill chips) —
// tombol "Mulai bermain" -> `#/activity/{id}`; tombol kecil "Ide lain?" (Senyawa/RefreshCw icon)
// hanya muncul saat `!changed` ATAU saat masih ada alternatif.
```

> Card rekomendasi mengikuti PRD §11: card kuning besar, border-2 black, hard shadow, judul, durasi (jam icon), skill chips (Lucide), tombol "Mulai bermain". Statistik bawah: "X aktivitas bulan ini". Event handler `initHome()` men-delegate klik ke `ModalIdea` yang memanggil `changeIdea`.

- [ ] **Step 4: Write `src/views/activity.js`**

Tampilkan dari `id` (lookup ACTIVITIES): judul, durasi, energi, lokasi, bahan chips, langkah (numbered), parent script block, "Kalau anak tidak mau?" block, tombol "Selesai ✓" → `addPlayRecord(id)` → `location.hash = '#/progress'`.

Jika id tidak ditemukan ATAU `!activity.ageBuckets.includes(currentBucket)`: return null (main.js redirect `#/home`).

- [ ] **Step 5: Write `src/views/progress.js`**

Play Garden stage dari `getMonthlyPlayDates(isoNow).size`:
- 0 → `🌱` (Tahap 1)
- 1–6 → `🌱`
- 7–13 → `🌿`
- 14–29 → `🌳`
- 30+ → `🌸`

Teks: `"${child.name} sudah bermain ${N}× bulan ini."` + bar progres chunky. Jangan pernah tampilkan persentase kemampuan anak.

- [ ] **Step 6: Write `src/views/profile.js`**

Tampil nama + umur. Tombol "Export backup" (Blob download `main-apa-backup.json`) & input file "Import backup" (`importBackupJSON`, tampilkan error/sukses). Tombol lain: "Ubah data anak" → redirect onboarding (setChild menimpa).

- [ ] **Step 7: Rewire `src/main.js`**

```js
import './style.css'
import { createIcons } from 'lucide'
import { parseRoute } from './lib/router'
import { getChild } from './lib/storage'
import { renderOnboarding, initOnboarding } from './views/onboarding'
import { renderHome, initHome } from './views/home'
import { renderActivity, initActivity } from './views/activity'
import { renderProgress } from './views/progress'
import { renderProfile, initProfile } from './views/profile'

const app = document.querySelector('#app')

const render = () => {
  const route = parseRoute()
  if (!getChild() && route.name !== 'onboarding') { location.hash = '#/onboarding'; return }
  let html, init
  switch (route.name) {
    case 'onboarding': html = renderOnboarding(); init = initOnboarding; break
    case 'home': html = renderHome(); init = initHome; break
    case 'activity': html = renderActivity(route.id); init = initActivity; break
    case 'progress': html = renderProgress(); break
    case 'profil': html = renderProfile(); init = initProfile; break
  }
  app.innerHTML = html
  createIcons()
  init?.()
}

window.addEventListener('hashchange', render)
render()
```

> Catatan: `renderActivity` mengembalikan string atau `null` (redirect home) sesuai langkah 4; `initHome`/`initActivity`/`initProfile` mengikat event handler setelah render.

- [ ] **Step 8: Verifikasi manual + unit**

Run: `npx vitest run`
Expected: seluruh test pass.

Run: `npm run dev`, buka browser. Manual check:
1. Masuk onboarding → buat profil → home tampil rekomendasi.
2. Buka detail → selesai → progress.
3. Hafalkan rekomendasi hari ini; refresh → sama.
4. Profil → export → import (paste balik) → data lanjut.
5. Route salah `#/xyz` → home.

- [ ] **Step 9: Commit**

```bash
git add src/
git commit -m "feat: views + app wiring (onboarding, home, activity, progress, profil)"
```

---

### Task 7: Share card ke WhatsApp (viral loop) + PWA polish

**Files:**
- Create: `src/views/share.js` atau tambahan helper di `activity.js`
- Modify: `src/views/activity.js` (tombol share di detail + setelah selesai), `src/main.js`

**Interfaces:**
- Produces: `shareActivity(activity)` → pakai `navigator.share` bila ada; fallback `window.open('https://wa.me/?text=' + encodeURIComponent(text))`.

- [ ] **Step 1: Implement `shareActivity`**

```js
export const shareActivity = (activity) => {
  const text = `Hari ini aku main "${activity.title}" sama si kecil! 🧸\n\n${activity.steps.slice(0, 2).join('\n')}\n\nBekerja dengan benda di rumah aja. Coba juga: mainapa.web.app`
  if (navigator.share) {
    navigator.share({ title: 'Hari Ini Main Apa?', text }).catch(() => {})
  } else {
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank')
  }
}
```

> Ponytail note: PRD §10 membayangkan card *gambar*. MVP cukup share teks dengan tautan (Web Share API sudah generate preview). Gambar card bisa ditambahkan nanti dengan canvas — add when: share conversion yang terukur.

- [ ] **Step 2: Tambah tombol share**

Di `activity.js`: tombol kecil "Bagikan" (ikon Share2 dari lucide) di samping judul. Di halaman progress setelah `Selesai`: CTA besar "Kirim ke Bunda lain" → `shareActivity(activity)`.

- [ ] **Step 3: Install prompt (opsional, ringan)**

Di `main.js`: tangkap `beforeinstallprompt`, tampilkan banner kecil "Pasang aplikasi" pada kunjungan ke-2+ (marshal di localStorage `hima:visitCount`). Sederhana: setelah 2 kunjungan, jika `deferredPrompt` ada, render tombol.

- [ ] **Step 4: Verifikasi + commit**

Run: `npm run build` → lulus.
Run manual: share di browser desktop membuka WhatsApp; di mobile membuka share sheet.
Run: `npx vitest run` → pass.
Commit: `git commit -m "feat: share to whatsapp + install prompt"`

---

### Task 8: Final verification & polish

- [ ] **Step 1: Atur paket ikon sesuai PRD §11** — pastikan seluruh ikon UI dari Lucide, tidak ada emoji UI (emoji hanya konten/Play Garden).
- [ ] **Step 2: Audit aksesibilitas dasar** — HTML heading order, label form, touch target, focus ring.
- [ ] **Step 3: Run `npm run build` + `npx vitest run` → semua pass.**
- [ ] **Step 4: README singkat** (cara run: `npm i && npm run dev`).
- [ ] **Step 5: Commit final** `chore: mvp polish`.