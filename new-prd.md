# PRD — Hari Ini Main Apa?

## 1. Product Overview

**Working Name:** Hari Ini Main Apa?

**Target:** Orang tua dengan anak usia 6–24 bulan.

**Core Promise:**

> Setiap hari, satu ide bermain sederhana yang bisa dilakukan bersama si kecil.

Hari Ini Main Apa? adalah web app mobile-first yang membantu orang tua menemukan aktivitas bermain yang sesuai usia anak, menggunakan benda yang sudah tersedia di rumah, dengan durasi singkat dan tujuan perkembangan yang jelas.

Produk bukan aplikasi untuk membuat anak bermain dengan layar. **Orang tua menggunakan aplikasi, kemudian bermain bersama anak di dunia nyata.**

---

# 2. Problem

Masalah utama orang tua bukan kekurangan mainan, tetapi kekurangan ide.

Pertanyaan yang sering muncul:

- "Hari ini main apa ya?"
- "Anak saya cepat bosan, mau diajak main apa?"
- "Ada aktivitas sederhana yang bisa dilakukan di rumah?"
- "Saya cuma punya 5–10 menit, bisa main apa?"
- "Kalau sedang capek, aktivitas apa yang tidak ribet?"
- "Mainan yang ada di rumah bisa dimainkan dengan cara apa?"

### Core Problem

> **Saya ingin bermain dan berinteraksi dengan anak, tetapi setiap hari bingung harus melakukan apa.**

---

# 3. Target User

## Primary User

Ibu muda dengan anak usia 6–24 bulan, terutama:

- First-time mother
- Aktif menggunakan smartphone
- Sering mencari informasi parenting
- Ingin mengurangi screen time anak
- Ingin melakukan aktivitas bersama anak
- Memiliki waktu terbatas
- Tidak ingin aktivitas yang membutuhkan banyak persiapan

## Secondary User

- Ayah
- Kakek/nenek
- Pengasuh/caregiver

---

# 4. Product Positioning

### Positioning

> **Bukan aplikasi belajar anak. Bukan kumpulan artikel parenting.**
>
> **Hari Ini Main Apa? adalah teman orang tua untuk menemukan ide bermain yang bisa langsung dilakukan bersama anak.**

### Marketing Message

> **"Buka aplikasi. Dapat ide. Langsung main."**

Alternatif:

> **"Setiap hari, satu ide bermain untuk si kecil."**

> **"Tidak perlu beli mainan baru. Gunakan yang ada di rumah."**

---

# 5. Product Principles

## 5.1 Parent-first

Yang menggunakan aplikasi adalah orang tua.

Anak tidak perlu menggunakan smartphone untuk menikmati aktivitas.

## 5.2 Real-world first

Setiap aktivitas harus bisa dilakukan di dunia nyata.

## 5.3 Short activity

Mayoritas aktivitas berdurasi:

- 5 menit
- 10 menit
- 15 menit
- 20 menit

## 5.4 Low preparation

Aktivitas sebaiknya membutuhkan sedikit atau tanpa persiapan.

## 5.5 Simple instruction

Orang tua harus dapat memahami aktivitas dalam waktu kurang dari 30 detik.

## 5.6 Encouraging

Aplikasi tidak boleh membuat orang tua merasa gagal ketika anak tidak tertarik atau belum mengikuti aktivitas.

## 5.7 Evidence-informed

Aktivitas perlu disusun berdasarkan sumber perkembangan anak yang kredibel dan ditinjau secara profesional sebelum dipublikasikan.

## 5.8 Safety-first

Setiap aktivitas harus memiliki safety notes jika terdapat risiko tertentu.

Aktivitas tidak boleh menggunakan benda yang berisiko:

- tersedak
- tajam
- beracun
- terlalu panas
- jatuh
- atau tidak sesuai usia

---

# 6. Core User Experience

Core loop:

```text
Buka aplikasi
    ↓
Lihat "Hari Ini"
    ↓
Dapat satu rekomendasi aktivitas
    ↓
Lihat cara bermain
    ↓
Bermain bersama anak
    ↓
Tandai selesai
    ↓
Catat respons anak
    ↓
Lihat progress
    ↓
Kembali besok

Tujuan utama adalah membangun kebiasaan:

Parent → Child → Real-world interaction

bukan:

Parent → App → Child screen time

7. Core Feature — "Hari Ini"

Home harus memberikan satu rekomendasi utama.

Contoh:

☀️ Hari ini main apa?

Punya waktu 10 menit?

Coba Masuk & Keluar.

🧸 10 menit
🖐️ Motorik
🗣️ Bahasa

Mulai bermain →

Jangan langsung menampilkan puluhan aktivitas.

Tujuannya adalah mengurangi decision fatigue.

8. Home Screen

Contoh struktur UI:

┌─────────────────────────────────┐
│ 👋 Hai, Bunda!                  │
│                                 │
│ Raka • 14 bulan                 │
│                                 │
│ ┌─────────────────────────────┐ │
│ │                             │ │
│ │       ☀️ HARI INI           │ │
│ │                             │ │
│ │    Main 10 menit yuk!       │ │
│ │                             │ │
│ │    🎨 Masuk & Keluar        │ │
│ │                             │ │
│ │    10 menit                 │ │
│ │                             │ │
│ │      Mulai bermain →        │ │
│ └─────────────────────────────┘ │
│                                 │
│ 💡 Butuh ide lain?              │
│                                 │
│ 🧸 Dalam rumah   🌳 Luar rumah  │
│                                 │
│ 🌱 Minggu ini                   │
│ ███████░░░ 7 aktivitas          │
└─────────────────────────────────┘
9. Onboarding
Screen 1 — Welcome

👋 Hai, Bunda!

Yuk cari tahu aktivitas bermain yang cocok untuk si kecil.

CTA:

Mulai

Screen 2 — Child Profile

Input:

Nama anak
Tanggal lahir

Aplikasi menghitung usia secara otomatis.

Contoh:

Raka — 14 bulan

Screen 3 — Play Preferences

Opsional:

Aktivitas di rumah
Aktivitas di luar rumah
Aktivitas tenang
Aktivitas aktif
Aktivitas tanpa alat
Aktivitas menggunakan benda rumah
Screen 4 — Time Availability

Biasanya Bunda punya waktu berapa lama untuk bermain?

Pilihan:

5 menit
10 menit
15 menit
20+ menit

Pengaturan ini dapat diubah kapan saja.

10. Activity Detail

Contoh aktivitas:

🧦 Cari Pasangannya

Usia: 18–24 bulan

Durasi: 10 menit

Energi: Santai

Tujuan
Matching
Perhatian
Problem solving
Kosakata sederhana
Yang dibutuhkan

2–3 pasang kaus kaki.

Cara bermain

01 — Siapkan

Letakkan beberapa kaus kaki di lantai.

02 — Tunjukkan

Ambil satu kaus kaki.

"Ini kaus kaki."

03 — Cari pasangan

"Mana yang sama?"

04 — Biarkan anak mencoba

Jangan langsung membantu.

05 — Beri respons

Jika menemukan:

"Ketemu! Sama!"

11. Visual Activity Guide

Aktivitas sebaiknya menggunakan ilustrasi atau gambar.

Contoh:

①          ②          ③

🧦         🧦          🧦
 ↓          ↓           ↓

Pilih       Cari       Cocokkan

Tujuan:

Orang tua memahami aktivitas dengan cepat tanpa membaca artikel panjang.

12. "Kalau Anak Tidak Mau?"

Setiap aktivitas dapat memiliki bagian:

Kalau anak tidak tertarik...

Tidak apa-apa 😊

Coba:

Gunakan benda yang lebih menarik
Ikut bermain terlebih dahulu
Kurangi jumlah benda
Ubah posisi bermain
Coba lagi lain waktu

Prinsip:

Jangan memaksa anak menyelesaikan aktivitas.

13. Activity Completion

Setelah bermain:

🎉 Selesai bermain!

Terima kasih sudah meluangkan waktu bermain bersama si kecil hari ini.

Bagaimana respons anak?
😊 Sangat tertarik
🙂 Tertarik
😐 Biasa saja
😴 Tidak tertarik
Anak tadi...
☐ Mengikuti
☐ Mencoba sendiri
☐ Meniru
☐ Menunjuk
☐ Mengulang aktivitas
☐ Tertawa/antusias

Data ini digunakan sebagai catatan aktivitas, bukan diagnosis perkembangan.

14. Progress

Jangan memberikan skor seperti:

"Motorik: 78%"

Jangan membuat orang tua merasa anak sedang diuji.

Gunakan:

🌱 Perjalanan Bermain

Raka sudah bermain 23 kali bulan ini.

Kategori:

🖐️ Motorik — 8 aktivitas
🧠 Kognitif — 5 aktivitas
🗣️ Bahasa — 6 aktivitas
🤝 Sosial-emosional — 4 aktivitas

Ini menunjukkan aktivitas yang dilakukan, bukan nilai kemampuan anak.

15. Play Garden

Gunakan visual progress yang emosional.

Hari 1
🌱

Hari 7
🌿

Hari 14
🌳

Hari 30
🌳🌸🦋

Tujuannya adalah memvisualisasikan konsistensi orang tua.

16. Activity Library

Menu:

Cari aktivitas

Filter berdasarkan:

Usia
6–9 bulan
10–12 bulan
13–18 bulan
19–24 bulan
Durasi
≤5 menit
5–10 menit
10–15 menit
15+ menit
Lokasi
🏠 Dalam rumah
🌳 Luar rumah
Energi
😴 Tenang
🙂 Santai
🤸 Aktif
Fokus
🖐️ Motorik
🧠 Kognitif
🗣️ Bahasa
❤️ Sosial-emosional
👀 Sensorik
17. "Barang yang Ada di Rumah"

Ini dapat menjadi salah satu differentiator utama.

User memilih:

Apa yang ada di rumah?

☑ Kardus
☑ Kaus kaki
☑ Mangkuk
☑ Bola
☑ Gelas plastik
☐ Sedotan

Kemudian:

Kami menemukan 12 aktivitas untuk Raka.

Contoh:

Kardus
Masuk & keluar
Dorong kardus
Masukkan bola
Cari benda
Kotak kejutan
18. Mood Bunda

Fitur opsional yang dapat meningkatkan personalisasi.

Home:

Hari ini Bunda bagaimana?

😴 Capek
🙂 Biasa
😊 Semangat
Jika 😴 Capek

Rekomendasi:

Membaca buku
Cari benda
Menyanyi
Menunjuk gambar
Jika 😊 Semangat

Rekomendasi:

Obstacle sederhana
Dance & freeze
Lempar bola
Permainan bergerak
19. Mode "Anak Mulai Bosan"

CTA:

😩 Anak mulai bosan?

User memilih:

Waktu
5 menit
10 menit
15 menit
Lokasi
🏠 Rumah
🌳 Luar

Kemudian aplikasi menampilkan:

🎯 Coba ini sekarang

Cari Bola

Tanpa persiapan.

Durasi 5 menit.

20. Aktivitas Berdasarkan Rutinitas

Kategori:

🌅 Pagi
🍚 Makan
🛁 Mandi
🧸 Bermain
📖 Membaca
🚶 Jalan-jalan
🌙 Sebelum tidur

Contoh:

Saat makan
Kenalkan nama makanan
Pilih makanan
Masukkan makanan ke wadah
Tunjuk dan sebutkan warna
Gunakan kata "lagi" dan "habis"
21. Activity Categories
🖐️ Motorik Halus
Memasukkan benda
Mengambil benda
Menyusun
Mencocokkan
Memindahkan
🤸 Motorik Kasar
Merangkak
Berjalan
Mendorong
Menarik
Obstacle sederhana
🧠 Kognitif
Sebab-akibat
Matching
Mencari benda
Sorting
Problem solving
🗣️ Bahasa
Menamai benda
Meniru suara
Menunjuk
Mengikuti instruksi
Membaca buku bersama
❤️ Sosial-Emosional
Ekspresi wajah
Meniru
Bergantian
Permainan interaksi
👀 Sensorik
Tekstur
Suara
Air
Warna
Eksplorasi benda aman
22. Parent Script

Setiap aktivitas dapat menyediakan kalimat yang dapat langsung digunakan orang tua.

Contoh:

"Mana bola?"

"Ini bola."

"Bola masuk!"

"Bola keluar!"

Fitur ini meningkatkan value karena aplikasi bukan hanya memberi aktivitas, tetapi juga membantu orang tua tahu apa yang harus dikatakan saat bermain.

23. Content Architecture

Aktivitas tidak disimpan sebagai artikel biasa.

Struktur:

Activity
│
├── Age Range
├── Skills
├── Duration
├── Energy
├── Location
├── Materials
├── Preparation
├── Steps
├── Parent Script
├── Safety Notes
├── Variations
└── Observation

Satu aktivitas dapat muncul di berbagai konteks.

Contoh:

"Masuk & Keluar"
│
├── 10–14 bulan
├── 14–18 bulan
├── Indoor
├── 5 menit
├── Motorik
├── Bahasa
├── Tanpa mainan
└── Kardus / mangkuk / wadah
24. Contoh Content Object
{
  "title": "Masuk & Keluar",
  "age": {
    "min": 10,
    "max": 18
  },
  "duration": 5,
  "energy": "calm",
  "location": "indoor",
  "skills": [
    "fine_motor",
    "language",
    "cause_effect"
  ],
  "materials": [
    "bowl",
    "safe_toys"
  ],
  "steps": [
    "Masukkan benda ke dalam wadah",
    "Ucapkan 'masuk'",
    "Keluarkan benda",
    "Ucapkan 'keluar'",
    "Biarkan anak mencoba"
  ],
  "parent_script": [
    "Masuk!",
    "Keluar!",
    "Mana mainannya?"
  ],
  "responses": [
    "looks",
    "reaches",
    "grasps",
    "imitates",
    "vocalizes"
  ]
}
25. Safety

Karena target usia masih kecil, safety menjadi bagian dari content pipeline.

Setiap aktivitas perlu diperiksa:

Risiko tersedak
Benda kecil
Benda tajam
Benda panas
Benda beracun
Risiko jatuh
Air
Aktivitas luar rumah
Pengawasan orang dewasa

Contoh:

⚠️ Catatan keamanan: Gunakan benda berukuran cukup besar dan selalu dampingi anak. Jangan gunakan benda kecil yang mudah masuk ke mulut.

Aplikasi tidak boleh menganggap aktivitas aman hanya karena terlihat sederhana.

26. PWA

Web app harus dibuat sebagai Progressive Web App.

User dapat:

Browser → Add to Home Screen

Kemudian aplikasi terasa seperti aplikasi mobile.

Keuntungan:

Tidak perlu membuat Android native di awal
Satu codebase
Mudah update
Bisa digunakan dari browser
Dapat dibuat installable
27. Tech Stack MVP
Frontend
Nuxt 3
Vue 3
Tailwind CSS
PWA
Backend
Go
REST API
Database
PostgreSQL
Authentication

Tahap awal:

Email/password

Tahap berikutnya:

Google Login
Hosting

Frontend:

Cloudflare Pages / Vercel

Backend:

VPS / Cloud Run

Database:

Managed PostgreSQL
28. MVP
Must Have
Landing page
Register/Login
Child profile
Age calculation
Home / Hari Ini
Daily activity
Activity detail
Activity completion
Activity library
Filter
Basic progress
PWA
Basic reminder
Nice to Have
Mood Bunda
"Anak mulai bosan?"
Barang yang ada di rumah
Play Garden
Printable cards
Multiple children
Jangan dibuat di MVP
AI
Speech recognition
Video analysis
Community
Forum
Chat dokter
Marketplace
Social network
Wearable integration
29. Monetization

Model awal:

Free
20 aktivitas
Basic child profile
Daily recommendation
Basic progress
Premium Lifetime

Target harga:

Rp49.000–79.000

Mendapat:

300+ aktivitas
Semua usia 6–24 bulan
Semua filter
Mood recommendation
Activity by household objects
Routine activities
Printable cards
Progress
Multiple child profile
Bundle

Jika nantinya digabung dengan aplikasi stimulasi bicara:

Rp99.000

Hari Ini Main Apa? + BicaraBersama

30. Content Strategy

Technology bukan moat utama.

Moat utama adalah:

Database aktivitas yang berkualitas, terstruktur, aman, dan relevan dengan kehidupan keluarga Indonesia.

Target awal:

300 aktivitas

Setiap aktivitas memiliki metadata:

usia
durasi
lokasi
energi
bahan
skill
rutinitas
safety
variasi
parent script

Satu aktivitas dapat menghasilkan banyak kombinasi rekomendasi.

31. Growth Strategy
Acquisition

Konten pendek:

Instagram Reels
TikTok
Pinterest
Facebook parenting groups
SEO

Contoh konten:

"3 permainan bayi 10 menit menggunakan kardus."

CTA:

"Butuh lebih banyak ide? Coba Hari Ini Main Apa?"

SEO

Target long-tail:

permainan bayi 10 bulan
aktivitas anak 1 tahun di rumah
permainan anak 18 bulan
kegiatan bayi tanpa mainan
aktivitas anak saat bosan
permainan anak menggunakan kardus
32. Referral

Setelah aktivitas selesai:

🎉 Aktivitas selesai!

CTA:

Bagikan aktivitas ini ke Bunda lain

Share card:

┌─────────────────────────┐
│ 🌱 HARI INI MAIN APA?   │
│                         │
│ 🧸 Masuk & Keluar       │
│                         │
│ 5 menit                 │
│ Tanpa beli mainan       │
│                         │
│ hariinimainapa.id       │
└─────────────────────────┘
33. North Star Metric

Jangan fokus pada:

jumlah akun terdaftar.

North Star Metric:

Weekly Completed Parent-Child Activities

Contoh:

User aktif minggu ini: 1.000
Aktivitas selesai: 4.200
Rata-rata: 4,2 aktivitas/user/minggu

Metric ini lebih dekat dengan value produk.

34. Product Metrics
Activation

Persentase user yang:

membuat profil anak + menyelesaikan aktivitas pertama.

Engagement
aktivitas/user/minggu
hari aktif/minggu
completion rate
Retention
D7
D30
Monetization
Free → Premium conversion
Revenue per user
Lifetime purchase rate
Content
Aktivitas paling sering dipilih
Aktivitas paling sering diselesaikan
Aktivitas paling sering dilewati
Aktivitas dengan rating tertinggi
35. Roadmap
Phase 1 — MVP

Target: 4–6 minggu

Landing
Auth
Child profile
Daily recommendation
50–100 aktivitas awal
Activity detail
Completion
Basic progress
PWA
Phase 2
200–300 aktivitas
Filter
Barang di rumah
Mood Bunda
Routine activities
Reminder
Play Garden
Printable cards
Phase 3
Android wrapper/native app
Multiple child profiles
Offline-first
Personalized recommendations
Premium content
Phase 4

Pertimbangkan AI untuk rekomendasi:

"Saya punya 10 menit, anak 14 bulan, di rumah, dan hanya punya kardus. Bisa main apa?"

AI tidak menghasilkan aktivitas secara bebas. AI memilih dari knowledge base aktivitas yang sudah ditinjau dan tervalidasi.

36. Future Product Ecosystem

Hari Ini Main Apa? dapat berkembang menjadi platform parent-child interaction:

                 👩 BUNDA
                    │
        ┌───────────┼───────────┐
        │           │           │
        ▼           ▼           ▼
     🧸 PLAY      🗣️ TALK     📖 READ
        │           │           │
        └───────────┼───────────┘
                    ▼
                 👶 CHILD
                    │
                    ▼
               🌱 PROGRESS

Produk berikutnya dapat mencakup:

Daily play
Communication activities
Reading activities
Songs
Routine activities
Printable activities
Parent resources

Namun MVP tetap fokus pada:

"Hari ini kita main apa?"

37. Final Product Definition
Nama

Hari Ini Main Apa?

Target

Orang tua dengan anak 6–24 bulan.

Problem

Orang tua sering kehabisan ide aktivitas bermain yang sederhana dan sesuai usia.

Solution

Web app yang setiap hari memberikan ide bermain yang:

sesuai usia
singkat
mudah dilakukan
menggunakan benda di sekitar rumah
memiliki tujuan aktivitas yang jelas
dilengkapi panduan langkah demi langkah
dapat dicatat setelah dilakukan
Core Loop

Buka → Pilih → Main → Catat → Kembali besok

Core Value Proposition

"Setiap hari, satu ide bermain untuk dilakukan bersama si kecil."

MVP Killer Feature

Buka aplikasi → tentukan waktu yang tersedia → dapatkan satu aktivitas yang bisa langsung dilakukan.

Monetization

Rp49.000–79.000 Lifetime

Long-term Vision

Menjadi daily companion bagi orang tua untuk menciptakan lebih banyak interaksi bermakna bersama anak usia dini.
