export interface LegalSection {
  heading: string
  body: string[]
}

export const PRIVACY_VERSION = 2
export const TERMS_VERSION = 2
export const DATA_CONTACT_EMAIL = 'support@idemain.my.id'
export const PRIVACY_EFFECTIVE_DATE = '7 Oktober 2026'

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    heading: 'Siapa kami',
    body: [
      'Ide Main adalah aplikasi panduan ide bermain harian untuk anak usia 6 bulan hingga 5 tahun (6–60 bulan). Aplikasi dirancang dengan prinsip offline-first di perangkat Bunda dan Ayah guna mendorong interaksi fisik nyata yang sehat tanpa screen time anak.',
      `Pengelola data dapat dihubungi melalui surel resmi ${DATA_CONTACT_EMAIL} untuk pertanyaan, saran, atau permohonan terkait data pribadi keluarga.`
    ]
  },
  {
    heading: 'Data yang kami kumpulkan',
    body: [
      'Profil si kecil: nama panggilan, tanggal lahir, rentang usia, preferensi waktu bermain harian, dan benda di rumah yang dipilih.',
      'Riwayat bermain: ide aktivitas yang diselesaikan, tanggal pelaksanaan, catatan suasana hati anak, serta respon perilaku yang dicatat orang tua.',
      'Foto momen bermain (Capture the Moment): foto kegiatan bermain anak yang diunggah secara sukarela oleh orang tua sebagai kenangan dan jurnal visual perkembangan.',
      'Catatan jurnal & ceklis stimulasi: catatan pengasuhan mandiri serta ceklis capaian stimulasi tumbuh kembang si kecil.',
      'Akun Google (bila masuk): nama, surel, dan foto profil dari akun Google Anda semata-mata untuk kemudahan autentikasi dan pencadangan data teks.',
      'Transaksi Pro (bila membeli): nomor pesanan, nominal, jenis pembayaran, dan status verifikasi dari gerbang pembayaran Midtrans. Kami tidak pernah menerima, melihat, atau menyimpan nomor kartu perbankan maupun PIN Anda.'
    ]
  },
  {
    heading: 'Untuk apa data dipakai',
    body: [
      'Menyajikan rekomendasi aktivitas bermain harian yang selaras dengan tahapan usia dan ketersediaan benda di rumah.',
      'Menyimpan catatan jurnal tumbuh kembang dan riwayat bermain anak.',
      'Menyinkronkan data profil dan riwayat aktivitas (berupa data teks) antar perangkat milik orang tua saat masuk menggunakan akun Google yang sama.',
      'Mengaktifkan dan memvalidasi status langganan Ide Main Pro setelah pembayaran terverifikasi.'
    ]
  },
  {
    heading: 'Dasar hukum dan persetujuan',
    body: [
      'Dasar hukum pemrosesan data adalah persetujuan eksplisit pengguna sesuai ketentuan Undang-Undang Pelindungan Data Pribadi (UU No. 27 Tahun 2022).',
      'Data anak hanya boleh dimasukkan dan dikelola oleh orang tua atau wali yang sah. Dengan menyelesaikan halaman pengenalan awal, Bunda/Ayah menyatakan persetujuan atas pemrosesan data untuk keperluan aplikasi.',
      'Persetujuan ini dapat ditarik atau dibatalkan kapan saja dengan menghapus profil anak di menu Profil atau menghubungi pengelola.'
    ]
  },
  {
    heading: 'Di mana data disimpan (Privasi Foto Lokal)',
    body: [
      'Foto Momen 100% LOKAL (Tidak Disimpan di Cloud): Seluruh foto kenangan bermain (Capture the Moment) yang diunggah HANYA tersimpan di memori peramban perangkat Anda (IndexedDB dengan kunci hima:photos). Foto TIDAK PERNAH diunggah, dikirim, atau dicadangkan ke server cloud mana pun (termasuk Supabase maupun Google). Privasi visual anak tetap aman seutuhnya di perangkat Bunda dan Ayah.',
      'Kompresi & Retensi Foto: Foto dikompresi langsung di peramban perangkat Anda sebelum disimpan untuk menjaga performa memori. Foto disimpan lokal dengan masa retensi maksimal 90 hari sebelum dibersihkan otomatis, atau dapat dihapus manual kapan pun oleh orang tua.',
      'Data Teks Utama di Perangkat: Profil anak, preferensi, jurnal, dan riwayat aktivitas disimpan di IndexedDB lokal perangkat (kunci hima:*), memungkinkan aplikasi berjalan lancar tanpa koneksi internet (offline-first).',
      'Cadangan Cloud (Hanya Teks): Bila masuk dengan akun Google, hanya data teks (profil anak dan riwayat kegiatan) yang dicadangkan ke basis data Supabase terenkripsi agar sinkron di perangkat lain Anda. Sekali lagi, foto anak tidak ikut dicadangkan.',
      'Bebas Pelacak & Iklan: Kami tidak memasang analitik pihak ketiga, jaringan iklan, piksel pelacak perilaku, maupun cookie komersial di dalam aplikasi.'
    ]
  },
  {
    heading: 'Izin akses perangkat (Kamera dan Galeri)',
    body: [
      'Aplikasi hanya mengakses kamera atau galeri foto perangkat saat Bunda atau Ayah secara sengaja menekan tombol "Tambah foto" atau "Ganti foto".',
      'Kami tidak pernah mengakses kamera, mikrofon, atau berkas perangkat di latar belakang tanpa tindakan langsung dari pengguna.'
    ]
  },
  {
    heading: 'Dibagikan ke siapa',
    body: [
      'Google: penyedia autentikasi masuk akun (OAuth) dan identitas dasar akun pengguna.',
      'Supabase: penyedia penyimpanan basis data cloud terenkripsi untuk cadangan data teks akun Anda.',
      'Midtrans: penyedia gerbang pembayaran resmi untuk memproses transaksi Pro (melalui QRIS).',
      'Data pribadi Anda dan si kecil tidak pernah dijual, disewakan, dialihkan, atau dibagikan kepada pihak ketiga mana pun untuk tujuan periklanan atau pemasaran.'
    ]
  },
  {
    heading: 'Berapa lama data disimpan dan penghapusan',
    body: [
      'Data lokal tersimpan di peramban hingga pengguna menghapusnya atau membersihkan penyimpanan situs.',
      'Menghapus profil anak di aplikasi akan langsung menghapus seluruh catatan riwayat dan foto lokal yang terkait dengan anak tersebut.',
      'Keluar dari akun akan membersihkan salinan data dari perangkat saat ini.',
      'Pengguna dapat menghapus seluruh akun dan data cadangan di cloud secara permanen melalui tombol "Hapus akun & data cloud" di layar Profil.'
    ]
  },
  {
    heading: 'Hak Bunda dan Ayah atas data pribadi',
    body: [
      'Hak Mengakses: Melihat seluruh data profil anak, riwayat bermain, jurnal, dan foto yang tersimpan di layar Beranda, Jurnal, dan Profil.',
      'Hak Memperbaiki: Mengubah data anak, preferensi, maupun catatan aktivitas kapan pun.',
      'Hak Menghapus & Menarik Persetujuan: Menghapus foto momen per hari, menghapus profil anak, atau meminta penghapusan akun menyeluruh.',
      `Untuk pelaksanaan hak data pribadi atau pertanyaan perlindungan data, hubungi surel kami di ${DATA_CONTACT_EMAIL}.`
    ]
  },
  {
    heading: 'Keamanan data',
    body: [
      'Seluruh komunikasi jaringan antara aplikasi dan server cloud dilindungi dengan enkripsi HTTPS/TLS.',
      'Akses basis data cloud dilindungi aturan baris (Row Level Security / RLS) di Postgres, sehingga hanya akun pemilik yang memiliki wewenang membaca dan mengubah datanya sendiri.',
      'Kunci rahasia server tidak pernah dikirimkan atau disimpan di aplikasi klien.',
      'Jika menemukan kerentanan sistem, mohon laporkan sesegera mungkin ke alamat surel pengelola di atas.'
    ]
  },
  {
    heading: 'Perubahan kebijakan',
    body: [
      `Kebijakan privasi versi ${PRIVACY_VERSION} ini berlaku sejak ${PRIVACY_EFFECTIVE_DATE}. Apabila terdapat perubahan mendasar pada ketentuan privasi, versi kebijakan akan diperbarui dan pengguna akan diminta meninjau ulang persetujuan di aplikasi.`
    ]
  }
]

export const TERMS_SECTIONS: LegalSection[] = [
  {
    heading: 'Layanan kami',
    body: [
      'Ide Main menyediakan ide bermain harian dan stimulasi tumbuh kembang anak usia 6 bulan hingga 5 tahun (6–60 bulan) dengan memanfaatkan benda yang sudah ada di rumah.',
      'Materi dalam aplikasi disusun sebagai panduan edukasi pengasuhan umum, bukan pengganti nasihat medis, evaluasi tumbuh kembang klinis, maupun terapi dokter spesialis anak.'
    ]
  },
  {
    heading: 'Keselamatan dan pendampingan anak',
    body: [
      'Orang tua atau pengasuh wajib mendampingi dan mengawasi si kecil secara penuh selama bermain.',
      'Pastikan area bermain aman dari bahaya tersedak (benda kecil tertelan), sudut tajam, cairan panas, atau zat kimia berbahaya.',
      'Segera hentikan kegiatan jika anak menunjukkan rasa lelah, cemas, atau ketidaknyamanan.'
    ]
  },
  {
    heading: 'Akun dan penyimpanan data',
    body: [
      'Tanpa akun Google, seluruh data (termasuk foto momen dan riwayat) tersimpan secara lokal di perangkat Anda.',
      'Dengan masuk Google, data teks dicadangkan ke cloud untuk sinkronisasi antar perangkat Anda. Foto momen tetap disimpan lokal di perangkat Anda demi menjaga privasi anak.',
      'Pengguna bertanggung jawab penuh menjaga keamanan perangkat pribadi dan akun Google yang digunakan.'
    ]
  },
  {
    heading: 'Ketentuan foto dan konten kenangan',
    body: [
      'Foto yang diunggah ke jurnal momen disimpan secara lokal di perangkat Anda dan tidak dipublikasikan ke publik.',
      'Pengguna bertanggung jawab atas konten gambar yang disimpan di perangkat miliknya sendiri.'
    ]
  },
  {
    heading: 'Versi Pro dan pembayaran',
    body: [
      'Versi gratis menyediakan akses ide bermain harian. Versi Pro membuka seluruh bank aktivitas bermain dan fitur pendukung penuh.',
      'Pembayaran versi Pro dilakukan secara aman melalui gerbang pembayaran resmi QRIS Midtrans.',
      'Hak akses Pro terikat pada akun Google yang digunakan saat pembelian. Hubungi kami bila memerlukan bantuan aktivasi.'
    ]
  },
  {
    heading: 'Penggunaan yang wajar dan hak cipta',
    body: [
      'Materi kurikulum bermain di Ide Main dilindungi hak cipta untuk penggunaan pribadi keluarga.',
      'Dilarang memperbanyak, menjual kembali, mendistribusikan secara komersial, atau merekayasa balik sistem aplikasi tanpa izin tertulis dari pengelola.'
    ]
  },
  {
    heading: 'Ketersediaan dan batasan tanggung jawab',
    body: [
      'Aplikasi disediakan sebagaimana adanya (as-is) dan dapat digunakan secara offline. Kami senantiasa berupaya menjaga performa sistem tetap prima.',
      'Sejauh diizinkan hukum yang berlaku, Ide Main tidak bertanggung jawab atas kerugian atau kecelakaan yang terjadi akibat kelalaian dalam pengawasan keselamatan anak saat beraktivitas.'
    ]
  },
  {
    heading: 'Perubahan syarat dan kontak',
    body: [
      `Syarat dan ketentuan versi ${TERMS_VERSION} ini dapat diperbarui sewaktu-waktu. Versi terbaru selalu dapat diakses di dalam aplikasi.`,
      `Pertanyaan seputar ketentuan layanan dapat dikirimkan ke surel ${DATA_CONTACT_EMAIL}.`
    ]
  }
]
