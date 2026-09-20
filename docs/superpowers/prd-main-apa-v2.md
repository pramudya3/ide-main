# PRD — Hari Ini Main Apa? (v2)

Dokumen pengganti `prd-main-apa.md`, fokus: MVP ringan, tech stack statis murah, monetisasi freemium one-time.

## 1. Ringkasan

Aplikasi web/PWA berbahasa Indonesia untuk orang tua bayi 6–24 bulan: **setiap hari satu ide bermain** yang sesuai usia anak, memakai benda di rumah, selesai dalam 5–20 menit, dengan tujuan perkembangan jelas.

**Masalah:** bukan kekurangan mainan, tapi *decision fatigue* — "tiap hari mau ngapain sama anak?"

**Janji produk:** ide + panduan + ketenangan bahwa aktivitas sesuai usia. Pendamping, bukan guru.

## 2. Kunci keputusan (hasil review v1)

| Keputusan | V1 | V2 |
|---|---|---|
| Monetisasi | Rp49–79k lifetime | **Rp29–49k one-time**, freemium |
| Delivery | (belum ditentukan) | **Web app / PWA**, tanpa App Store |
| MVP scope | Ambigu (campur fitur) | **Satu fitur killer** saja |
| Rentang usia | 6–24 bulan (lebar) | **Bucket umur tajam** (6–9, 9–12, 12–18, 18–24) |
| Logging respons | Wajib, multi-langkah | **1 ketukan = selesai**; detail opsional |
| Akuisisi | Tidak ada | **Satu viral loop**: share aktivitas |
| Konten | 300 aktivitas target | Mulai 30–50, tempel dengan matrix |

## 3. Persona & konteks

- **Bunda** (24–38 th), Indonesia, HP Android kebanyakan, data terbatas.
- Anak fokus rewel/bosan, waktu terpotong-potong, energi fluktuatif.
- Tidak mau aktivitas yang "rasanya belajar"; tidak mau bacaan panjang.
- Bisa membuka app di tengah menangis anak → **harus cepat dan offline**.

## 4. Core loop

```
Buka app → 1 aktivitas hari ini → lihat cara main (≤20–30 detik baca)
→ main bareng → "Selesai ✓" → besok kembali
```

Selebihnya (filter, progress, mood) = bantuan opsional, bukan jalan wajib.

## 5. MVP scope (v1 yang diluncurkan)

Hanya ini:

1. **1 profil anak** (nama, tanggal lahir → bucket umur).
2. **1 rekomendasi harian** (deterministik per tanggal + bucket umur, hindari aktivitas 7 hari terakhir).
3. **Detail aktivitas**: waktu, energi, lokasi, bahan, langkah visual (3–5 step), parent script (3–5 kalimat contoh bicara), "kalau anak tidak mau?".
4. **Tombol selesai** = 1 ketukan → tercatat.
5. **Progress minimal**: jumlah aktivitas bulan ini + Play Garden (🌱→🌿→🌳).
6. **Share activity card** (viral loop): gambar/snap konten → share ke WA.
7. PWA: installable + offline.

### Dikecualikan dari MVP (umumnya §6–18 v1)

Multiple child profile, filter lengkap, mood bunda, "barang di rumah", filter bahan, printable cards, logging respons detail, "Bosan" mode, kategori progres per-skill, premium gating. Semua ditunda sampai loop harian tervalidasi.

## 6. Rekomendasi harian — perilaku

- Satu aktivitas per hari, dipilih deterministic: `hash(child_id + tanggal + bucket_umur) % aktivitas_cocok`.
- Cocok = bucket umur berisi, belum dimainkan 7 hari terakhir.
- Tombol kecil "ide lain?" → 1x ganti per hari (tidak memberi 20 pilihan — melawan decision fatigue).
- Rekomendasi biasa default ke aktivitas **tanpa persiapan, indoor, 5–10 menit** untuk menurunkan hambatan.

## 7. Data model (MVP)

Dua entity: `Child` (lokal, localStorage) dan `Activity` (statis, JSON).

```jsonc
{
  "id": "masuk-keluar",
  "title": "Masuk & Keluar",
  "ageBuckets": ["9-12", "12-18"],
  "durationMin": 5,
  "energy": "calm" | "chill" | "active",
  "location": "indoor" | "outdoor",
  "materials": ["mangkuk"],
  "prep": "none" | "minimal",
  "steps": ["...", "...", "..."],
  "parentScript": ["\"Ini bola.\"", "\"Bola masuk!\""],
  "skills": ["motorik-halus", "bahasa"],
  "ifNotInterested": ["ubah posisi", "ikuti dulu", "coba lain waktu"],
  "variation": "opsional"
}
```

- Hanya field tersebut yang dibutuhkan MVP. Safety notes, observasi, printable = nanti.
- Data = JSON statis dibundle; 30–50 aktivitas awal, tulis tangan dengan **template konsisten** (objek–aksi–variasi) agar matrix rekomendasi tidak memerlukan 300 entri.
- Bucket umur: `6-9`, `9-12`, `12-18`, `18-24` bulan.

## 8. Tech stack (sesuai permintaan: mudah, ringan, cocok one-time payment)

**Jawaban: HTML saja cukup untuk produk inti.** Produk ini content + logika lokal; tidak butuh backend.

| Lapisan | Pilihan | Alasan |
|---|---|---|
| Frontend | HTML + **Tailwind CSS** + vanilla JS, SPA tanpa framework | Tailwind = styling cepat konsisten + mudah dipahami; vanilla JS = tanpa dependensi berat |
| CSS | **Tailwind CSS v4** (via Vite build kecil) | Utility-first cocok untuk tampilan neobrutal yang berulang; CSS hand-rolled jadi panjang & duplikat |
| Icons | **Lucide** (SVG, `lucide-static`) — bukan emoticon | Emoticon tampil beda-beda antar device; SVG unveiled konsisten, warnable, ukuran presisi |
| Data | Aktivitas sebagai JSON file | Bisa di-generate dari spreadsheet/CSV lewat script kecil |
| State | `localStorage` | Profil + riwayat + progress semuanya lokal per perangkat |
| Build | **Vite** (bundling Tailwind + bundle JS saja) | Build ringan, dev server cepat, tanpa boilerplate React |
| Hosting | Cloudflare Pages / Vercel / Netlify (statis, gratis) | 0 biaya server, deploy git push |
| PWA | `manifest.json` + service worker dari `vite-plugin-pwa`-analog atau tangan | Offline, rasa native, instal di home screen |
| Analytics | 1 img pixel / Plausible, tanpa SDK berat | Tahu retention tanpa bloat |

**Arsitektur MVP: 100% statis.** Tidak ada server, tidak ada database server, tidak ada framework UI. Satu halaman (SPA vanilla) + router hash. Satu-satunya "build" = Vite untuk menggabung Tailwind + icon Lucide + JS kita.

**Mengapa tidak React/Vue/native?** Volume state produk ini (1 profil + daftar aktivitas + progress) selesai dengan 1–2 file JS. Framework menambah build, dependensi, dan waktu paham untuk investasi awal yang tidak dibutuhkan. Kalau produk tumbuh dan state jadi rumit, migrasi ke framework saat itu juga; tidak perlu sekarang.

## 9. Monetisasi — freemium one-time Rp29–49k

Pola paling ringan untuk one-time tanpa backend:

1. **Free** (selamanya): 20 aktivitas, rekomendasi harian, progress.
2. **Premium** Rp29–49k: semua 300+ aktivitas + semua filter.
3. Alur bayar: tombol "Buka Premium" → **Midtrans/Xendit Payment Link** → bayar satu kali → halaman konfirmasi memberi **license key** → pengguna simpan di localStorage → unlock.

Catatan jujur: license key lokal bisa dibagikan/direset. Untuk arah harga dan segmen ini, kelemahan itu diterima. **Upgrade path** jika penyalahgunaan terbatas atau scale naik: satu Cloudflare Worker / Vercel Function untuk verifikasi webhook + serahkan key, tanpa mengubah frontend (Data API dibatasi: 20 aktivitas terbuka, sisanya dishare dengan signature).

**Pricing anchoring:** mulai Rp49k, tawarkan promo Rp29k di layar Paywall. Bundle BicaraBersama = peluang Q3 ke atas, bukan sekarang.

## 10. Akuisisi (gap terbesar yang diisi v2)

- **Viral loop**: setiap selesai aktivitas, penawaran → "Kirim aktivitas hari ini ke Bunda lain" → card gambar siap share WA/IG.
- Social proof: card punya footer alamat web app → sumber trafik gratis.
- Konten ramah SEO: halaman statis per aktivitas (mis. `/aktivitas/masuk-keluar`) → ibu mencari "ide bermain bayi 12 bulan" di Google.
- Tidak menargetkan App Store discovery (PWA tidak di toko).

## 11. Desain / UX

- **Satu rekomendasi besar di layar depan**, di bawah 1 sentuhan dari aktivitas. Tanpa 20 card.
- Detail aktivitas: langkah visual (ilustrasi/emoji, bukan paragraf). 20–30 detik pembacaan.
- Wajib hadir di tiap aktivitas: **"Kalau anak tidak mau?"** — membuat produk terasa pendamping.
- Progress = jumlah bermain (bukan skor anak): "Raka sudah main 12x bulan ini" + Play Garden visual. Tidak pernah "motorik anak: 78%".
- Bahasa produk: "ide bermain", bukan "stimulasi perkembangan" (terasa medis). Penjelasan perkembangan muncul di halaman detail sebagai "aktivitas ini melatih…".
- Offline-first: seluruh data dibundle, tidak ada panggilan API wajib.

### Visual style: Semi-Neobrutalism, Playful

Keputusan visual produk (bold, fun, sesuai target bunda muda, terbaca cepat):

- **Warna**: palet cerah untuk neobrutal — kuning utama (#FACC15), hitam tegas untuk teks & border, aksen cerah pastel: pink, biru, hijau, oranye. Permukaan putih/krem agar konten tetap bersih.
- **Bentuk**: border tebal `border-2` + shadow hitam keras tanpa blur (`shadow-[4px_4px_0_#000]`) — tanda tangan neobrutalisme. Sudut agak membulat (rounded-xl/lg) untuk tetap ramah dan playful.
- **Tipografi**: font chunky sans-serif (mis. `Fredoka`/`Baloo 2`/`Nunito`, via Google Fonts, subset 400–700) — tebal, hangat, ramah anak dan ibu.
- **Icons**: **Lucide SVG** untuk semua ikon antarmuka (Home, Play, Progress, Profil, jam, lokasi, energi, bahan). **Bukan emoticon** — konsisten antar device, bisa diwarnai, presisi. Ilustrasi langkah aktivitas tetap butuh visual; gunakan emoji di konten aktivitas saja jika belum ada asset custom (konten ≠ UI), diganti ilustrasi Lucide-custom bertahap.
- **Button/Card**: state tekan dengan shadow hilang / bergeser 2px (`active:translate-x-0.5 active:translate-y-0.5` + `shadow-none`) — terasa "mainan".
- **Play Garden**: 🌱→🌿→🌳→🌸 sebagai emoji konten/fitur progress (visual progression); progres bar chunky dengan border hard shadow.
- **Accessibility minimum**: kontras teks-hitam-atas-cerah terjaga, target touch ≥ 44px, focus ring jelas, `prefers-reduced-motion` untuk animasi.

## 12. Langkah & halaman (MVP)

1. `/onboarding` — nama + tanggal lahir anak (1 layar).
2. `/` (Home) — sapaan, rekomendasi hari ini, tombol mulai.
3. `/aktivitas/:id` — detail + tombol selesai.
4. `/progress` — hitungan bulan ini + Play Garden.
5. `/profil` — ubah data anak (ganti nama/anak — backup bucket).

Nav bawah 3 tab: Home, Progress, Profil.

## 13. Metrik keberhasilan (30 hari pertama)

- **Retensi D7**: % pengguna kembali main di hari ke-7 (target ≥ 20%).
- **Kebiasaan**: median hari bermain / minggu (target ≥ 4).
- **Selesai**: % aktivitas ditandai selesai (target ≥ 50%).
- **Preorder premium**: % pengguna (target ≥ 5%).
- Kualitatif: 10 wawancara singkat — "kenapa kembali / berhenti?"

## 14. Risiko & mitigasi

| Risiko | Mitigasi |
|---|---|
| Konten tidak cukup menarik/relevan | 50 aktivitas tulis tangan sebelum rilis; ulangi setiap iterasi dengan wawancara |
| Retensi gagal (loop tidak jadi kebiasaan) | hitung metrik D7 sejak minggu 1; pivot ke format/blok lain bila gagal |
| License key dishare | Terima untuk skala kecil; upgrade ke Worker verify saat perlu |
| Kecemasan/perbandingan perkembangan | Footer disclaimer: variasi perkembangan itu normal; tidak ada skor |
| PWA tidak diadopsi | CTA "Pasang ke layar utama" saat 2x kunjungan |

## 15. Backlog pasca-MVP (urut)

1. Filter (waktu/lokasi/energi/materials) — menyusul rekomendasi harian.
2. Multiple child profile.
3. Mood Bunda → rekomendasi disesuaikan.
4. Premium gating + payment link.
5. Logging respons detail (opsional, collapsible).
6. "Bosan" mode.
7. "Barang di rumah" → 8–10 tag populer.
8. Bundle BicaraBersama.

## 16. Non-goals MVP

- Tidak ada akun/login, sinkronisasi antar-device, backend, atau AI.
- Tidak ada assessment/diagnosis apa pun.
- Tidak ada notifikasi push (butuh server) — kehadiran harian dibawa oleh kebiasaan + update konten.

## 17. Referensi cross-check

`prd-main-apa.md` tetap rujukan detail konten (kategori, contoh UI, struktur activity) yang tidak bertentangan dengan v2.