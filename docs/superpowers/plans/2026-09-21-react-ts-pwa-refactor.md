# Vite + React + TS SPA PWA Refactor Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refactor total vanilla JS → Vite + React + TypeScript SPA PWA. UI mengikuti `idemain-reference-ui.png` (kartu pastel, CTA kuning, bottom-nav pil), ikon menu digambar ulang sebagai komponen SVG React dari `svg-list.png`, offline-first penuh (font lokal + IndexedDB + Workbox precache). Cakupan: paritas fitur saat ini + Mode Main fokus. Favorit / Rutinitas / Barang-di-Rumah penuh ditunda.

**Architecture:** SPA statis 100% (tanpa SSR, tanpa backend). `src/lib/*` murni diport ke TS tanpa ubah algoritma (`dailyRecommendation` deterministik tetap). Router = hash hook sendiri (`useHashRoute`, port `src/lib/router.js`). State = IndexedDB (wrapper vanilla) + migrasi sekali jalan dari kunci `hima:*` + hook `useStore` via `useSyncExternalStore`. Tulis storage hanya lewat store. Code-split per route via `React.lazy`.

**Tech Stack:** Vite 6, React 18, TypeScript strict, Tailwind CSS v4 (`@tailwindcss/vite`), `vite-plugin-pwa` (Workbox), `vitest` + jsdom + Testing Library (hanya untuk layar kritis). Deps baru: `react`, `react-dom`, `@vitejs/plugin-react`. Dev-deps baru: `typescript`, `@types/react`, `@types/react-dom`. **Lepas `lucide`.**

**Spec / referensi:**
- `new-prd.md`, `design-app.md`
- `idemain-reference-ui.png` (18 layar, yang dibangun: Splash, Onboarding 1–4, Home/Hari Ini, Main Sekarang, Detail, Mode Main, Selesai Bermain, Jelajah/Library, Profil, Progress, Share Card)
- `svg-list.png` (acuan visual ikon saja, background hitam — tidak dipakai langsung)

## Global Constraints

- Semua kopi UI Bahasa Indonesia. Standar Tauhid & pediatrik `AGENTS.md` tetap berlaku untuk konten.
- Bucket: `6-9`, `9-12`, `12-18`, `18-24` (string). `BUCKETS` + `bucketLabel` pindah ke `src/lib/child.ts`.
- `dailyRecommendation` / `nextAlternative` / `filterByPrefs` / `quickPlayPicker` TIDAK diubah algoritmanya — hanya port TS + tipe.
- Backup tetap `version: 1`, shape `{ name, bucket }` — kompatibel impor lama yang valid; backup rusak ditolak tanpa menimpa data.
- Token warna Candy Pop dari `src/style.css` `@theme` dipertahankan; tidak ada hex di markup; `.btn`, `.card`, `.chip`, `.input`, `.checkin-option.is-selected` dipakai ulang.
- Ikon UI = komponen SVG sendiri di `src/components/icons/` (BUKAN lucide, BUKAN emoji). Emoji hanya di konten aktivitas & Play Garden.
- Touch target ≥ 44px, `prefers-reduced-motion` dihormati, `min-h-dvh` + `max-w-md` phone frame.
- Riwayat cap 400 entri. Aktivitas di luar bucket → tidak muncul & redirect home.
- Bundle awal < 150 KB gzip; tidak ada dep baru selain yang disetujui. Skrip gerbang: `npx vitest run` + `npm run build` + `npm run typecheck` hijau sebelum commit.

## Review Focus

- Migrasi `hima:*` → IDB: data lama tidak hilang; dua kali migrasi idempoten; backup lama valid tetap bisa diimpor.
- Pool kosong (bucket tanpa aktivitas / semua dimainkan 7 hari): tampil pesan istirahat, tidak crash, tidak render `undefined`.
- Rekomendasi deterministik per tanggal; "Ide lain" tidak mengulang tawaran hari yang sama.
- Offline penuh: kunjungan pertama online → matikan jaringan → reload + navigasi + catat selesai tetap jalan; font tetap tampil tanpa CDN.
- Route salah / id aktivitas tak dikenal / bucket tak cocok → redirect `#/home`, bukan layar putih.
- Typecheck ketat lolos (`strict`, `noUnusedLocals`).

---

### Task 0: Amandemen AGENTS.md + baseline hijau

**Files:**
- Modify: `AGENTS.md`
- Modify: `package.json` (nanti di Task 1, bukan di sini)

**Interfaces:** Produces: aturan repo sinkron dengan stack baru.

- [ ] **Step 1: Catat baseline hijau**
- Run: `npx vitest run && npm run build`. Expected: hijau (repo vanilla saat ini).
- [ ] **Step 2: Amandemen `AGENTS.md`**
- Ubah blok aturan: vanilla → Vite + React + TS; lucide → SVG sendiri di `src/components/icons/`; tambah skrip `npm run typecheck`; storage tetap hanya via store (`src/store/`); pertahankan larangan dep baru & aturan konten Tauhid/pediatrik & design system.
- [ ] **Step 3: Commit**
- `git add AGENTS.md && git commit -m "chore: amend rules for react ts pwa refactor"`

---

### Task 1: Scaffold React + TS + PWA config

**Files:**
- Modify: `package.json`, `vite.config.js` → `vite.config.ts`, `index.html`
- Create: `tsconfig.json`, `tsconfig.node.json`, `src/vite-env.d.ts`, `src/main.tsx`, `src/app.tsx`
- Delete (akhir task, setelah ikon siap di Task 5): tidak hapus dulu agar build tidak merah di tengah

**Interfaces:** Produces: `npm run dev|build|typecheck|test`; plugin React + Tailwind + VitePWA aktif.

- [ ] **Step 1: Install deps**
- Run: `npm i react react-dom && npm i -D @vitejs/plugin-react typescript @types/react @types/react-dom`
- [ ] **Step 2: Write `tsconfig.json`** (strict, `verbatimModuleSyntax`, `noUnusedLocals`, `jsx: react-jsx`, `types: [vite/client]`); `tsconfig.node.json` untuk config.
- [ ] **Step 3: Write `vite.config.ts`** — port config lama + `react()`; perluas VitePWA: `globPatterns` tambah `woff2`, `runtimeCaching` font lokal `CacheFirst`, `navigateFallback: index.html`. Manifest + start_url tetap `/#/home`.
- [ ] **Step 4: Tambah skrip `typecheck: tsc --noEmit`** di `package.json`.
- [ ] **Step 5: Write `src/main.tsx`** (mount `App` ke `#app`, render `InstallBanner`/`UpdatePrompt` holder); **Write `src/app.tsx`** stub (tampilkan "MainApa React" + outlet route kosong).
- [ ] **Step 6: Verifikasi**
- Run: `npm run typecheck && npm run build`. Expected: hijau.
- [ ] **Step 7: Commit**
- `git add -A && git commit -m "chore: scaffold react ts pwa"`

---

### Task 2: Tipe inti + port lib murni ke TS

**Files:**
- Create: `src/lib/types.ts`
- Port (JS→TS, algoritma identik): `src/lib/recommend.ts`, `src/lib/filter.ts`, `src/lib/skillStats.ts`, `src/lib/child.ts` (`BUCKETS`, `bucketLabel`), `src/data/activities.ts` (hanya tambah tipe + hapus helper umur bila masih ada sisa — TIDAK ubah dataset 128 item)
- Rename test: `*.test.js` → `*.test.ts`, perbaiki import
- Modify: `src/router/useHashRoute.ts` (baru, port `parseRoute` + listener hash)

**Interfaces:** Produces: tipe `Bucket, Child, Activity, PlayRecord, TodayPrefs`; fungsi pure ter-type; hook `useHashRoute(): { name, id? }`.

- [ ] **Step 1: Write `src/lib/types.ts`** — `Bucket = '6-9'|...`, `Child = { name, bucket }`, `Activity` (shape dataset), `PlayRecord { date, activityId, mood?, behaviors? }`, `Route`.
- [ ] **Step 2: Port `recommend.ts`, `filter.ts`, `skillStats.ts`, `child.ts`** — tambah anotasi tipe, nol perubahan logika. `useHashRoute.ts` port `parseRoute` + `useSyncExternalStore`/`useState+effect` pada `hashchange`.
- [ ] **Step 3: Port `activities.ts`** — dataset byte-identik (128 item), export `ACTIVITIES, eligibleActivities, ENERGY_META, SKILL_META, ACTIVITY_EMOJI` ter-type.
- [ ] **Step 4: Rename & sesuaikan semua `*.test.ts`** lama (activities, filter, recommend, skillStats, router→useHashRoute pure `parseRoute`).
- [ ] **Step 5: Verifikasi**
- Run: `npx vitest run && npm run typecheck`. Expected: hijau, jumlah test sama dengan baseline.
- [ ] **Step 6: Commit**
- `git add src/lib src/data src/router && git commit -m "feat: port pure libs to ts with types"`

---

### Task 3: Store offline-first (IDB + migrasi hima:* + backup)

**Files:**
- Create: `src/store/idb.ts` (wrapper vanilla `get/set` ±40 baris, DB `hima`, store `kv`)
- Create: `src/store/store.ts` (API: `getChild/setChild, getHistory/addPlayRecord, getPlayedIdsLast7Days, getMonthlyPlayRecords/Dates, getDailyOffers/pushDailyOffer, getTodayPrefs/setTodayPrefs, exportBackupJSON/importBackupJSON, migrateFromLocalStorage`)
- Create: `src/store/useStore.ts` (hook baca reaktif)
- Create: `src/store/store.test.ts`

**Interfaces:** Kunci IDB sama dengan `hima:*`; `migrateFromLocalStorage()` idempoten; backup JSON `version: 1` kompatibel dua arah.

- [ ] **Step 1: Write failing test `store.test.ts`** — set/get child+history+prefs+dailyOffers per tanggal; cap 400; export→import round-trip; import rusak/bucket salah ditolak tanpa menimpa; migrasi dari `localStorage hima:child/history` terisi.
- [ ] **Step 2: Run, pastikan FAIL** (`npx vitest run src/store/store.test.ts`).
- [ ] **Step 3: Implement `idb.ts` + `store.ts` + `useStore.ts`** — logika port dari `src/lib/storage.js` (cap, set 7-hari, `todayPrefs` null=menghapus) dengan backend IDB async + cache memori sinkron untuk render.
- [ ] **Step 4: Run, pastikan PASS** (`npx vitest run src/store/store.test.ts` + full suite).
- [ ] **Step 5: Commit** — `git add src/store && git commit -m "feat: idb offline store with hima migration"`

---

### Task 4: Tema + AppShell + primitif UI

**Files:**
- Modify: `src/style.css` (port penuh dari CSS lama — token, `.btn`, `.card`, `.chip`, `.input`, `.checkin-option`, animasi, reduced-motion)
- Create: `src/components/Ui.tsx` (`Btn, Card, Chip, Field, PageHeader`)
- Create: `src/components/AppShell.tsx` (frame `max-w-md`, `BottomNav` pil putih 4 tab: Home/Koleksi/Progress/Profil)
- Create: `src/components/InstallBanner.tsx`, `UpdatePrompt.tsx`

**Interfaces:** `AppShell({ active, children })`; nav memakai ikon SVG Task 5 (sementara boleh placeholder sampai Task 5 selesai dalam task yang sama sebelum commit).

- [ ] **Step 1: Port `style.css`** — tidak ada perubahan visual vs baseline.
- [ ] **Step 2: Implement `Ui.tsx` + `AppShell.tsx`** — kelas token (`bg-candy-yellow`, `border-ink`), target ≥44px, teks Indonesia.
- [ ] **Step 3: Implement `InstallBanner` (kunjungan ke-2+, `beforeinstallprompt`) + `UpdatePrompt` (Workbox `needRefresh`)**.
- [ ] **Step 4: Verifikasi** — `npm run typecheck && npm run build` hijau.
- [ ] **Step 5: Commit** — `git add src/style.css src/components && git commit -m "feat: candy-pop shell and ui primitives"`

---

### Task 5: 12 ikon SVG React (gaya svg-list.png)

**Files:**
- Create: `src/components/icons/` — `Home.tsx, Jelajah.tsx, Progress.tsx, Profil.tsx, MainSekarang.tsx, Durasi.tsx, DalamRumah.tsx, LuarRumah.tsx, Bola.tsx, Kardus.tsx, Buku.tsx, Gelas.tsx, index.ts`
- Delete: `src/lib/icons.js`, `src/lib/icons.test.js`; Modify: hapus dep `lucide` dari `package.json`; ganti semua `data-lucide` (tidak ada lagi di React)
- Create: `src/components/icons/icons.test.tsx` (render tiap ikon tanpa crash + punya `<title>`/aria-label)

**Interfaces:** Tiap ikon: props `{ className? }`, `viewBox 0 0 48 48`, palet pastel referensi (peach/lime/sky/lav/pink/yellow/mint + ink outline).

- [ ] **Step 1: Gambar ulang 12 ikon** sesuai `svg-list.png` (rumah peach, kaca pembesar biru, kecambah, hijab profil, tombol play hijau, jam kuning, rumah-biru dalam, pohon luar, bola pantai, kardus, buku ungu, gelas biru).
- [ ] **Step 2: Write test render ikon** — FAIL dulu, lalu PASS setelah implementasi.
- [ ] **Step 3: Hapus `lucide`** (`npm rm lucide`), hapus `src/lib/icons.*`, pastikan tidak ada sisa `data-lucide` (`rg data-lucide src` kosong).
- [ ] **Step 4: Verifikasi** — `npx vitest run && npm run typecheck && npm run build`.
- [ ] **Step 5: Commit** — `git add -A && git commit -m "feat: pastel svg icon set replacing lucide"`

---

### Task 6: Font self-host + PWA offline hardening

**Files:**
- Create: `public/fonts/` (Nunito subset latin `woff2` 400/700/800) + `@font-face` di `style.css`
- Modify: `index.html` (hapus Google Fonts, tambah `apple-touch-icon`, `theme-color #FFF6EE`)
- Modify: `vite.config.ts` (final Workbox config), `public/icon.svg` (ikon App-Icon referensi bila perlu)

**Interfaces:** Tidak ada API baru; hasil: first-visit precache shell+data+font.

- [ ] **Step 1: Unduh & subset font** ke `public/fonts/`, tulis `@font-face` dengan `font-display: swap`.
- [ ] **Step 2: Bersihkan `index.html`** dari CDN font.
- [ ] **Step 3: Finalisasi Workbox** (precache `**/*.{js,css,html,svg,png,woff2}`, font `CacheFirst` 1 tahun).
- [ ] **Step 4: Uji offline manual** — `npm run build && npm run preview`: kunjungi sekali → airplane mode → reload + pindah 4 tab + buka aktivitas tetap jalan + font benar.
- [ ] **Step 5: Commit** — `git add -A && git commit -m "feat: self-hosted fonts and offline-hardened pwa"`

---

### Task 7: Splash + Onboarding wizard (4 langkah)

**Files:**
- Create: `src/screens/Splash.tsx, Onboarding.tsx` (+ `Onboarding.test.tsx` minimal: tanpa nama/bucket → error, lengkap → `setChild` + navigasi `#/home`)

**Interfaces:** Wizard: 1 sambutan → 2 nama+tanggal lahir→bucket (`BUCKETS`) → 3 durasi → 4 benda di rumah → "Lihat ide hari ini". Simpan `Child { name, bucket }` via store.

- [ ] **Step 1: Write failing test**, **Step 2: implement**, **Step 3: PASS** (`npx vitest run src/screens/Onboarding.test.tsx`).
- [ ] **Step 4: Commit** — `git add src/screens && git commit -m "feat: splash and 4-step onboarding"`

---

### Task 8: Home / Hari Ini + Main Sekarang

**Files:**
- Create: `src/screens/Home.tsx` (+ `Home.test.tsx`: tanpa prefs → kartu check-in; dengan prefs → chip ringkas + rekomendasi + tombol `Mulai bermain`; pool kosong → pesan istirahat)
- Reuse: `todayPool` (bucket + `filterByPrefs`), `pickToday`, `changeIdea` ("Ide lain", push offer)

**Interfaces:** Header sapaan + kartu kuning rekomendasi + modal `Main Sekarang` (Tanpa Alat / Benda Rumah via `quickPlayPicker`) + strip 7-hari.

- [ ] **Step 1–3: test FAIL → implement → PASS.**
- [ ] **Step 4: Commit** — `git add src/screens/Home.tsx ... && git commit -m "feat: home today plus quick play"`

---

### Task 9: Detail + Mode Main + Selesai Bermain

**Files:**
- Create: `src/screens/Activity.tsx, PlayMode.tsx, Done.tsx` (+ `Activity.test.tsx`: id tak dikenal/bucket tak cocok → null/redirect; timer render `MM:SS`; simpan respons → `addPlayRecord` + ke progress)

**Interfaces:** Detail (meta durasi/energi/lokasi, bahan chips, langkah, parent-script, kalau-tidak-mau + variasi, tombol share) → Mode Main (overlay fokus + timer jeda/reset + langkah singkat) → Done (mood `sangat-tertarik|tertarik|biasa|tidak-tertarik` + behaviors multi-pilih + Simpan/Lewati).

- [ ] **Step 1–3: test FAIL → implement → PASS.**
- [ ] **Step 4: Commit** — `git add src/screens && git commit -m "feat: activity detail play mode and done"`

---

### Task 10: Jelajah/Library + Progress + Profil + Share

**Files:**
- Create: `src/screens/Library.tsx, Progress.tsx, Profile.tsx`; Reuse/port: share via `navigator.share` fallback WhatsApp (`wa.me`)
- Test: `Library.test.tsx` (filter bucket/benda/fokus + reset), `store.test.ts` sudah mencakup backup

**Interfaces:** Library (grup Usia/Benda/Fokus + hitung hasil + kartu hasil); Progress (Taman Benih→Mekar, 30-hari bar, fokus skill, CTA share); Profil (avatar inisial, export/import JSON, ubah data, hapus semua).

- [ ] **Step 1–3: test FAIL → implement → PASS.**
- [ ] **Step 4: Commit** — `git add src/screens && git commit -m "feat: library progress profile share"`

---

### Task 11: Wiring App + hapus vanilla + verifikasi akhir

**Files:**
- Modify: `src/app.tsx` (route map + `React.lazy` + guard belum-onboarding), `src/main.tsx` final
- Delete: `src/main.js`, `src/views/`, `src/components/layout.js`, `src/lib/storage.js`, `src/lib/icons.*` (jika sisa)

**Interfaces:** Tidak ada API baru; hasil: tidak ada sisa vanilla/JS-lama (`rg "data-lucide|from 'lucide'|views/" src` kosong).

- [ ] **Step 1: Wire routes + hapus kode lama.**
- [ ] **Step 2: Gerbang hijau penuh** — Run: `npx vitest run && npm run typecheck && npm run build`. Expected: semua hijau.
- [ ] **Step 3: QA manual** — onboarding→home→detail→mode main→selesai→progress→library→profil→backup; route salah→home; airplane-mode pass; Lighthouse PWA ≥90; cek tidak ada teks Inggris di UI; cek bundle awal.
- [ ] **Step 4: Commit final** — `git add -A && git commit -m "feat: react ts spa pwa parity complete"`

---

## Acceptance Criteria

- [ ] `npx vitest run`, `npm run typecheck`, `npm run build` hijau.
- [ ] Paritas fitur + Mode Main jalan di React TS; rekomendasi deterministik tidak berubah.
- [ ] Data lama `hima:*` termigrasi; backup v1 dua arah.
- [ ] Offline penuh setelah kunjungan pertama; font lokal; install/update prompt jalan.
- [ ] UI Indonesia, token Candy Pop, ikon SVG sendiri, sentuh ≥44px.
