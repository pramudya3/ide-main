# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Pengguna utama: orang tua dan pengasuh di Indonesia yang bermain bersama anak usia 6 bulan sampai 5 tahun (6–60 bulan, 7 bucket: `6-9`, `9-12`, `12-18`, `18-24`, `24-36`, `36-48`, `48-60`).

Situasi pakai: waktu terbatas (5–20 menit), di rumah atau luar rumah, butuh ide yang bisa langsung dilakukan tanpa persiapan rumit. Satu akun mendukung multi-anak; anak yang ikut main dipilih lewat `activeIds` (1 anak = solo, >1 = main bersama, dengan penggabungan pool irisan bucket dan fallback gabungan bila kosong).

Pengguna sekunder: ayah, kakek/nenek, pengasuh/caregiver.

## Product Purpose

Setiap hari memberi 5 ide bermain sederhana yang cocok dengan usia anak; orang tua tidak harus mengerjakan semuanya. Setiap ide memakai benda yang sudah ada di rumah, bisa dipahami orang tua dalam <30 detik, lalu HP ditaruh dan permainan dilakukan di dunia nyata bersama anak.

Keberhasilan = konsistensi interaksi orang tua–anak (aktivitas selesai per minggu, menit bermain, konsistensi harian), bukan skor atau nilai kemampuan anak. Produk tidak menguji anak dan tidak memberi diagnosis perkembangan.

## Positioning

Bukan aplikasi belajar anak. Bukan kumpulan artikel parenting. Ide Main adalah teman orang tua untuk menemukan ide bermain yang bisa langsung dilakukan bersama anak: buka, dapat ide, langsung main.

Mekanisme yang tidak bisa diklaim produk tetangga begitu saja: rekomendasi harian deterministik (hash tanggal, daftar 5 ide via `dailyList`, pool bersama via `jointPool` dengan fallback gabungan, preferensi aktivitas tanpa persiapan, menghindari yang sudah dimainkan 7 hari terakhir), pustaka besar yang terstruktur per metadata usia/durasi/energi/lokasi/bahan, 100% mengutamakan benda rumah (pengalaman tanpa alat adalah first-class), dan panduan kalimat orang tua (`parentScript`) yang hangat untuk dipakai saat bermain.

## Operating Context

PWA mobile-first berbahasa Indonesia, offline-first: data di perangkat via IndexedDB (kunci `hima:*`), backup JSON `version: 2` (impor `version: 1` lama tetap diterima). Routing hash (`#/route`, `#/activity/{id}`). Alur inti: buka → pilih → main → catat respons → kembali besok.

Konteks aktivitas: durasi 5–20 menit, lokasi dalam/luar rumah, energi `calm`/`chill`/`active`, preferensi harian per tanggal (suasana, ketenangan/keaktifan, durasi, lokasi). HP hanya panduan awal orang tua; anak tidak menatap layar.

## Capabilities and Constraints

Terkonfirmasi: profil anak (nama, tanggal lahir → bucket otomatis, durasi bawaan, barang di rumah); daftar 5 ide harian deterministik dengan tombol ide lain; pustaka dengan filter usia, durasi, lokasi, energi, fokus, dan barang; detail aktivitas (bahan, langkah, kalimat orang tua, catatan keamanan, variasi, panduan kalau anak tidak mau); mode mulai bermain minim distraksi; penyelesaian mencatat respons dan observasi anak; progres Perjalanan Bermain berupa hitungan dan menit (tanpa skor); layar Beranda, Jelajah, Detail, Selesai, Progres, Profil, Onboarding, Legal; instalasi PWA; modul kode auth/sinkronisasi Supabase, Pro, dan voucher ada di repo.

Batasan keras: stimulasi 100% interaksi fisik nyata; tanpa screen time untuk anak; tanpa benda kecil berbahaya tertelan tanpa pengawasan ketat; konten bebas takhayul/mistis dan bebas personifikasi penciptaan kepada alam (rujukan keindahan ciptaan dinisbatkan kepada Tuhan); diksi lembut dan santun (tanpa kata agresif); berbasis acuan WHO/UNICEF CCD, CDC Milestones, dan AAP untuk 6–60 bulan.

Belum diputuskan: harga pasti Pro (kode default Rp25.000 via env, PRD lama menyebut Rp49.000–79.000) — jangan cantumkan angka di materi desain sampai dikonfirmasi; domain kanonis (README lama merujuk `idemain.my.id`, belum dikonfirmasi); status produksi sinkronisasi Supabase.

## Brand Commitments

Nama kanonis: Ide Main (judul `index.html`, logo `public/img/logo.webp`). Nama lama "Hari Ini Main Apa?" dari PRD awal bersifat historis, bukan brand utama. Bahasa produk: Indonesia yang hangat, riang, dan tidak menuntut; penyelesaian aktivitas selalu memberi semangat tanpa membuat orang tua merasa gagal.

## Evidence on Hand

Konten nyata: `src/data/activities.ts` berisi ratusan aktivitas terkurasi (hitungan `ageBuckets` per bucket: 6-9: 101, 9-12: 112, 12-18: 122, 18-24: 111, 24-36: 102, 36-48: 134, 48-60: 107). Dokumen historis `new-prd.md` dan `design-app.md` sebagian sudah disalip implementasi (cakupan 6–24 bulan, satu ide per hari, stack Nuxt/Go) — yang berlaku adalah implementasi saat ini. Tidak ada testimoni, pelanggan, benchmark, harga final, atau klaim penyebaran yang terkonfirmasi; pekerjaan mendatang tidak boleh memfabrikasinya.

## Product Principles

1. Orang tua dulu: yang memakai aplikasi adalah orang tua; anak bermain di dunia nyata, bukan di layar.
2. Satu keputusan hilang setiap hari: beri sedikit ide siap main, bukan katalog yang melelahkan.
3. Rumah sudah cukup: tanpa belanja mainan; ketiadaan alat adalah pengalaman utama, bukan Fallback.
4. Tidak ada kegagalan: anak yang tidak tertarik adalah normal; aplikasi menyemangati dan memberi jalan keluar, bukan skor.
5. Aman dan jujur: setiap ide aman untuk usianya, berbasis acuan kredibel, dan bebas klaim yang tidak terbukti.
