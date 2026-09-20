# AGENTS.md — Hari Ini Main Apa?

PWA vanilla-JS untuk ide bermain harian bayi 6–24 bulan, untuk orang tua Indonesia.

## Perintah

- `npm run dev` — server lokal
- `npm run build` — build + PWA (wajib hijau sebelum selesai)
- `npx vitest run` — seluruh tes (wajib hijau sebelum selesai)
- Setiap tugas wajib: tes → implementasi → `npx vitest run` + `npm run build` → commit.

## Aturan Umum Codebase

- **Tanpa komentar kode** kecuali diminta.
- **UI berbahasa Indonesia** (tidak ada teks Inggris di antarmuka).
- Vanilla JS, tanpa framework. **Jangan tambah dependency** untuk yang bisa 5 baris stdlib.
- Nama konstanta/fungsi `camelCase`, file `multi-word.js`. Tes `*.test.js` di samping file.
- Ikon: lucide. Setiap `data-lucide="Nama"` di view/komponen **wajib didaftarkan** di `src/lib/icons.js` (guard test `src/lib/icons.test.js` akan gagal kalau tidak).
- State & data hanya via `src/lib/storage.js` (kunci localStorage `hima:*`). Jangan menulis localStorage langsung di view.

## Design System (Candy Pop)

Token warna didefinisikan di `src/style.css` `@theme` dan dipakai sebagai contoh `bg-candy-peach`, `border-ink`. **Jangan hardcode hex di markup** — pakai token.

### Palet

| Token | Hex | Posisi |
|-------|-----|--------|
| `paper` | `#FFF6EE` | Background (cream hangat) |
| `ink` | `#2D2A26` | Teks + border (hitam lembut) |
| `candy-peach` | `#FFC7A6` | Aksen oranye muda |
| `candy-lime` | `#D7F5A8` | Aksen hijau muda |
| `candy-sky` | `#A8DFF7` | Aksen biru muda |
| `candy-lav` | `#E2CCFF` | Aksen ungu muda |
| `candy-pink` | `#FFC7D3` | Aksen pink |
| `candy-yellow` | `#FFE28A` | Aksen kuning (CTA utama) |
| `candy-mint` | `#BAF0DD` | Aksen hijau segar (sukses/selesai) |

Warna latar `bg-white` dipakai untuk kartu putih. Teks muted: `text-ink/50`, `text-ink/60`.

### Tipografi

- Font tunggal **Nunito** (variable 400–900), di-import di `index.html` → dipakai via `--font-sans`.
- Skala:
  - Halaman judul: `text-2xl font-extrabold` (24px) atau `text-3xl` untuk hero
  - Judul kartu/seksi: `text-lg font-extrabold`
  - Body: `text-base font-medium` / `font-semibold`
  - Kecil / muted: `text-sm`, label uppercase: `text-xs font-extrabold uppercase tracking-wide text-ink/50`

### Tombol (`.btn`)

Kelas dasar `btn` di `style.css`: berbentuk pil radius `rounded-2xl`, `border-2 border-ink`, bayangan offset `3px`–`4px`, `min-h-[48px]`, teks `font-extrabold`, efek tekan (translate + shadow hilang, durasi ~120ms). Varian:

- `.btn-full` — lebar penuh
- `.btn-white` — bg putih
- `.btn-yellow`, `.btn-pink`, `.btn-mint`, `.btn-lime`, `.btn-peach`, `.btn-sky`, `.btn-lav` — bg aksen permen
- CTA utama (Mis. "Mulai bermain", "Lihat ide hari ini"): `.btn btn-yellow` atau `.btn btn-pink`
- Tombol pilihan/opsi check-in: `.checkin-option` (gaya seperti btn tapi bayangan 3px); state terpilih via `.is-selected` (definisi di `style.css`) — jangan pakai toggle utilitas `bg-*` untuk state karena urutan CSS Tailwind tidak dijamin.

Target sentuh **≥ 44px**. Teks tombol selalu `font-extrabold`.

### Kartu (`.card`)

Radius `rounded-3xl`, `border-2 border-ink`, bg putih, shadow offset. Dua pola aksen:
- Pita atas: `.card.band-candy-<nama>` (garis aksen warna 10px di tepi atas via box-shadow inset)
- Kartu solid: `.card.card-candy-<nama>` (latar penuh aksen permen)

Aturan: hero banner / tahap progress memakai kartu solid; kartu info rincian memakai putih + pita.

### Chip / Pills (`.chip`)

`inline-block rounded-full border-2 border-ink bg-white px-2.5 py-1 text-xs font-semibold`. Untuk skill, bahan, dan label kecil.

### Input

`.input`: radius `rounded-xl`, `border-2 border-ink`, `bg-white`, `min-h-[44px]`, `px-3 py-2.5`, `focus:ring-4` aksen permen. Label di atas dengan `font-semibold`.

## Animasi (Moderat)

Semua animasi **wajib** dihormati oleh `prefers-reduced-motion` (sudah global di `style.css`).

- Tekan tombol: squish (translate + shadow hilang) — via `.btn`
- Masuk kartu: `card-enter` (fade + naik 12px, 300ms ease-out)
- Emoji ambient: `emoji-kid` (goyang lembut, 3s loop) di kartu aktivitas/progress
- Hanya animasi dengan fungsi; jangan tambahkan animasi dekoratif tanpa tujuan.

## Data & Aturan Bisnis

- Child: `{ name: string, bucket: string }`, bucket ∈ `['6-9','9-12','12-18','18-24']` (konstanta `BUCKETS` + `bucketLabel` di `src/views/onboarding.js`).
- Rekomendasi harian: `dailyRecommendation` di `src/lib/recommend.js` — deterministik (hash tanggal). Jangan ubah logika engine.
- Preferensi harian: `getTodayPrefs`/`setTodayPrefs` per tanggal (`hima:todayPrefs`); `setTodayPrefs(isoNow, null)` menghapus.
- Backup: `version: 1`, validasi bucket saat impor.
- Routing: hash `#/route` / `#/activity/{id}` via `src/lib/router.js`.

## Struktur

- `src/lib/` — logika murni + storage (tanpa DOM, mudah dites)
- `src/components/layout.js` — shell halaman + navigasi
- `src/views/` — render → HTML string + `init*()` wiring event
- `src/data/activities.js` — dataset aktivitas + metadata