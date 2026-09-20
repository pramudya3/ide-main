# Design: Daily Check-in (mood + konteks) Sebelum Rekomendasi

Tanggal: 2026-09-20 · Proyek: Hari Ini Main Apa? (MVP)

## 1. Ringkasan

Sebelum rekomendasi harian tampil, tanyakan keadaan si kecil: **mood**, **durasi main**, **lokasi main**, dan **preferensi jenis aktivitas**. Jawaban jadi filter pool aktivitas sehingga rekomendasi cocok dengan keadaan anak hari itu.

## 2. Keputusan kunci

- Check-in muncul **sekali per hari** (saat pertama buka Home). Hari berikutnya tanya lagi.
- Ada tombol **Lewati** → pool penuh (pilih bebas).
- Jawaban hari itu bisa diubah lewat tombol **Ubah** di chip ringkas.
- Rekomendasi tetap **deterministik per (tanggal + jawaban)**: jawaban sama hari itu → pilihan sama.
- `dailyRecommendation` **tetap pure engine** — filter dilakukan di tahap sebelumnya oleh `filterByPrefs`, bukan di dalam engine.

## 3. Data model & mapping jawaban → filter

Aktivitas sudah punya `energy` (`calm`/`chill`/`active`), `durationMin`, `location` (`indoor`/`outdoor`).

Nilai jawaban check-in:

| Pertanyaan | Nilai |
|---|---|
| Mood | `ceria`, `santai`, `ngantuk`, `rewel` |
| Durasi | `5`, `10`, `15` (menit; artinya ≤ nilai), `bebas` |
| Lokasi | `dalam`, `luar`, `bebas` |
| Preferensi | `tenang`, `aktif`, `bebas` |

Mapping filter:

| Jawaban | Filter |
|---|---|
| Mood `ceria` | `energy === 'active'` |
| Mood `santai` | `energy === 'chill'` |
| Mood `ngantuk` | `energy === 'calm'` |
| Mood `rewel` | `energy === 'calm'` |
| Durasi `5`/`10`/`15` | `durationMin <= nilai` |
| Durasi `bebas` | tanpa filter |
| Lokasi `dalam` | `location === 'indoor'` |
| Lokasi `luar` | `location === 'outdoor'` |
| Lokasi `bebas` | tanpa filter |
| Preferensi `tenang` | `energy ∈ {calm, chill}` |
| Preferensi `aktif` | `energy ∈ {active, chill}` |
| Preferensi `bebas` | tanpa filter |

`prefs` shape: `{ mood, duration, location, preference }` (semua string, selalu ada; `'bebas'` dianggap tanpa filter).

## 4. Fallback rileks bertahap

Jika pool hasil filter kosong, rileks secara berurutan sampai ≥1 aktivitas:

1. drop preferensi → jika masih kosong:
2. drop mood → jika masih kosong:
3. drop durasi → jika masih kosong:
4. drop lokasi

Menghasilkan `pool` final (tidak pernah kosong bila kasus masuk akal; bila pun tetap kosong, biarkan engine return null seperti sekarang).

## 5. Alur Home

- `getTodayPrefs(isoNow)` kosong hari ini → Home menampilkan **kartu check-in** (4 kelompok pilihan, satu kolom per pertanyaan), tombol **"Lihat ide hari ini"** dan **"Lewati"**. Rekomendasi BELUM tampil.
- Setelah dijawab / dilewati → rekomendasi normal berdasar pool terfilter (atau penuh).
- Di atas rekomendasi tampil **chip ringkas**: emoji mood + durasi + lokasi + preferensi, plus tombol **"Ubah"**.
- Klik Ubah → `setTodayPrefs` dihapus hari itu → kartu check-in tampil lagi → jawab ulang → rekomendasi baru (pool berbeda → deterministik baru).

### Refresh icons
Jika menambah ikon Lucide baru di template baru, daftarkan di `src/lib/icons.js` (guard test `icons.test.js` akan gagal jika ada `data-lucide` yang tidak terdaftar).

## 6. Perubahan file

- `src/lib/recommend.js` — tambah `filterByPrefs(pool, prefs)` (helper pure, testable).
- `src/lib/storage.js` — tambah `getTodayPrefs(isoNow)` dan `setTodayPrefs(isoNow, prefs|null)` (per-tanggal, pola sama `dailyOffers`; null menghapus).
- `src/views/home.js` — kartu check-in, chip ringkas + tombol Ubah, wiring event.
- `src/lib/icons.js` — tambah ikon baru bila dipakai (mis. kalau chip pakai ikon; emoji tidak butuh).

Tidak ada perubahan engine `dailyRecommendation` / `nextAlternative`, data aktivitas, atau router.

## 7. Error handling

- Storage rusak → `read` fallback sudah ada di storage.js (return fallback).
- Pool kosong parah → rekomendasi null → kartu "semua sudah dimainkan" (sudah ada di cardFor).
- Check-in partial (tombol Lewati) → prefs = null → pool penuh.

## 8. Testing (TDD)

- `src/lib/recommend.test.js`:
  - `filterByPrefs` memfilter sesuai mood (masing-masing nilai).
  - filter durasi, lokasi, preferensi.
  - `bebas` = tanpa filter.
  - fallback rileks: kombinasi yang menghasilkan 0 tetap mengembalikan ≥1 dengan urutan drop yang benar.
- `src/lib/storage.test.js`: `setTodayPrefs`/`getTodayPrefs` per-tanggal; null menghapus; tanggal beda tidak saling memengaruhi.
- `src/views/*.view.test.js` (atau home-specific): Home dengan prefs hari ini → HTML berisi rekomendasi + chip; tanpa prefs → HTML berisi check-in.

## 9. Keluaran & kombinatorik terbatas pada MVP

Jawaban hanya 4 nilai mood × 4 durasi × 3 lokasi × 3 preferensi = 144 kombinasi; deterministik per tanggal + kombinasi. Skenario "rekomendasi tidak cocok mood" bisa terjadi bila durasi sangat pendek; fallback memastikan tetap ada kandidat.