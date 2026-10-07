export interface ParentTip {
  id: string
  category: 'ritme' | 'emosi' | 'koneksi' | 'eksplorasi'
  categoryLabel: string
  title: string
  content: string
}

export const PARENT_TIPS: ParentTip[] = [
  {
    id: 'tip-ritme-cukup',
    category: 'ritme',
    categoryLabel: 'Ritme Harian',
    title: 'Cukup 1–3 Aktivitas Sehari',
    content: 'Kualitas kehadiran Bunda jauh lebih berharga daripada banyaknya mainan. Satu aktivitas 5–10 menit dengan fokus penuh dan senyuman sudah sangat cukup menstimulasi otak si kecil.'
  },
  {
    id: 'tip-eksplorasi-ulang',
    category: 'eksplorasi',
    categoryLabel: 'Eksplorasi',
    title: 'Kekuatan Pengulangan Permainan',
    content: 'Mengulang permainan yang sama bukanlah tanda bosan, melainkan cara otak anak memperkuat jalur sinapsis, melatih ketangkasan, dan membangun rasa aman serta percaya diri.'
  },
  {
    id: 'tip-koneksi-sebelum-instruksi',
    category: 'koneksi',
    categoryLabel: 'Koneksi & Kasih',
    title: 'Koneksi Sebelum Instruksi',
    content: 'Tatap mata si kecil setinggi pandangannya dan dekap dengan lembut sebelum memulai permainan. Rasa aman emosional adalah gerbang utama anak untuk terbuka mencoba hal baru.'
  },
  {
    id: 'tip-eksplorasi-proses',
    category: 'eksplorasi',
    categoryLabel: 'Eksplorasi',
    title: 'Fokus pada Proses, Bukan Hasil',
    content: 'Biarkan si kecil menyentuh, meraba, atau menyusun benda dengan imajinasinya sendiri. Sedikit kekacauan saat bermain adalah tanda anak sedang aktif berpikir dan belajar mandiri.'
  },
  {
    id: 'tip-ritme-screen-free',
    category: 'ritme',
    categoryLabel: 'Ritme Harian',
    title: 'Interaksi Nyata Bebas Layar',
    content: 'Sentuhan fisik, suara hangat Bunda, dan benda nyata di rumah memberikan jutaan koneksi sensorik yang tidak bisa digantikan oleh video atau aplikasi di layar HP mana pun.'
  },
  {
    id: 'tip-emosi-menolak',
    category: 'emosi',
    categoryLabel: 'Keluasan Emosi',
    title: 'Ketika Si Kecil Belum Tertarik',
    content: 'Wajar jika si kecil belum ingin bermain karena sedang lelah atau jenuh. Validasi perasaannya dengan tenang, jangan dipaksa, dan simpan keceriaan untuk mencoba kembali esok hari.'
  },
  {
    id: 'tip-emosi-apresiasi',
    category: 'emosi',
    categoryLabel: 'Keluasan Emosi',
    title: 'Puji Usaha dan Ketekunannya',
    content: 'Berikan apresiasi pada proses dan ketekunannya (“Wah, adik pantang menyerah mencoba memasukkannya!”) agar si kecil tumbuh dengan ketahanan mental dan tidak mudah patah semangat.'
  },
  {
    id: 'tip-koneksi-syukur',
    category: 'koneksi',
    categoryLabel: 'Koneksi & Kasih',
    title: 'Catat Hal Kecil yang Disyukuri',
    content: 'Tawa renyah saat cilukba atau genggaman jemari kecilnya adalah nikmat yang indah. Mencatat satu hal kecil yang disyukuri setiap hari menjadi jurnal pengingat cinta kasih keluarga.'
  }
]
