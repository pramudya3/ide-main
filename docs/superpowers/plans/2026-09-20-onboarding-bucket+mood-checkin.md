# Onboarding Age-Range + Daily Mood Check-in Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Onboarding memilih range umur (bukan tanggal lahir) dan Home menampilkan check-in harian (mood, durasi, lokasi, preferensi) sebelum rekomendasi, agar aktivitas cocok dengan keadaan anak.

**Architecture:** Bucket umur disimpan langsung di child (`{ name, bucket }`), menghapus kalkulasi `computeAgeMonths`/`ageBucketFor`. Rekomendasi tetap engine pure deterministik; jawaban check-in memfilter pool lewat helper `filterByPrefs` sebelum `dailyRecommendation`. Jawaban per-hari disimpan di localStorage pola `dailyOffers`.

**Tech Stack:** Vite + vanilla JS, Tailwind v4, lucide, vitest+jsdom.

**Spec:**
- `docs/superpowers/specs/2026-09-20-onboarding-age-range-design.md`
- `docs/superpowers/specs/2026-09-20-mood-checkin-design.md`

## Global Constraints

- Nama tampilan/bucket: `6-9`, `9-12`, `12-18`, `18-24` (string, persis nilai `ageBuckets`).
- `prefs` shape selalu: `{ mood, duration, location, preference }`; nilai `'bebas'` = tanpa filter.
- Nilai mood: `ceria|santai|ngantuk|rewel`. Durasi: `5|10|15|bebas`. Lokasi: `dalam|luar|bebas`. Preferensi: `tenang|aktif|bebas`.
- `dailyRecommendation` / `nextAlternative` TIDAK diubah — filter terjadi sebelum dipanggil.
- Versi backup tetap `1`; child = `{ name, bucket }`.
- Semua kopi UI Bahasa Indonesia.
- Ikon lucide baru harus terdaftar di `src/lib/icons.js` (guard `icons.test.js`).

## Review Focus

- Onboarding tanpa nama atau tanpa range terpilih → pesan error, tidak simpan.
- Bucket yang tidak dikenal (mis. dari backup rusak selain `string`) → import ditolak.
- Pool hasil `filterByPrefs` kosong → rileks bertahap, tetap ≥1; gabungan mustahil (semua `bebas` + bucket valid) → tidak null dari filter.
- Check-in hari ini: jawaban beda tanggal tidak bocor antar hari; `Lewati` = tanpa filter.
- Home dengan prefs vs tanpa prefs: render benar, self-reported. `reset` check-in via tombol Ubah beres-beres state siapa-siapa.

---
### Task 1: Age-range onboarding — child `{ name, bucket }`

**Files:**
- Modify: `src/data/activities.js` (hapus `ageBucketFor`, `computeAgeMonths`)
- Modify: `src/data/activities.test.js` (hapus tes keduanya)
- Modify: `src/views/onboarding.js` (kartu range umur)
- Modify: `src/views/home.js` (greeting `Umur X–Y bulan`)
- Modify: `src/views/profile.js` (umur dari bucket)
- Modify: `src/views/activity.js` (childBucket pakai `getChild().bucket`)
- Modify: `src/lib/storage.js` (`importBackupJSON` validasi bucket)
- Modify: `src/lib/storage.test.js` (fixture child + kasus import)
- Modify: `src/views/activity.view.test.js` (fixture child bucket)

**Interfaces:**
- Produces:
  - Child storage shape: `{ name: string, bucket: string }` (bucket ∈ 4 nilai di atas).
  - `BUCKETS = ['6-9', '9-12', '12-18', '18-24']` (konstanta di `src/views/onboarding.js`).
  - `bucketLabel(bucket)` → `'6–9 bulan'` dst (export dari `src/views/onboarding.js`; dipakai home & profile).

- [ ] **Step 1: Update test data — hapus age helpers di `activities.test.js`**

Hapus blok `describe('ageBucketFor')` dan `describe('computeAgeMonths')` dari `src/data/activities.test.js`.

- [ ] **Step 2: Update test storage — child ber-bucket**

Di `src/lib/storage.test.js`, ganti semua `setChild({ name: 'Raka', birthDate: '2025-01-15' })` dan harapan `getChild()` menjadi `{ name: 'Raka', bucket: '12-18' }`. Pada tes "menolak JSON rusak", tambah kasus baru:

```js
it('menolak backup dengan bucket tidak valid', () => {
  const res = importBackupJSON(JSON.stringify({ version: 1, child: { name: 'X', birthDate: '2025-01-15' }, history: [] }))
  expect(res.ok).toBe(false)
})
```

- [ ] **Step 3: Update test activity.view**

Di `src/views/activity.view.test.js`, ganti fixture:

```js
localStorage.setItem('hima:child', JSON.stringify({ name: 'Raka', bucket: '12-18' }))
```

Baris `renderActivity('masuk-keluar')` (bucket `12-18`) harus tetap render; `renderActivity('lihat-mainan-warna')` (bucket `6-9`) harus null.

- [ ] **Step 4: Run tests — pastikan FAIL**

Run: `npx vitest run`
Expected: FAIL — `src/data/activities.js` masih export helper yang tesnya sudah dihapus tidak apa; yang pasti fail: `getChild()` mengharapkan `birthDate` masih ada / `childBucket` membaca `birthDate` dari child (`undefined` → bucket null). (Storage `importBackupJSON` belum validasi bucket.)

- [ ] **Step 5: Implement — hapus age helpers di `activities.js`**

Hapus `ageBucketFor` dan `computeAgeMonths` (beserta JSDoc/baris) dari `src/data/activities.js`. Sisanya (ACTIVITIES, `eligibleActivities`, `ENERGY_META`, `SKILL_META`, `ACTIVITY_EMOJI`) tetap.

- [ ] **Step 6: Implement — storage validasi bucket**

Di `src/lib/storage.js` `importBackupJSON`, ganti blok validasi child:

```js
const VALID_BUCKETS = ['6-9', '9-12', '12-18', '18-24']
if (typeof data.child.name !== 'string' || typeof data.child.bucket !== 'string' || !VALID_BUCKETS.includes(data.child.bucket)) {
  return { ok: false, error: 'Data profil tidak valid.' }
}
```

- [ ] **Step 7: Implement — onboarding kartu range**

Tulis ulang `src/views/onboarding.js`:

```js
import { setChild } from '../lib/storage'
import { renderLayout } from '../components/layout'

export const BUCKETS = ['6-9', '9-12', '12-18', '18-24']
export const bucketLabel = (bucket) => `${bucket.replace('-', '–')} bulan`

const rangeCard = (bucket) => `
  <button type="button" data-bucket="${bucket}" class="checkin-option w-full rounded-xl border-2 border-black bg-white px-4 py-3 min-h-[44px] font-bold shadow-[4px_4px_0_#111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none">
    ${bucketLabel(bucket)}
  </button>`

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
      <fieldset>
        <legend class="font-semibold">Umur si kecil</legend>
        <p class="text-sm text-black/60 mb-2">Pilih rentang yang paling dekat.</p>
        <div class="grid grid-cols-2 gap-3">${BUCKETS.map(rangeCard).join('')}</div>
      </fieldset>
      <p id="onboard-error" class="hidden text-sm font-semibold text-red-600"></p>
      <button type="submit"
        class="w-full rounded-xl border-2 border-black bg-[#FBCFE8] px-4 py-3 min-h-[48px] font-bold shadow-[4px_4px_0_#111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none">
        Mulai bermain
      </button>
    </form>
  `
})

export const initOnboarding = () => {
  const err = document.getElementById('onboard-error')
  let selected = null
  if (err) { /* err exists after first render */ }
  document.querySelectorAll('[data-bucket]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selected = btn.dataset.bucket
      document.querySelectorAll('[data-bucket]').forEach((b) => b.classList.remove('bg-[#FACC15]'))
      btn.classList.add('bg-[#FACC15]')
    })
  })
  document.getElementById('onboard-form').addEventListener('submit', (e) => {
    e.preventDefault()
    const name = document.getElementById('child-name').value.trim()
    if (!name || !selected) {
      err.textContent = 'Lengkap nama dan pilih umur ya, Bunda.'
      err.classList.remove('hidden')
      return
    }
    setChild({ name, bucket: selected })
    location.hash = '#/home'
  })
}
```

Catatan: `initOnboarding` dipanggil sekali per render, jadi state `selected` boleh lokal.

- [ ] **Step 8: Implement — home & profile label umur + audit referensi helper**

`src/views/home.js` `renderHome`:
```js
const months = computeAgeMonths(child.birthDate)
...
<p class="text-sm font-medium">Umur ${months} bulan</p>
```
diganti:
```js
import { bucketLabel } from './onboarding'
...
<p class="text-sm font-medium">Umur ${bucketLabel(child.bucket)}</p>
```
(hapus import `computeAgeMonths` yang tak terpakai).

**Wajib juga (build akan rusak kalau tidak):** `cardFor` dan `changeIdea` di home.js masih memakai `ageBucketFor(computeAgeMonths(getChild().birthDate))` yang dihapus Task 1. Ganti keduanya dengan pool dari bucket langsung:
```js
const poolForBucket = () => {
  const b = getChild()?.bucket
  return b ? eligibleActivities(b) : []
}
```
- `cardFor` blok `hasAlt`: `poolForBucket()` menggantikan `eligibleActivities(ageBucketFor(computeAgeMonths(getChild().birthDate)))` (dan hapus `isoToday` duplikat bila ada).
- `changeIdea`: ganti blok penyusunan pool menjadi `const pool = poolForBucket()`; hapus import `computeAgeMonths, ageBucketFor` dari home.js (sisakan `eligibleActivities, ENERGY_META, SKILL_META, ACTIVITY_EMOJI`).

Catatan Task 4 akan mengganti `poolForBucket` dengan `todayPool` yang juga menghormati prefs.

`src/views/profile.js` `renderProfile`:
```js
const months = computeAgeMonths(child.birthDate)
<p class="text-sm font-medium text-black/60">${months} bulan • lahir ${child.birthDate}</p>
```
diganti:
```js
import { bucketLabel } from './onboarding'
<p class="text-sm font-medium text-black/60">${bucketLabel(child.bucket)}</p>
```
(hapus import `computeAgeMonths`).

- [ ] **Step 9: Implement — activity childBucket**

`src/views/activity.js`:
```js
const childBucket = () => ageBucketFor(computeAgeMonths(getChild()?.birthDate))
```
ganti menjadi:
```js
const childBucket = () => getChild()?.bucket ?? null
```
dan hapus import `computeAgeMonths, ageBucketFor` dari `activities.js` (sisakan `ACTIVITIES, ENERGY_META, SKILL_META, ACTIVITY_EMOJI`).

- [ ] **Step 10: Run tests + build — pastikan PASS**

Run: `npx vitest run && npm run build`
Expected: semua pass, build sukses.

- [ ] **Step 11: Commit**

```bash
git add src/
git commit -m "feat: onboarding age range (bucket child) replacing birthDate"
```

---
### Task 2: Storage — `todayPrefs` per tanggal

**Files:**
- Modify: `src/lib/storage.js`
- Modify: `src/lib/storage.test.js`

**Interfaces:**
- Produces:
  - `getTodayPrefs(isoNow: string): object | null` — prefs check-in untuk tanggal tsb, null bila belum.
  - `setTodayPrefs(isoNow: string, prefs: object | null)` — simpan object, atau hapus tanggal saat null.

- [ ] **Step 1: Write failing test**

Tambahkan di `src/lib/storage.test.js`:

```js
import { ..., getTodayPrefs, setTodayPrefs } from './storage'

describe('today prefs', () => {
  it('set & get per tanggal', () => {
    const p = { mood: 'ceria', duration: '10', location: 'dalam', preference: 'aktif' }
    setTodayPrefs('2026-01-15', p)
    expect(getTodayPrefs('2026-01-15')).toEqual(p)
  })
  it('kosong bila belum di-set / tanggal beda', () => {
    setTodayPrefs('2026-01-15', { mood: 'ceria' })
    expect(getTodayPrefs('2026-01-16')).toBeNull()
  })
  it('setTodayPrefs null menghapus', () => {
    setTodayPrefs('2026-01-15', { mood: 'ceria' })
    setTodayPrefs('2026-01-15', null)
    expect(getTodayPrefs('2026-01-15')).toBeNull()
  })
})
```

- [ ] **Step 2: Run, pastikan FAIL**

Run: `npx vitest run src/lib/storage.test.js` → FAIL (fungsi tak ada).

- [ ] **Step 3: Implement**

Di `src/lib/storage.js`:

```js
const PREFS_KEY = 'hima:todayPrefs'

export const getTodayPrefs = (isoNow = isoToday()) => read(PREFS_KEY, {})[isoNow] ?? null
export const setTodayPrefs = (isoNow, prefs) => {
  const all = read(PREFS_KEY, {})
  if (prefs === null) delete all[isoNow]
  else all[isoNow] = prefs
  write(PREFS_KEY, all)
}
```

- [ ] **Step 4: Run, pastikan PASS**

Run: `npx vitest run src/lib/storage.test.js` → PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/storage.js src/lib/storage.test.js
git commit -m "feat: per-day todayPrefs storage"
```

---
### Task 3: `filterByPrefs` + fallback rileks

**Files:**
- Modify: `src/lib/recommend.test.js`
- Modify: `src/lib/recommend.js`

**Interfaces:**
- Consumes: `ACTIVITIES` (data buckets/energy/durationMin/location).
- Produces: `filterByPrefs(pool: Array<Activity>, prefs: { mood?: string, duration?: string, location?: string, preference?: string }): Array<Activity>` — filter bertahap dengan rileks; selalu ≥1 bila pool awal tidak kosong.

- [ ] **Step 1: Write failing test**

Tambahkan di `src/lib/recommend.test.js`:

```js
import { dailyRecommendation, hashStr, nextAlternative, filterByPrefs } from './recommend'

const ALL = ACTIVITIES

describe('filterByPrefs', () => {
  it('durasi memfilter durationMin', () => {
    const res = filterByPrefs(ALL, { duration: '5' })
    expect(res.length).toBeGreaterThan(0)
    expect(res.every((a) => a.durationMin <= 5)).toBe(true)
  })
  it('lokasi dalam hanya indoor', () => {
    const res = filterByPrefs(ALL, { location: 'dalam' })
    expect(res.every((a) => a.location === 'indoor')).toBe(true)
  })
  it('mood ceria memilih energy active', () => {
    const res = filterByPrefs(ALL, { mood: 'ceria' })
    expect(res.length).toBeGreaterThan(0)
    expect(res.every((a) => a.energy === 'active')).toBe(true)
  })
  it('preferensi tenang memilih calm/chill', () => {
    const res = filterByPrefs(ALL, { preference: 'tenang' })
    expect(res.every((a) => a.energy === 'calm' || a.energy === 'chill')).toBe(true)
  })
  it('bebas tidak memfilter', () => {
    expect(filterByPrefs(ALL, { duration: 'bebas', location: 'bebas', preference: 'bebas' }).length).toBe(ALL.length)
  })
  it('rileks bertahap: kombinasi yang 0 tetap menghasilkan >=1', () => {
    // durasi 5 + mood rewel (calm) tidak ada aktivitas: rewel&calm ada tapi
    // aktivitas calm <=5 menit ADA (cilukba-saputangan calm 5). Gunakan
    // kasus yang pasti kosong: durasi '5' + mood 'ceria' (active) — tidak ada
    // active <=5 menit. Harus tetap >=1 dan semua <=5.
    const res = filterByPrefs(ALL, { mood: 'ceria', duration: '5' })
    expect(res.length).toBeGreaterThan(0)
    expect(res.every((a) => a.durationMin <= 5)).toBe(true)
  })
  it('pool kosong -> kosong', () => {
    expect(filterByPrefs([], {})).toEqual([])
  })
})
```

- [ ] **Step 2: Run, pastikan FAIL**

Run: `npx vitest run src/lib/recommend.test.js` → FAIL (`filterByPrefs` tak ada).

- [ ] **Step 3: Implement**

Tambahkan di `src/lib/recommend.js`:

```js
const energyFor = (prefs) => {
  const mood = prefs.mood
  if (mood === 'ceria') return 'active'
  if (mood === 'santai') return 'chill'
  if (mood === 'ngantuk' || mood === 'rewel') return 'calm'
  return null
}

export const filterByPrefs = (pool, prefs = {}) => {
  let filtered = pool

  const byPref = prefs.preference === 'tenang' ? (a) => a.energy === 'calm' || a.energy === 'chill'
    : prefs.preference === 'aktif' ? (a) => a.energy === 'active' || a.energy === 'chill'
    : null
  if (byPref) {
    const attempt = filtered.filter(byPref)
    if (attempt.length) filtered = attempt
  }

  const byMood = energyFor(prefs)
  if (byMood) {
    const attempt = filtered.filter((a) => a.energy === byMood)
    if (attempt.length) filtered = attempt
  }

  if (prefs.duration && prefs.duration !== 'bebas') {
    const max = Number(prefs.duration)
    const attempt = filtered.filter((a) => a.durationMin <= max)
    if (attempt.length) filtered = attempt
  }

  if (prefs.location && prefs.location !== 'bebas') {
    const want = prefs.location === 'luar' ? 'outdoor' : 'indoor'
    const attempt = filtered.filter((a) => a.location === want)
    if (attempt.length) filtered = attempt
  }

  return filtered
}
```

- [ ] **Step 4: Run, pastikan PASS**

Run: `npx vitest run src/lib/recommend.test.js` → PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/recommend.js src/lib/recommend.test.js
git commit -m "feat: filterByPrefs with staged relaxation"
```

---
### Task 4: Home — check-in harian + chip ringkas + tombol Ubah

**Files:**
- Modify: `src/views/home.js`
- Modify: `src/lib/storage.js` (tidak — sudah Task 2)
- Modify: `src/lib/icons.js` (bila ikon baru)
- Create: `src/views/home.checkin.test.js`

**Interfaces:**
- Consumes: `getTodayPrefs`, `setTodayPrefs`, `filterByPrefs`, `getPlayedIdsLast7Days`, `getDailyOffers`, `pushDailyOffer`, `bucketLabel`, `renderLayout`, `refreshIcons`.
- Produces: `renderHome()` dengan branch check-in; `initHome()` me-wire check-in.

**Konteks UI:**
- Kartu check-in: 4 kelompok pilihan satu-kolom (Mood 4 emoji, Durasi 4, Lokasi 3, Preferensi 3), tombol **"Lihat ide hari ini"** & **"Lewati"**.
- Kalau prefs = null (lewat): pakai pool penuh `eligibleActivities(bucket)`.
- Kalau prefs terisi: pool = `filterByPrefs(eligibleActivities(bucket), prefs)`.
- `pickToday` memakai pool terfilter tersebut.
- Chip ringkas di atas rekomendasi: `😄 · 10 mnt · Dalam · Aktif` + tombol **Ubah** (`setTodayPrefs(isoNow, null)` lalu re-render).

- [ ] **Step 1: Write failing test**

`src/views/home.checkin.test.js`:

```js
import { describe, it, expect, beforeEach } from 'vitest'
import { renderHome } from './home'

const child = () => localStorage.setItem('hima:child', JSON.stringify({ name: 'Raka', bucket: '9-12' }))

beforeEach(() => { localStorage.clear(); child() })

describe('renderHome check-in', () => {
  it('tanpa prefs hari ini -> menampilkan kartu check-in, tanpaChip', () => {
    const html = renderHome()
    expect(html).toContain('Bagaimana suasana si kecil')
    expect(html).not.toContain('data-prefs-summary')
  })
  it('dengan prefs hari ini -> menampilkan rekomendasi + chip', () => {
    const iso = new Date().toISOString().slice(0, 10)
    const prefs = { mood: 'ceria', duration: '10', location: 'dalam', preference: 'aktif' }
    localStorage.setItem('hima:todayPrefs', JSON.stringify({ [iso]: prefs }))
    const html = renderHome()
    expect(html).toContain('data-prefs-summary')
    expect(html).toContain('Mulai bermain')
  })
  it('check-in menampilkan opsi mood', () => {
    const html = renderHome()
    for (const label of ['ceria', 'santai', 'ngantuk', 'rewel']) {
      expect(html).toContain(label)
    }
  })
})
```

- [ ] **Step 2: Run, pastikan FAIL**

Run: `npx vitest run src/views/home.checkin.test.js` → FAIL (renderHome belum punya branch check-in).

- [ ] **Step 3: Implement**

Tulis ulang bagian-bagian `src/views/home.js`:

Tambahkan konstanta & helper:

```js
const MOODS = [
  { v: 'ceria', label: 'Ceria', emoji: '😄' },
  { v: 'santai', label: 'Santai', emoji: '🙂' },
  { v: 'ngantuk', label: 'Ngantuk', emoji: '😴' },
  { v: 'rewel', label: 'Rewel', emoji: '😫' }
]
const DURATIONS = [{ v: '5', label: '≤ 5 menit' }, { v: '10', label: '≤ 10 menit' }, { v: '15', label: '≤ 15 menit' }, { v: 'bebas', label: 'Aja' }]
const LOCATIONS = [{ v: 'dalam', label: 'Di dalam' }, { v: 'luar', label: 'Di luar' }, { v: 'bebas', label: 'Aja' }]
const PREFERENCES = [{ v: 'tenang', label: 'Tenang' }, { v: 'aktif', label: 'Aktif' }, { v: 'bebas', label: 'Bebas' }]

const optionBtn = (group, value, label) => `
  <button type="button" data-checkin="${group}" data-value="${value}"
    class="checkin-option rounded-xl border-2 border-black bg-white px-3 py-2.5 min-h-[44px] text-sm font-semibold shadow-[3px_3px_0_#111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none">
    ${label}
  </button>`

const groupBlock = (legend, options) => `
  <div>
    <p class="text-xs font-bold uppercase tracking-wide text-black/50 mb-1.5">${legend}</p>
    <div class="grid grid-cols-3 gap-2">${options.map((o) => optionBtn('mood', o.v, `${o.emoji ?? ''} ${o.label}`)).join('')}</div>
  </div>`

const checkinCard = () => {
  const mood = MOODS.map((o) => optionBtn('mood', o.v, `${o.emoji} ${o.label}`)).join('')
  const dur = DURATIONS.map((o) => optionBtn('duration', o.v, o.label)).join('')
  const loc = LOCATIONS.map((o) => optionBtn('location', o.v, o.label)).join('')
  const pre = PREFERENCES.map((o) => optionBtn('preference', o.v, o.label)).join('')
  return `
    <div id="checkin-card" class="rounded-2xl border-2 border-black bg-white shadow-[4px_4px_0_#111] p-5">
      <h2 class="text-lg font-bold">Bagaimana suasana si kecil?</h2>
      <p class="text-sm text-black/60">Pilih yang paling mendekati — rekomendasi akan menyesuaikan.</p>
      <div class="mt-4 space-y-4">
        <div><p class="text-xs font-bold uppercase tracking-wide text-black/50 mb-1.5">Mood</p><div class="grid grid-cols-2 gap-2">${mood}</div></div>
        <div><p class="text-xs font-bold uppercase tracking-wide text-black/50 mb-1.5">Waktu main</p><div class="grid grid-cols-4 gap-2">${dur}</div></div>
        <div><p class="text-xs font-bold uppercase tracking-wide text-black/50 mb-1.5">Lokasi</p><div class="grid grid-cols-3 gap-2">${loc}</div></div>
        <div><p class="text-xs font-bold uppercase tracking-wide text-black/50 mb-1.5">Jenis</p><div class="grid grid-cols-3 gap-2">${pre}</div></div>
      </div>
      <button id="checkin-go" disabled
        class="mt-4 w-full rounded-xl border-2 border-black bg-[#FBCFE8] px-4 py-3 min-h-[48px] font-bold shadow-[4px_4px_0_#111] disabled:opacity-40 disabled:shadow-none">Lihat ide hari ini</button>
      <button id="checkin-skip" class="mt-2 w-full rounded-xl border-2 border-black bg-white px-4 py-2 min-h-[44px] text-sm font-semibold">Lewati</button>
    </div>`
}
```

Ubah nilai-previews:

```js
const prefsSummary = (prefs) => {
  const m = MOODS.find((o) => o.v === prefs.mood)
  const d = DURATIONS.find((o) => o.v === prefs.duration)
  const l = LOCATIONS.find((o) => o.v === prefs.location)
  const p = PREFERENCES.find((o) => o.v === prefs.preference)
  return `${m?.emoji ?? ''} ${d?.label ?? ''} · ${l?.label ?? ''} · ${p?.label ?? ''}`.trim()
}
```

Pilih pool & pickToday:

```js
const todayPool = (isoNow) => {
  const child = getChild()
  if (!child?.bucket) return []
  const base = eligibleActivities(child.bucket)
  const prefs = getTodayPrefs(isoNow)
  return prefs ? filterByPrefs(base, prefs) : base
}
const pickToday = () => {
  const isoNow = isoToday()
  const playedIds = getPlayedIdsLast7Days(isoNow)
  const offeredIds = getDailyOffers(isoNow)
  return dailyRecommendation({ pool: todayPool(isoNow), playedIds, offeredIds, isoNow })
}
```

Cari `const groupBlock = ...` di template di atas — HAPUS fungsi `groupBlock` yang tidak terpakai (semua grup diedit inline di `checkinCard`).

Ubah `cardFor` `hasAlt` dan `changeIdea` agar memakai pool terfilter:

`cardFor` blok `hasAlt` saat ini:
```js
const hasAlt = !!nextAlternative({
  pool: eligibleActivities(ageBucketFor(computeAgeMonths(getChild().birthDate))),
  playedIds: getPlayedIdsLast7Days(isoToday()),
  offeredIds: getDailyOffers(isoToday()),
  isoNow: isoToday(),
  currentId: activity.id
})
```
ganti jadi `pool: todayPool(isoToday())` (dan hapus sisa referensi `eligibleActivities(ageBucketFor(...))` bila masih ada).

`changeIdea` saat ini menyusun pool dari bucket; ganti blok:
```js
const pool = todayPool(isoNow)
```
(hapus baris `const bucket = ...` dan `eligibleActivities(bucket)`.)

Ubah `renderHome`:

```js
export const renderHome = () => {
  const child = getChild()
  const isoNow = isoToday()
  const prefs = getTodayPrefs(isoNow)
  const rec = pickToday()
  const played7 = getPlayedIdsLast7Days(isoNow).size
  const header = `
    <header class="mb-4">
      <p class="text-sm font-medium text-black/60">Selamat datang 👋</p>
      <h1 class="text-2xl font-bold">Hai, ${child.name}!</h1>
      <p class="text-sm font-medium">Umur ${bucketLabel(child.bucket)}</p>
    </header>`
  if (!prefs) {
    return renderLayout({ active: 'home', children: `${header}<p class="mb-2 text-sm font-semibold">Sebelum ide hari ini</p><div id="checkin-card-wrap">${checkinCard()}</div>` })
  }
  return renderLayout({
    active: 'home',
    children: `
      ${header}
      <div class="mb-2 flex items-center justify-between rounded-xl border-2 border-black bg-[#FCF4D4] px-3 py-2 text-sm font-semibold shadow-[3px_3px_0_#111]">
        <span data-prefs-summary>${prefsSummary(prefs)}</span>
        <button id="prefs-edit" class="rounded-lg border-2 border-black bg-white px-2 py-1 text-xs font-bold">Ubah</button>
      </div>
      <p class="mb-2 text-sm font-semibold">Ide untuk hari ini</p>
      <div id="idea-slot">${cardFor(rec)}</div>
      <div class="mt-4 flex items-center gap-2 rounded-xl border-2 border-black bg-white px-4 py-3 shadow-[4px_4px_0_#111] text-sm font-semibold">
        <i data-lucide="Sprout" class="w-5 h-5"></i>
        ${played7} aktivitas dimainkan 7 hari terakhir
      </div>`
  })
}
```

Ubah `initHome` — tambah wiring check-in:

```js
export const initHome = () => {
  const view = document.getElementById('idea-slot')
  if (view) {
    view.addEventListener('click', (e) => {
      if (e.target.closest('#idea-btn')) changeIdea(view)
    })
  }

  const isoNow = isoToday()
  const selected = {}

  const go = document.getElementById('checkin-go')
  const refreshGo = () => { go.disabled = !(selected.mood && selected.duration && selected.location && selected.preference) }
  document.querySelectorAll('[data-checkin]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selected[btn.dataset.checkin] = btn.dataset.value
      document.querySelectorAll(`[data-checkin="${btn.dataset.checkin}"]`).forEach((b) => b.classList.remove('bg-[#FACC15]'))
      btn.classList.add('bg-[#FACC15]')
      refreshGo()
    })
  })
  go?.addEventListener('click', () => {
    setTodayPrefs(isoNow, selected)
    location.reload()
  })
  document.getElementById('checkin-skip')?.addEventListener('click', () => {
    setTodayPrefs(isoNow, null) /* null = lewati sehingga getTodayPrefs null = pool penuh */
    location.reload()
  })
  document.getElementById('prefs-edit')?.addEventListener('click', () => {
    setTodayPrefs(isoNow, null)
    location.reload()
  })
}
```

> Catatan: `setTodayPrefs(isoNow, null)` menghapus kunci tanggal → `getTodayPrefs` null → flow "belum dijawab" → kartu check-in muncul lagi.

- [ ] **Step 4: Run tests**

Run: `npx vitest run src/views/home.checkin.test.js` dan `npx vitest run`
Expected: PASS (cek test harapkan string `data-prefs-summary`, tombol, label).

- [ ] **Step 5: Build**

Run: `npm run build` → sukses.

- [ ] **Step 6: Commit**

```bash
git add src/
git commit -m "feat: daily mood check-in before recommendation"
```

---
### Task 5: Verifikasi akhir

**Files:** tidak ada perubahan kode.

- [ ] **Step 1: Run seluruh suite + build**

Run: `npx vitest run && npm run build`
Expected: semua tes pass, build sukses.

- [ ] **Step 2: Cek manual ringkas di browser**

`npm run dev`:
1. Onboarding → tanpa nama/umur: error muncul. Pilih nama + range → masuk Home.
2. Home hari pertama → kartu check-in tampil. Klik semua opsi → "Lihat ide hari ini" aktif → rekomendasi + chip tampil.
3. "Ubah" → check-in tampil lagi.
4. "Lewati" → rekomendasi langsung (pool penuh).
5. Profil → tampil `9–12 bulan`.
6. Buka detail aktivitas → sesuai bucket. Route `#/xyz` → home.

- [ ] **Step 3: Commit bila ada sisa**

```bash
git add -A
git commit -m "chore: final verify" # hanya jika ada perubahan yang belum ter-commit
```

---