export interface LegalSection {
  heading: string
  body: string[]
}

export const PRIVACY_VERSION = 1
export const TERMS_VERSION = 1
export const DATA_CONTACT_EMAIL = 'support@idemain.my.id'
export const PRIVACY_EFFECTIVE_DATE = '22 September 2026'

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    heading: 'Siapa kami',
    body: [
      'Ide Main adalah aplikasi panduan ide bermain harian untuk bayi usia 6–24 bulan. Aplikasi berjalan offline-first di perangkat Bunda dan Ayah.',
      `Pengelola data dapat dihubungi melalui surel ${DATA_CONTACT_EMAIL} untuk pertanyaan, keluhan, atau permintaan terkait data pribadi.`
    ]
  },
  {
    heading: 'Data yang kami kumpulkan',
    body: [
      'Profil si kecil: nama panggilan, tanggal lahir, rentang usia, waktu bermain bawaan, dan benda di rumah yang dipilih.',
      'Riwayat bermain: ide yang dimainkan, tanggal, suasana hati, dan perilaku yang dicatat.',
      'Akun Google (bila masuk): nama, surel, dan foto profil dari Google untuk sinkronisasi antar perangkat.',
      'Transaksi Pro (bila membeli): nomor pesanan, nominal, jenis pembayaran, dan status dari Midtrans. Kami tidak menyimpan nomor kartu atau PIN.'
    ]
  },
  {
    heading: 'Untuk apa data dipakai',
    body: [
      'Menyesuaikan rekomendasi bermain dengan usia dan bawaan si kecil.',
      'Menyinkronkan data antar perangkat milik pengguna yang sama saat masuk dengan Google.',
      'Mengaktifkan dan memverifikasi status Pro setelah pembayaran berhasil.'
    ]
  },
  {
    heading: 'Dasar hukum dan persetujuan',
    body: [
      'Dasar pemrosesan kami adalah persetujuan pengguna sesuai Undang-Undang Pelindungan Data Pribadi (UU No. 27 Tahun 2022).',
      'Data anak hanya dimasukkan oleh orang tua atau wali. Dengan menekan Selesai di halaman perkenalan, Bunda menyatakan setuju atas pemrosesan data si kecil untuk keperluan aplikasi.',
      'Persetujuan dapat dicabut kapan saja dengan menghapus data di layar Profil.'
    ]
  },
  {
    heading: 'Di mana data disimpan',
    body: [
      'Utama di perangkat: IndexedDB peramban dengan kunci hima:*. Aplikasi tetap bisa dipakai offline.',
      'Cadangan cloud: Supabase (basis data dan autentikasi) hanya bila pengguna masuk dengan Google. Sinkronisasi terjadi saat ada internet.',
      'Kami tidak memakai analitik, iklan, atau pelacak pihak ketiga di dalam aplikasi.'
    ]
  },
  {
    heading: 'Dibagikan ke siapa',
    body: [
      'Google: untuk masuk akun (OAuth) dan identitas dasar akun.',
      'Supabase: untuk menyimpan cadangan data milik akun pengguna.',
      'Midtrans: untuk memproses pembayaran Pro melalui QRIS.',
      'Data tidak dijual, tidak disewakan, dan tidak dibagikan untuk pemasaran.'
    ]
  },
  {
    heading: 'Berapa lama disimpan',
    body: [
      'Data tersimpan sampai pengguna menghapusnya. Menghapus profil anak ikut menghapus riwayatnya.',
      'Keluar akun membersihkan data di perangkat ini; cadangan cloud tetap ada sampai pengguna memakai Hapus akun dan data cloud.',
      'Cadangan berkas (unduhan JSON) menjadi tanggung jawab pengguna setelah diunduh.'
    ]
  },
  {
    heading: 'Hak Bunda dan Ayah',
    body: [
      'Melihat data: seluruh profil dan riwayat tampil di layar Profil dan Progress.',
      'Mengunduh: tombol Unduh data saya di Profil menyimpan seluruh data sebagai berkas JSON.',
      'Memperbaiki: ubah bawaan anak langsung di Profil.',
      `Menghapus dan mencabut persetujuan: tombol hapus di Profil, atau surel ke ${DATA_CONTACT_EMAIL}.`
    ]
  },
  {
    heading: 'Keamanan',
    body: [
      'Koneksi ke server memakai HTTPS. Akses cloud dibatasi per akun lewat aturan baris Postgres (pengguna hanya bisa membaca dan menulis datanya sendiri).',
      'Kunci publik aplikasi (anon) memang boleh ada di kode; kunci rahasia server tidak pernah dikirim ke aplikasi.',
      'Tidak ada sistem yang sempurna. Bila menemukan celah, segera laporkan ke surel di atas.'
    ]
  },
  {
    heading: 'Perubahan kebijakan',
    body: [
      `Kebijakan versi ${PRIVACY_VERSION} ini berlaku sejak ${PRIVACY_EFFECTIVE_DATE}. Bila berubah, nomor versi naik dan pengguna diminta menyetujui ulang di aplikasi.`
    ]
  }
]

export const TERMS_SECTIONS: LegalSection[] = [
  {
    heading: 'Layanan kami',
    body: [
      'Ide Main memberi ide bermain harian memakai benda yang sudah ada di rumah untuk bayi 6–24 bulan.',
      'Materi bersifat edukasi umum dan pengasuhan, bukan nasihat medis, diagnosis, atau terapi.'
    ]
  },
  {
    heading: 'Keselamatan anak',
    body: [
      'Selalu dampingi si kecil saat bermain. Hentikan aktivitas bila anak tidak nyaman.',
      'Hindari benda kecil yang mudah tertelan, sudut tajam, dan cairan berbahaya.',
      'Bila ragu soal tumbuh kembang, konsultasikan ke dokter anak atau puskesmas.'
    ]
  },
  {
    heading: 'Akun dan perangkat',
    body: [
      'Tanpa akun, data hanya ada di perangkat. Dengan masuk Google, data dicadangkan ke cloud akun tersebut.',
      'Jaga perangkat dan akun Google milik sendiri. Keluar akun akan membersihkan data di perangkat itu.'
    ]
  },
  {
    heading: 'Versi Pro dan pembayaran',
    body: [
      'Versi gratis membuka sebagian ide. Versi Pro membuka seluruh koleksi lewat pembayaran QRIS Midtrans.',
      'Status Pro terikat pada akun Google yang dipakai saat membeli. Hubungi kami bila status belum aktif setelah bayar.'
    ]
  },
  {
    heading: 'Penggunaan yang wajar',
    body: [
      'Dilarang menyalahgunakan, merusak, atau mencoba membobol aplikasi dan layanan pendukungnya.',
      'Konten aktivitas boleh dipakai untuk keluarga sendiri; dilarang menjual ulang materi aplikasi.'
    ]
  },
  {
    heading: 'Ketersediaan dan tanggung jawab',
    body: [
      'Aplikasi disediakan apa adanya dan dapat dipakai offline. Kami berupaya menjaga layanan tetap andal.',
      'Sejauh diizinkan hukum, kami tidak bertanggung jawab atas kerugian akibat kelalaian pengawasan saat bermain.'
    ]
  },
  {
    heading: 'Perubahan dan kontak',
    body: [
      `Syarat versi ${TERMS_VERSION} ini dapat diperbarui; versi terbaru selalu tampil di aplikasi.`,
      `Pertanyaan soal syarat: ${DATA_CONTACT_EMAIL}.`
    ]
  }
]
