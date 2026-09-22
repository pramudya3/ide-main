# Implementation Plan: Redesain UI/UX Mengacu pada Mockup Referensi (`idemain-reference-ui.png`)

Dokumen ini merinci rencana implementasi langkah demi langkah untuk menyelaraskan antarmuka pengguna (UI) dan pengalaman pengguna (UX) aplikasi **IdeMain** dengan mockup referensi di `idemain-reference-ui.png`.

---

## 1. Ringkasan Desain & Perubahan Filosofis

### Perubahan Visual Utama
1. **Transisi Gaya Visual**:
   - Dari gaya *Candy Pop / Neo-brutalism* (border hitam tebal 2px, hard offset box-shadow `4px 4px 0 #2D2A26`) menuju **Soft Clean Pastel & Warm Minimalist**:
     - Sudut sangat membulat (*extra rounded*, radius 20px–28px).
     - Border lembut tipis atau borderless dengan *subtle shadow / elevation*.
     - Palet warna lembut: Kuning hangat pastel (`#FED166` / `#FFD56B`), warm cream background (`#FAF7F2`), sage green untuk Mode Main (`#7BA883` / `#A3C9A8`), coral lembut (`#FF8C82`), dan teks netral hangat (`#2D2A26` / `#4A453E`).
2. **Kesesuaian Fitur & Komponen**:
   - Menghadirkan seluruh 17 tampilan layar sesuai mockup: Onboarding berkesinambungan, Home ceria, Filter Cepat ("Main Sekarang"), Detail Aktivitas dengan icon bulat, Mode Main layar penuh ber-timer, Selesai Bermain dengan 4 mood & checklist, Jelajah/Library komprehensif, Gamifikasi "Taman Bermain" di Progress, hingga Profil & Kartu Share.

---

## 2. Rencana Tahapan Eksekusi (Phase-by-Phase)

### FASE 1: Fondasi Token Desain & Primitif UI (`src/style.css` & `src/components/Ui.tsx`)
- [ ] **1.1 Token Warna & Tipografi**:
  - Perbarui token warna CSS di `@theme`: `--color-paper` ke warm pastel cream `#FAF7F2`, `--color-candy-yellow` ke `#FED166`, tambahkan `--color-sage` / `--color-sage-soft` untuk Mode Main.
- [ ] **1.2 Penyesuaian Komponen Primitif (`.btn`, `.card`, `.chip`)**:
  - Ganti hard shadow offset hitam menjadi subtle soft shadow (`box-shadow: 0 4px 14px rgba(0,0,0,0.05)` atau varian pastel border halus).
  - Buat komponen `Card` lebih rounded (`rounded-3xl`), latar putih bersih dengan padding lega.
  - Sediakan varian tombol `.btn-yellow`, `.btn-white`, `.btn-soft-sage`.
- [ ] **1.3 Verifikasi Tes Unit & Komponen UI**:
  - Pastikan pengujian `Ui.test` dan icon tetap hijau.

---

### FASE 2: Layar Utama (Home) & Bottom Navigation
- [ ] **2.1 Header Personal & Salam**:
  - *"Selamat pagi, Bunda! 👋"* dengan nama anak & usia (contoh: *"Aisyah • 14 bulan"*).
- [ ] **2.2 Hero Card "Ide Bermain Hari Ini"**:
  - Badge header atas: *"IDE BERMAIN HARI INI"* + tag rekomendasi.
  - Integrasi ilustrasi/gambar ramah batita (koleksi aset visual aktivitas).
  - Judul aktivitas tebal + metadata chip: `⏱️ 5 menit`, `🏡 Indoor` / `🌳 Outdoor`.
  - Tombol CTA utama oranye/kuning melengkung: *"Mulai bermain →"*.
- [ ] **2.3 Widget Ringkasan Mingguan**:
  - Kartu sederhana: *"Minggu ini: 3x bermain • 12 menit"* dengan ikon tunas/daun hijau.
- [ ] **2.4 Bottom Navigation Bar**:
  - 4 Tab: **Home**, **Jelajah** (icon search/koleksi), **Progress** (icon tunas/grafik), **Profil**.
  - Gaya floating pill putih dengan rounded lembut dan active state berwarna kuning/sage.

---

### FASE 3: Alur Onboarding (5 Langkah Sesuai Referensi)
- [ ] **3.1 Splash Screen & Welcome Screen**:
  - Logo MainYuk / IdeMain dengan ilustrasi ibu & batita bermain balok.
  - Subtitle: *"Setiap hari, satu ide bermain untuk si kecil."*
  - Tombol CTA: *"Mulai"*.
- [ ] **3.2 Step Profil Anak**:
  - Input nama si kecil + Date Picker tanggal lahir yang elegan.
  - Widget preview otomatis usia anak (avatar anak + teks *"Aisyah sekarang 14 bulan"*).
- [ ] **3.3 Step Preferensi Durasi Bermain**:
  - Pilihan kartu vertikal estetik: `5 menit`, `10 menit`, `15 menit`, `20+ menit`.
- [ ] **3.4 Step Barang di Rumah**:
  - Grid 3 kolom item rumah dengan ikon bulat (Bola, Kardus, Buku, Gelas plastik, Sendok, Kain, Boneka, Balok, Tidak ada alat khusus).

---

### FASE 4: Alur Bermain (Detail, Mode Main & Selesai)
- [ ] **4.1 Layar "Main Sekarang" (Filter Cepat)**:
  - Header *"← Main Sekarang"*.
  - Pilihan durasi horizontal, kondisi anak (⚡ Aktif, ☕ Santai, 🥱 Mulai bosan), grid barang di rumah.
  - Tombol *"Cari aktivitas"*.
- [ ] **4.2 Layar Detail Aktivitas**:
  - Foto/ilustrasi aktivitas di bagian atas dengan tombol *Back* & *Love/Favorit*.
  - Metadata usia, durasi, lokasi.
  - Seksi *"Yang dibutuhkan"* dengan icon bulat barang.
  - Seksi *"Yang dilatih"* dengan chip kategori skill.
  - Seksi *"Cara bermain"* berangka lingkaran kuning (1, 2, 3, 4).
  - Tombol bawah *"Mulai bermain"*.
- [ ] **4.3 Mode Main Imersif**:
  - Latar sage green lembut.
  - Timer hitung mundur besar (`⏱️ 05:00`).
  - Kartu putih melengkung berisi checklist langkah bermain.
  - Tombol tutup `✕` di kanan atas.
- [ ] **4.4 Layar Selesai Bermain**:
  - Ilustrasi perayaan gembira (*"Hebat! Kalian sudah bermain selama 5 menit."*).
  - Pemilihan respons anak (4 emoji ekspresif: Sangat tertarik, Tertarik, Biasa saja, Tidak tertarik).
  - Checklist perilaku (Mencoba sendiri, Meniru, Mengulang aktivitas, Menunjuk, Mengucapkan sesuatu).
  - Tombol simpan.

---

### FASE 5: Jelajah (Library) & Gamifikasi "Perjalanan Bermain" (Progress)
- [ ] **5.1 Layar Jelajah**:
  - Input search bar *"Cari aktivitas..."*.
  - Filter chips rapi: Usia, Durasi, Lokasi, Energi, Fokus.
  - List card aktivitas dengan thumbnail mini, info durasi/usia, dan panah navigasi.
- [ ] **5.2 Layar Perjalanan Bermain (Progress)**:
  - Tracker mingguan kalender (Sen, Sel, Rab, Kam, Jum, Sab, Min).
  - Gamifikasi visual **"Taman Bermain"** (ilustrasi taman bunga tumbuh mekar berdasarkan aktivitas yang terselesaikan).
  - Rekap skill yang dieksplorasi (Sosial, Bahasa, Motorik, Kognitif).
  - Riwayat aktivitas terakhir.

---

### FASE 6: Layar Profil, Sub-Fitur & Share Card
- [ ] **6.1 Profil Anak**:
  - Header profil + kartu rangkuman fokus & mingguan.
  - Menu navigasi: Aktivitas Favorit, Berdasarkan Rutinitas, Barang di Rumah, Reminder, Pengaturan, Tentang Aplikasi.
- [ ] **6.2 Share Card**:
  - Desain kartu share estetik dengan kutipan parenting (*"Main sederhana, waktu bersama."*) siap bagikan ke WhatsApp/Instagram.

---

## 3. Standar Kualitas & Verifikasi

1. **Aturan `AGENTS.md`**:
   - Bahasa Indonesia 100% pada antarmuka.
   - Tanpa komentar kode tambahan di codebase.
   - Integritas Tauhid & keselamatan anak (0% screen time untuk batita).
2. **Kriteria Hijau (Wajib Lulus di Setiap Commit)**:
   - `npx vitest run` (168+ tes lulus)
   - `npm run typecheck` (`tsc --noEmit` lulus)
   - `npm run build` (Vite build & PWA manifest sukses)

---

## 4. FASE 7: Production Readiness & Cloudflare Deployment

### 4.1 Serverless Payment Endpoint (`functions/api/` atau `api/`)
- [ ] Pindahkan endpoint Midtrans (`/api/charge-qris` & `/api/check-status`) dari plugin Vite ke Serverless Function (Cloudflare Pages Functions di folder `functions/api/` atau Vercel `api/`).
- [ ] Pastikan environment variable server-side aman (`MIDTRANS_SERVER_KEY`, `MIDTRANS_IS_PRODUCTION`).

### 4.2 Penguncian Keamanan Database & RLS
- [ ] Kunci update kolom `profiles.is_pro` agar tidak bisa diubah langsung dari client browser.
- [ ] Update status Pro hanya melalui verifikasi webhook / server-side function yang memvalidasi `settlement` dari Midtrans.

### 4.3 Setup Cloudflare Pages
- [ ] Connect repo GitHub `ide-main` branch `main` ke Cloudflare Pages.
- [ ] Konfigurasi Build Command: `npm run build`, Output Directory: `dist`.
- [ ] Masukkan Environment Variables di dashboard Cloudflare Pages:
  - `VITE_SUPABASE_URL`
  - `VITE_SUPABASE_ANON_KEY`
  - `VITE_PRO_PRICE`
  - `MIDTRANS_SERVER_KEY`
  - `MIDTRANS_IS_PRODUCTION`
- [ ] Hubungkan custom domain + pastikan HTTPS aktif untuk Service Worker PWA.
- [ ] Daftarkan custom domain ke Google Cloud Console (OAuth Authorized redirect URIs) dan Supabase Auth Settings.
