---
name: Ide Main
description: Teman orang tua menemukan ide bermain harian yang langsung bisa dimainkan.
colors:
  paper: "#FAF7F2"
  ink: "#2D2A26"
  candy-peach: "#FFC7A6"
  candy-lime: "#D7F5A8"
  candy-sky: "#A8DFF7"
  candy-lav: "#E2CCFF"
  candy-pink: "#FFB3BA"
  candy-yellow: "#FED166"
  candy-mint: "#BAF0DD"
  candy-sky-soft: "#E4F2FC"
  candy-peach-soft: "#FFEBDF"
  candy-lime-soft: "#EEF7D2"
  border-subtle: "#EDE8DF"
  white: "#FFFFFF"
typography:
  display:
    fontFamily: "Nunito, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 900
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Nunito, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 900
    lineHeight: 1.3
  title:
    fontFamily: "Nunito, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 800
    lineHeight: 1.4
  body:
    fontFamily: "Nunito, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.5
  label:
    fontFamily: "Nunito, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 800
    lineHeight: 1.4
    letterSpacing: "0.04em"
  micro:
    fontFamily: "Nunito, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 800
    lineHeight: 1.4
rounded:
  sm: "16px"
  md: "20px"
  lg: "24px"
  full: "9999px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "20px"
components:
  button-primary:
    backgroundColor: "{colors.candy-yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "12px 22px"
    height: "52px"
  button-peach:
    backgroundColor: "{colors.candy-peach}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "10px 16px"
    height: "44px"
  checkin-option:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "12px 18px"
    height: "52px"
  checkin-option-selected:
    backgroundColor: "{colors.candy-yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "12px 18px"
    height: "52px"
  card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "20px"
  chip:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "4px 10px"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "10px 14px"
    height: "48px"
---

# Design System: Ide Main

## Overview

**Creative North Star: "Ruang Keluarga Hangat"**

Ide Main adalah layar operasi untuk orang tua yang lelah tapi ingin tetap main. Dunianya tenang dan rapi: satu kolom sempit di tengah, kartu putih di atas krem hangat, dan warna permen yang hanya muncul sebagai penanda kecil. Tidak ada yang berteriak minta perhatian; yang penting bisa dipindai dalam belasan detik, dipahami, lalu HP ditaruh.

Menu dasbor (Beranda) adalah intinya: kartu sapaan berisi sapaan, tanggal, dan judul hari ini saja — nama dan usia anak tidak diulang di sana; baris "Siapa yang main?" di bawahnya yang menjadi satu-satunya tempat nama anak di beranda, dan baris itu selalu tampil walau hanya ada satu anak; lalu satu blok Aktivitas Hari Ini berisi tiga sub bagian (Belajar, Bermain, Kemandirian) berurutan pagi–siang/sore–malam, baru ringkasan mingguan. Navigasi bawah mengambang berisi 4 tujuan (Beranda, Koleksi, Jurnal, Profil). Ilustrasi tangkapan rujukan menunjukkan varian lama 5 tab; yang berlaku adalah implementasi 4 tab saat ini. Emoji hanya dipakai untuk isi aktivitas, tidak pernah sebagai ikon antarmuka.

**Key Characteristics:**
- Tenang dan rapi, bukan taman hiburan
- Empuk dan menempel: sudut besar, tombol tebal, respons tekan yang jelas
- Satu kolom mobile-first, selalu terpusat
- Bahasa Indonesia yang hangat dan tidak menuntut

## Colors

Palet krem hangat dengan aksen permen yang hemat; kuning madu hanya untuk momen keputusan.

### Primary
- **Kuning Madu** (#FED166): CTA utama dan status terpilih. Dipakai jarang agar tetap berarti; blok Aktivitas Hari Ini tidak memakainya lagi.

### Secondary
- **Persik Lembut** (#FFC7A6): tombol Mulai dan kategori Main.
- **Biru Langit** (#A8DFF7): kategori Belajar.
- **Ungu Lavender** (#E2CCFF): kategori Sosial & Emosi.
- **Pink Susu** (#FFB3BA): tombol SOS Rewel dan kategori Kreativitas.
- **Hijau Muda** (#D7F5A8): kategori Mandiri dan pil Main Bersama.
- **Mint Segar** (#BAF0DD): kategori Gerak & Motorik dan status selesai.

### Field (warna bidang, bukan aksen)
Tiga warna dasar yang sama diturunkan menjadi versi sangat pucat untuk bidang sub bagian Beranda, satu per kategori: **Biru Langit Soft** #E4F2FC (Belajar), **Persik Soft** #FFEBDF (Bermain), **Hijau Muda Soft** #EEF7D2 (Kemandirian). Luminansi ketiganya dijaga dalam rentang sempit (0.86–0.89) supaya tidak ada section yang lebih berteriak dari yang lain. Warna ini hanya untuk bidang; tidak pernah jadi tombol, teks, atau status.

### Neutral
- **Krem Kertas** (#FAF7F2): latar aplikasi.
- **Putih Kartu** (#FFFFFF): permukaan kartu, tombol, dan navigasi.
- **Garis Halus** (#EDE8DF): border dan pembatas saat tidak perlu penegasan.
- **Tinta Hangat** (#2D2A26): teks, border penegas, dan bayangan offset.

### Named Rules (optional, powerful)
**The Kuning Jarang Rule.** Kuning madu dipakai untuk ≤1 sorotan per layar (CTA utama atau status terpilih). Jangan jadikan latar besar.

**The Baca-atau-Pilih Rule.** Kuning menandai keputusan ("pilih ini, lalu mulai"); mint soft + centang pine menandai sedang membaca ("ini yang sedang kamu baca"). Rel anak di Beranda memutuskan siapa yang main — kuning. Pemilih anak di Jurnal hanya memilih catatan siapa yang sedang dibaca — mint soft, centang pine, tanpa kuning. Satu layar tidak pernah memakai kuning untuk dua tugas berbeda.

**The Garis Waktu Datar Rule.** Tanggal sudah tercetak di layar pada plat dan strip kalender. Jurnal Bunda tidak boleh mengulang tanggal itu sebagai kolom tersendiri — cukup satu cap `dd Mmm` di tepi kiri garis waktu, dan sisanya untuk isi catatan.

## Typography

**Display Font:** Nunito (dengan ui-sans-serif, system-ui)
**Body Font:** Nunito (dengan ui-sans-serif, system-ui)

**Character:** Bulat, tebal, dan ramah. Hierarki dibawa oleh bobot (700–900), bukan lompatan ukuran.

### Hierarchy
- **Display** (900, 24px / 1.5rem, line-height 1.2): judul halaman seperti "Stimulasi apa hari ini?" di kartu sapaan.
- **Headline** (900, 18px / 1.125rem, line-height 1.3): judul kartu dan seksi penting.
- **Title** (800, 16px / 1rem, line-height 1.4): judul baris aktivitas dan tombol besar.
- **Body** (700, 14px / 0.875rem, line-height 1.5): penjelasan, meta durasi, dan isi kartu.
- **Label** (800, 12px / 0.75rem, huruf besar, tracking 0.04em): pil kategori, tanggal, dan label navigasi (navigasi 11px).
- **Micro** (800, 11px / 0.6875rem): angka hari kalender, cap tanggal garis waktu, disclaimer, dan hitungan karakter. Ini anak label yang sah — jangan naikkan ke literal `text-[10px]`; pilih `text-[11px]`.

### Named Rules (optional)
**The Bobot-Bukan-Ukuran Rule.** Bedakan peran teks lewat bobot dulu; naikkan ukuran hanya bila bobot 900 belum cukup.

## Layout

Satu kolom terpusat (max-w-md / 448px, margin auto) di atas latar krem. Isi dibungkus px-4 (16px), pt-4 (16px), pb-32 (128px) agar tidak tertutup navigasi mengambang. Irama tumpukan: header rapat, plat judul hari ini, kartu mingguan, kartu Pro. Di dalam kartu: padding 20px (p-5), jarak antar baris 12px (space-y-3), jarak tombol 10px (gap-2.5). Di layar lebar kolom tetap sempit dan terpusat; tidak ada multi-kolom.

**Plat dan sub bagian menyatu, bukan kartu di dalam kartu.** Judul "Aktivitas Hari Ini" beserta chip usia dan baris status naik/selesai duduk di satu bidang polos `bg-sage-soft` dengan sudut 24px tanpa border dan tanpa bayangan; di bawahnya tiga bidang berwarna kategori menyambung tanpa celah. Sub bagian dipisah garis rambut putih, bukan kartu. Kartu di dalam kartu tetap dilarang.

**Kepala plat satu warna, badan plat tiga warna.** Sage adalah warna blok (judul, chip usia, titik status). Tiga warna kategori hanya menjadi bidang sub bagian — tidak naik ke kepala, tidak pernah jadi tombol, status, atau teks.

**Hitungan selesai pakai titik, bukan bilah.** Baris status plat memisahkan "n dari 3 aktivitas selesai" di kiri dan tiga titik 14px di kanan: terisi `bg-pine` (#0F766E, warna yang sama dengan lencana centang di header plat), kosong `bg-ink/15`, jarak 8px. Baris pembatas `border-white` tetap memisahkan header dari status. Bilah progres dilarang di sini: bentuknya sudah terbaca sekilas, dan isinya sudah tercetus di teks hitungannya.

## Elevation & Depth

Sistem ini datar secara bawaan; kedalaman hanya muncul sebagai respons status.

### Shadow Vocabulary (if applicable)
- **Tombol** (`box-shadow: 0 3px 0 0 #2D2A26`): tombol utama yang empuk dan menempel. Saat ditekan menjadi `0 1px 0 0 #2D2A26` dengan geser 2px.
- **Kartu** (`box-shadow: 0 4px 16px rgba(0,0,0,0.04)`): angkatan lembut di atas kertas.
- **Pilihan** (`box-shadow: 0 2px 8px rgba(0,0,0,0.03)`): opsi check-in saat diam; saat terpilih menjadi `0 2px 0 0 #2D2A26` dengan border tinta.
- **Navigasi** (`box-shadow: 0 8px 30px rgb(0,0,0,0.08)`): bar bawah mengambang di atas konten.

### Named Rules (optional)
**The Flat-By-Default Rule.** Permukaan diam itu datar. Bayangan offset tinta hanya untuk tombol dan status terpilih; jangan tambah bayangan dekoratif.

## Shapes

Bahasa bentuk yang empuk dan membulat: masukan dan logo 16px (rounded-2xl / 1rem), tombol dan opsi 20px (1.25rem), kartu dan navigasi 24px (rounded-3xl / 1.5rem), pil dan chip penuh (9999px). Border 1.5px: tinta (#2D2A26) untuk penegasan (tombol, baris harian, status terpilih), garis halus (#EDE8DF) untuk yang lain. Ubin kategori 56px memakai rounded-2xl (1rem) dengan cincin tinta 1px; sub bagian DailyIdeaCard tidak pernah membulat sendiri.

## Components

### Buttons
- **Shape:** membulat lembut (20px / 1.25rem), border tinta 1.5px, tinggi 52px (varian kecil 44px).
- **Primary:** latar Kuning Madu dengan teks tinta, padding 12px 22px.
- **Hover / Focus:** tekan menyusut (translate 2px + bayangan menyusut, 120ms ease); fokus keyboard cincin kuning 3px dengan offset 2px.
- **Secondary / Ghost / Tertiary (if applicable):** varian permen (persik untuk Mulai, pink untuk SOS Rewel, putih untuk netral); opsi check-in putih dengan border halus, terpilih kuning dengan border tinta.

### Chips (if used)
- **Style:** pil putih penuh dengan border halus, padding 4px 10px, teks 13px bobot 800.
- **State:** label kategori memakai warna teks tua (mis. oranye-900 di atas persik); pil status seperti Main Bersama memakai latar hijau muda dengan border tinta.

### Cards / Containers
- **Corner Style:** membulat besar (24px / 1.5rem).
- **Background:** putih di atas krem; varian solid permen untuk hero dan progres.
- **Shadow Strategy:** bayangan lembut 0 4px 16px; pita atas 8px untuk varian band.
- **Border:** garis halus bawaan; tinta hanya untuk baris yang bisa diketuk.
- **Internal Padding:** 20px untuk kartu utama, 16px untuk kartu ringkas.

### Inputs / Fields
- **Style:** putih, border halus 1.5px, sudut 16px, tinggi 48px, padding 10px 14px, bobot 700.
- **Focus:** border kuning dengan cincin 0 0 0 3px rgba(254,209,102,0.35), tanpa outline bawaan.
- **Error / Disabled:** belum ada pola khusus di dasbor; jangan fabrikasi.

### Navigation
- Bar bawah mengambang: putih 95% dengan blur, border halus, sudut 24px, inset-x-4 bottom-4, bayangan 0 8px 30px. Empat tab SVG (Beranda, Koleksi, Jurnal, Profil), tiap target ≥48px, label 11px. Aktif tinta bobot 900 dengan ikon membesar 105%; nonaktif tinta 45% bobot 700, hover 70%. Tombol SOS Rewel pink mengambang di kanan atas navigasi.

### Satu Kesatuan Aktivitas Hari Ini (Signature Component)
Blok tunggal Beranda: judul "Aktivitas Hari Ini", chip usia, baris status naik/selesai di kepala berplafon `bg-sage-soft`, lalu tiga sub bagian — Belajar (pagi), Bermain (siang/sore), Kemandirian (malam) — sebagai tiga bidang berwarna kategori yang menyambung langsung di bawahnya, semuanya di dalam satu `rounded-3xl overflow-hidden`. Ketiganya wajib berbagi anatomi yang persis sama; hanya isi dan warna kategori yang berubah. Warna bidang, warna ubin, dan warna teks label berasal dari satu sumber: `CATEGORY_META` di `src/data/activities.ts`. Komponen sub bagian: `src/components/DailyIdeaCard.tsx`, pemanggilnya `src/screens/Home.tsx` (`SLOT_ORDER`).

- **Lapis 0 — warna bidang:** tiap sub bagian duduk di `CATEGORY_META[cat].field` — `bg-candy-sky-soft` (#E4F2FC) untuk Belajar, `bg-candy-peach-soft` (#FFEBDF) untuk Bermain, `bg-candy-lime-soft` (#EEF7D2) untuk Kemandirian. Ketiganya menjaga luminansi 0.86–0.89 supaya berbobot sama; kalau satu bidang mulai lebih terang atau lebih pekat, koreksi tint-nya, bukan bobot teksnya. Kepala blok tetap sage: warna kategori tidak pernah naik ke kepala, tombol, status, atau teks.
- **Lapis 1 — waktu rekomendasi:** `h3` 12px bobot 900 tracking lebar, dua warna dalam satu baris: waktu ("Direkomendasikan pagi") tetap tinta 70% (kontras 5.1:1), dan hanya nama kategori ("· Belajar") memakai `CATEGORY_META[cat].text`, yaitu teks tua hue kategori (8.1:1 di biru, 17.2:1 di persik, 14.2:1 di hijau — semuanya jauh di atas 4.5:1). Slot jam tidak memakai lencana: labelnya sudah menyebut waktunya, jadi pil "Waktu Sekarang" dihapus dan Kuning Madu tidak lagi muncul di blok ini.

- **Lapis 1 — waktu rekomendasi:** `h3` 12px bobot 900 tracking lebar, tinta 75% (kontras 4.6:1) di atas plat sage, mis. "Direkomendasikan pagi · Belajar". Slot jam tidak memakai lencana: labelnya sudah menyebut waktunya, jadi pil "Waktu Sekarang" dihapus dan Kuning Madu tidak lagi muncul di blok ini.
- **Lapis 2 — ide hari ini:** satu tautan setinggi minimal 68px. Ubin 56px sudut 16px dengan warna kategori penuh (`CATEGORY_META[cat].tile`) dan cincin tinta 20% — cincin itulah yang memisahkan ubin dari bidangnya sendiri, terutama ubin lime di atas bidang lime — memuat ikon SVG kategori (Bola / Buku / ParentChild, viewBox 100×100 agar bobot visual seragam). Judul 16px bobot 900 dengan truncate; baris meta 12px bobot 700 tinta 80% ber-token emoji aktivitas untuk ide dari dataset dan ber-token teks panduan (guide) untuk ide bank. Kanan: pil status 12px bobot 900 dengan border tinta 15% — putih "Mulai" atau mint "Selesai" — lalu chevron 16px tinta 45%. Pil "Mulai" wajib netral: persik di atas bidang persik akan tenggelam, dan pil status tidak boleh menyalin warna ubin.
- **Lapis 3 — aksi:** strip berbatas `border-t border-white/70` berisi dua kontrol setinggi 44px dengan ikon 24px dan teks 14px: "Cari ide lain" (chevron pinus) dan "Catat aktivitas lain". Umpan balik tekan `active:bg-white/50` — putih, bukan krem, karena dasar barisnya sudah berwarna. Tidak ada kualifikasi usia di baris ini — usianya sudah tercetak di chip plat, jadi mengulangnya hanya menambah derau. Ketiga sub bagian punya kedua aksi; Playing pun punya catat aktivitas lain, jadi ManualModal menerima kategori `bermain`.
- **Pemisah:** sub bagian dipisah satu sama lain dengan `border-t border-white`; sub bagian pertama tidak memakai garis atas karena jarak 12px sage di bawah baris status sudah memisahkannya. Sudut 24px hanya di blok terluar — sub bagian tidak boleh membulat sendiri, dan tidak boleh ada celah sage di antara bidang: ketiga bidang menyambung sampai tepi bawah plat.
- **Kosong dan selesai:** tanpa ide, sub bagian menampilkan satu kalimat tenang ("Belum ada saran untuk waktu {pagi|siang/sore|malam} hari ini.") dan tetap membuka dua aksi sekunder. Setelah dicentang, statusnya dibaca dari pil "Selesai" pada ide dan dari titik n/3 di kepala blok, bukan dari baris yang mengulanginya.
- **Gerakan:** ketiga sub bagian masuk berurutan dengan `animation-delay` 0/70/140ms di atas `card-enter`; yang lain di halaman memakai `card-enter` polos. `prefers-reduced-motion` mennolkan delay.

### Layar Jurnal (Tab "Jurnal", `src/screens/Progress.tsx`)
Dua tampilan dalam satu dokumen: **Aktivitas** (yang terjadi, per hari) dan **Perkembangan** (apa yang terlihat, per bulan). Keduanya memakai satu kalender yang sama di atas, supaya tidak ada dua alat untuk hal yang sama.

- **Urutan tetap:** kepala dokumen (lambang + "Jurnal & Progres" + "Catatan Bermain") → pemilih anak → sakelar tab → kalender → isi. Pemilih anak mendahului tab karena anak adalah subjek dokumen; tab mendahului kalender karena kalender dijelaskan oleh tab yang sedang aktif.
- **Kepala dokumen adalah masthead, bukan eyebrow.** Label "Jurnal & Progres" bersama lambang di dalam satu blok menamai dokumen, bukan menghias judul. Jangan pecahkan label itu menjadi baris kecil yang melayang di atas `h1` sendirian.
- **Pemilih anak (`JurnalChildPicker`) — tanpa avatar:** nama + usia saja, tidak ada gambar. Bentuk menyesuaikan jumlah anak — 1 anak: satu baris penuh dengan chevron kanan yang membuka sheet; 2 anak: dua kartu bersebelahan; 3–4 anak: rail horizontal; 5 anak ke atas: rail + ubin "Lainnya" ke sheet. Kartu rail wajib `flex: 0 0 auto; width: 8.5rem` — tanpa itu, `flex: 1 1 0` dari `.child-card` akan memampetkannya jadi inisial ("D.", "R.") dan rail tidak akan pernah tergulir. Semua kartu `role="radio"` di dalam `role="radiogroup"` dengan navigasi panah kiri/kanan/Home/End, karena ini benar-benar satu-pilih; `aria-pressed` milik rel Beranda yang memang banyak-pilih.
- **Sheet "Pilih Anak" (`BottomSheet`)**: daftar radio satu kolom, terpilih pakai `is-selected` kuning + `CentangBulatan` pine; kaki sheet berisi "Kelola Profil Anak" yang menuju `#/profil` — bukan modal kedua di atas modal.
- **Sakelar tab (`role="tablist"`)**: satu thumb kuning absolut yang meluncur 220ms `cubic-bezier(0.22,1,0.36,1)` antara dua tab; thumb itu satu-satunya kuning di layar. `prefers-reduced-motion` mematikan transisinya.
- **Kalender (`MonthStrip`)**: judul bulan + rentang minggu ("28 Sep – 4 Okt") + baris nama hari + 7 sel. Rentang minggu wajib ada — judul bulan saja akan berdusta saat minggu itu melintasi batas bulan. Panah kiri/kanan menggeser **bulan** sekaligus menggeser tanggal terpilih ke hari yang sama di bulan itu (dijepit ke panjang bulan). Hari yang punya aktivitas dapat titik pine 4px; hari terpilih dapat cincin pine 32px berisi angka putih; hari yang belum datang nonaktif. Angka hari berbulan lain tetap `/75` penuh dan hanya turun ke bobot 700 — batas bulan dibaca dari rentang minggu, bukan dari menurunkan kontras.
- **Tab Aktivitas**: plat "Hari Ini" (atau tanggal panjang bila bukan hari ini) + pil mint "N aktivitas selesai"; baris aktivitas (ubin kategori 56px, label kategori, judul dua baris, baris "mood · Selesai", baris catatan Bunda, chevron kanan). Baris tanpa halaman detail tetap tampil tetapi tanpa chevron — jangan menggambar chevron untuk tujuan yang tidak ada. Tanpa catatan: ilustrasi yang sudah ada di repo (`beranda-sapaan.webp`) di bidang `cream-soft`, judul, kalimat ajakan, CTA "Cari Ide Aktivitas" menuju `#/library` dengan preset bucket anak, lalu kartu "Tips untuk Bunda" (deterministik per anak dan tanggal). "Riwayat Sebelumnya" menampilkan 3 hari terakhir dengan "Lihat semua" (12) di kepala; setiap baris membuka tanggalnya.
- **Tab Perkembangan**, lima seksi, satu irama masuk 0/70/140/210ms di atas `card-enter`:
  1. **Ringkasan Bulan Ini** — plat `sage-soft` dengan tiga sel (aktivitas, menit bermain, hari aktif) dipisah garis putih, bukan tiga kartu. Semuanya angka data: `tabular-nums`, bukan angka display.
  2. **Area yang Distimulasi** — satu bar pine per area, panjang proporsional terhadap area tertinggi, minimal 8% supaya yang kecil tetap terbaca. Warna hanya ada di ubin emoji 32px; bar tetap satu warna. Mengetuk baris membuka `SkillInfoModal`. Kosong: kalimat jujur, bukan angka nol palsu.
  3. **Hal yang Mulai Terlihat** — tonggak yang sudah dicentang, ditulis ulang jadi kalimat positif ("Mulai berjalan sendiri beberapa langkah") dan **diurutkan tanggal centang terbaru lebih dulu**; satu langkah berikutnya memakai lingkaran putus-putus. "Lihat semua" hanya muncul di atas 3 item dan mengembangkan daftar ini sendiri, bukan daftar tonggak di bawahnya. Disclaimer "bukan penilaian dokter" selalu ada.
  4. **Tonggak Perkembangan** — usia di kepala sebagai pil baca-saja (tidak ada `<select>` yang mengarang usia anak), lalu rel filter area yang bisa digeser dengan mask fade di kedua ujungnya selama masih ada isi. Tiap baris: lingkaran centang (pine = sudah), teks, dan pil area yang **membuka** `SkillInfoModal` — bukan chevron palsu. Setiap filter area wajib punya isi untuk setiap bucket usia; itu dijaga tes.
  5. **Jurnal Bunda** — garis waktu vertikal: cap `dd Mmm` di kiri, garis hairline, simpul 10px (mint = catatan, biru langit = momen), isi di piring putih. "Catat" membuka sheet komposer (textarea 300 karakter + penghitung). Hanya entri yang bisa dihapus yang punya tombol Hapus; momen punya tautan ke foto.
- **Jurnal Bunda tidak punya kolom tanggal sendiri** — tanggal sudah ada di kalender di atas. Cap hari di garis waktu adalah penanda, bukan header.
- **Data jurnal** adalah irisan lokal seperti `hima:photos` dan `hima:milestones`: `hima:journalNotes`, per anak, tidak ikut backup cloud v2 dan tidak punya operasi outbox. Catatan dan momen (caption foto) keduanya jadi entri; catatan kegiatan pada `PlayRecord` **tidak** — sudah tampil di baris aktivitas, jadi mengulangnya di dua tempat hanya membuat orang tua membaca hal yang sama dua kali.
- **Pilihan anak disimpan di `sessionStorage`** (`jurnal_anak_terpilih`) mengikuti preseden `library_bucket_preset`, bukan state produk: ini pilihan tampilan, bukan data.
- **Tombol SOS Rewel tidak muncul di Jurnal.** Di layar ini tombol mengambang mendarat di atas CTA "Cari Ide Aktivitas". Beranda sudah punya kartu SOS Rewel sendiri di dalam konten, Jurnal tidak punya — jadi `hideSos` di sini.

### Baris Aktivitas Harian (Legacy)
Bentuk lama — lencana nomor bulat 28px, ubin emoji 48px, judul 14px, tombol Mulai persik — sudah tidak berlaku; digantikan Satu Kesatuan Aktivitas Hari Ini di atas. Jangan dikembalikan.

## Do's and Don'ts

Concrete visual guardrails grounded in the incumbent implementation or the user's chosen world. Lead each with "Do" or "Don't" and include exact values only when established. Do not turn a task-specific concept or surface strategy into a system-wide prohibition.

### Do:
- **Do** pakai token (`bg-candy-yellow`, `border-ink`) dan jangan hardcode hex di markup.
- **Do** jaga target sentuh ≥44px (tombol 52px, Mulai 44px, tab navigasi 48px).
- **Do** pakai ikon SVG sendiri untuk UI; emoji hanya untuk isi aktivitas.
- **Do** tulis seluruh UI dalam Bahasa Indonesia yang hangat dan tidak menuntut.
- **Do** hormati `prefers-reduced-motion` untuk card-in dan goyang emoji.
- **Do** beri setiap unit berulang di Beranda anatomi yang sama persis — sub bagian yang satu punya aksi, yang lain punya juga; bedakan isi dan warna, bukan bentuk.
- **Do** ambil warna field, tile, dan teks label dari `CATEGORY_META` satu kategori, supaya identitas warna sub bagian tidak bisa berbeda antar lapis.
- **Do** jaga luminansi ketiga `*-soft` dalam rentang sempit (0.86–0.89) saat meninting ulang, supaya tidak ada section yang lebih berteriak.
- **Do** naikkan opasitas teks sekunder minimal 75% di atas putih dan 70% di atas bidang berwarna, supaya kecil tetap di atas 4.5:1. Opsi nonaktif dikecualikan (komponen tak aktif tidak wajib kontras), tapi jangan dipakai untuk teks yang masih dibaca.
- **Do** beri satu kontrol satu tugas: membaca pakai mint, memutuskan pakai kuning (The Baca-atau-Pilih Rule).
- **Do** gambar hanya kontrol yang punya tujuan: chevron, silang, plus, dan gear harus punya file. Kalau sebuah kontrol tidak punya tujuan, jangan gambar chevron palsu.
- **Do** beri setiap filter/rel horizontal penanda bahwa masih ada isi di luar layar — mask fade di ujung yang masih tersembunyi, scrollbar, atau panah; jangan biarkan konten terpotong diam-diam.

### Don't:
- **Don't** pakai teks Inggris di antarmuka.
- **Don't** pakai lucide atau emoji sebagai ikon UI.
- **Don't** jadikan kuning madu sebagai latar besar; ia hanya aksen keputusan.
- **Don't** samakan warna status dengan warna kategori di bidang yang sama (persik "Mulai" di atas bidang persik, lime di atas bidang lime); status selalu putih atau mint.
- **Don't** tambah dependency untuk pola yang bisa ±40 baris stdlib.
- **Don't** tulis storage langsung di screen; state hanya via `src/store/`.
- **Don't** pakai literal `text-[10px]`; langkah terkecil yang sah adalah micro 11px (`text-[11px]`) dan label 12px (`text-xs`).
- **Don't** turunkan kontras angka kalender untuk menandai bulan lain — pakai bobot, dan biarkan rentang minggu yang menjelaskan batasnya.
