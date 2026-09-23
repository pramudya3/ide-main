# AGENTS.md — Ide Main

PWA React + TypeScript untuk ide bermain harian anak usia 6 bulan hingga 5 tahun (6–60 bulan), untuk orang tua Indonesia.

## Perintah

- `npm run dev` — server lokal
- `npm run build` — build + PWA (wajib hijau sebelum selesai)
- `npm run typecheck` — cek tipe `tsc --noEmit` (wajib hijau sebelum selesai)
- `npx vitest run` — seluruh tes (wajib hijau sebelum selesai)
- Setiap tugas wajib: tes → implementasi → `npx vitest run` + `npm run typecheck` + `npm run build` → commit.

## Aturan Umum Codebase

- **Tanpa komentar kode** kecuali diminta.
- **UI berbahasa Indonesia** (tidak ada teks Inggris di antarmuka).
- Vite + React + TypeScript SPA. Tanpa React Router/Redux — router hash sendiri (`useHashRoute`), state via store. **Jangan tambah dependency** untuk yang bisa ±40 baris stdlib.
- Nama konstanta/fungsi `camelCase`, komponen React `PascalCase`, file `multi-word.ts(x)`. Tes `*.test.ts(x)` di samping file.
- Ikon: komponen SVG sendiri di `src/components/icons/`. Jangan pakai lucide/emoji untuk ikon UI.
- State & data hanya via `src/store/` (IndexedDB, kunci `hima:*`, migrasi sekali jalan dari localStorage lama). Jangan menulis storage langsung di screen.
- **Keamanan Kredensial (.env)**: Dilarang keras mengekspos, mencetak isi nilai, meng-commit, atau membocorkan file `.env`, secret API keys, server keys, token, atau kredensial rahasia apa pun ke output publik, pesan git, file kode publik, log, atau ke luar sistem pengguna. Pastikan file `.env` selalu berada di `.gitignore`.

## Standar Konten & Kurikulum (Pediatrik & Tauhid)

Semua materi aktivitas bermain wajib mematuhi standar berikut:

### 1. Integritas Tauhid (Zero Non-Tauhid)
- **Haram menyandarkan penciptaan kepada alam**: Dilarang menggunakan frasa personifikasi seperti *"ciptaan alam"*, *"ibu pertiwi"*, *"mother nature"*, *"alam mengatur"*, dsb.
- **Gunakan konsep ketauhidan yang lurus**: Jika merujuk keindahan ciptaan (bunga, langit, manusia), selalu nisbatkan kepada Tuhan (*"Ciptaan Tuhan yang indah"*), rasa syukur (*"Alhamdulillah"* / *"Syukur"*), atau kekaguman netral (*"Wah indahnya"*).
- **Bebas takhayul & mistis**: Tidak boleh memasukkan ramalan zodiak, nasib, dewa/dewi, keberuntungan mistis, atau konsep animisme/dinamisme.

### 2. Standar Medis & Pediatrik (WHO, CDC Milestones, AAP)
- Berbasis pedoman **WHO/UNICEF Care for Child Development (CCD)**, **CDC Developmental Milestones**, dan **American Academy of Pediatrics (AAP)** untuk anak usia 6–60 bulan (bayi, batita, dan prasekolah hingga 5 tahun).
- **Bebas Screen Time**: Stimulasi 100% interaksi fisik nyata orang tua–anak di dunia nyata. HP hanya sebagai panduan awal orang tua lalu ditaruh.
- **Keamanan Anak (Safety First)**: Tidak ada benda kecil berbahaya tertelan (*choking hazard*) tanpa pengawasan ketat, tidak ada sudut tajam, tidak ada cairan beracun/kimia.
- **Kategori Stimulasi & Sensorik yang Diakomodasi**:
  - **Motorik Kasar**: *Tummy time*, merangkak, mendaki rintangan bantal, berdiri bertopang, melangkah, jinjit, menendang, melompat katak, berjalan mundur, keseimbangan satu kaki.
  - **Motorik Halus**: *Raking grasp* ke *pincer grasp*, memindahkan benda, menjepit, meronce, merobek, memutar tutup toples, memegang krayon, menggunting kertas tumpul, melipat kertas.
  - **Sensorik**: Taktil/rabaan (halus, kasar, basah, kenyal), visual (kontras, bayangan, cermin), auditori (bunyi gemerisik, perkusi ritmis), penciuman alami (aroma buah segar, pandan).
  - **Bahasa & Sosial-Emosional**: Tiruan ekspresi wajah, suara hewan/kendaraan, kontak mata, giliran respon (*serve-and-return*), empati (menyayangi boneka), *pretend play* (koki cilik, dokter boneka, pasar-pasaran), kalimat 2–3 kata hingga cerita bersambung.
- **Ketersediaan Materi**: Minimal 100 aktivitas per rentang usia (`6-9`, `9-12`, `12-18`, `18-24`, `24-36`, `36-48`, `48-60`).
- **Pemanfaatan Benda di Rumah**: 100% mengutamakan benda yang sudah ada di rumah (tanpa alat, kardus, kaus kaki, gelas plastik, sendok, bantal, air suam kuku). Tidak membebani orang tua untuk belanja mainan mahal.

### 3. Standar Bahasa & Diksi Positif (Parenting Ramah Anak & Kesantunan)
- **Bebas Kata Agresif**: Hindari kata-kata bertendensi kekerasan atau agresi seperti *"pukul"*, gantikan dengan kata yang lebih positif dan lembut seperti *"tepuk"*, *"ketuk"*, atau *"sentuh"*.
- **Kesantunan & Kehalusan Ungkapan**: Hindari kata yang kurang pantas atau berkonotasi negatif (misal: jangan gunakan kata *"telanjang"*, gunakan *"tanpa alas kaki"* atau *"langsung menyentuh"*).
- **Kosakata Ramah Batita & Konteks Budaya**: Gunakan kosakata yang mudah dipahami orang tua dan anak, peniruan suara hewan yang akrab dan menyenangkan bagi keluarga Indonesia (seperti kucing *"meong"*, sapi *"moo"*, bebek *"kwek-kwek"*).
- **Nada Bicara Positif & Menghargai**: Instruksi orang tua (*parentScript*) selalu bernada hangat, riang, tidak menuntut/memaksa, serta menumbuhkan rasa percaya diri anak.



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

- Font tunggal **Nunito** (variable 400–900), self-host di `public/fonts/` (`@font-face`, `font-display: swap`) → dipakai via `--font-sans`. Tanpa CDN font agar offline penuh.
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

- Child: `{ id: string, name: string, bucket: string }`, bucket ∈ `['6-9','9-12','12-18','18-24','24-36','36-48','48-60']` (konstanta `BUCKETS` + `bucketLabel` di `src/lib/child.ts`). Anak tersimpan sebagai daftar (`getChildren`); yang ikut main via `activeIds` (1 = solo, >1 = main bersama).
- Rekomendasi harian: `dailyRecommendation` di `src/lib/recommend.ts` — deterministik (hash tanggal). Jangan ubah logika engine. Pool bersama = `jointPool` (irisan bucket, fallback gabungan bila kosong).
- Preferensi harian: `getTodayPrefs`/`setTodayPrefs` per tanggal (`hima:todayPrefs`); `setTodayPrefs(isoNow, null)` menghapus.
- Backup: `version: 2` (`children` + `activeIds` + `history`); impor `version: 1` lama tetap diterima. Validasi bucket saat impor.
- Routing: hash `#/route` / `#/activity/{id}` via `useHashRoute`.

## Struktur

- `src/lib/` — logika murni ter-type (tanpa DOM, mudah dites)
- `src/store/` — IndexedDB + hook `useStore` (satu-satunya akses data)
- `src/router/` — hook `useHashRoute`
- `src/components/` — `AppShell`, primitif UI, `icons/` SVG
- `src/screens/` — layar per rute (lazy per route)
- `src/data/activities.ts` — dataset aktivitas + metadata