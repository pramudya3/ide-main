import { BANK_ACTIVITIES } from './bankActivities'

const THEMES: Array<{ keys: string[]; emoji: string }> = [
  { keys: ['sikat lantai', 'pel lantai', 'sapu lantai', 'sikat kamar mandi'], emoji: '🧹' },
  { keys: ['gelas', 'piring', 'cangkir'], emoji: '🥛' },
  { keys: ['rawat hewan', 'kucing', 'ikan', 'anjing', 'hewan peliharaan', 'hewan'], emoji: '🐾' },
  { keys: ['cubit biskuit', 'cubit roti', 'cubit tisu', 'cubit kapas', 'cubit spons'], emoji: '✂️' },
  { keys: ['ambilkan tisu', 'tisu'], emoji: '🧻' },
  { keys: ['bau', 'cium', 'aroma', 'wangi'], emoji: '👃' },
  { keys: ['sepatu', 'sandal', 'slipon', 'parkir'], emoji: '👟' },
  { keys: ['kaus kaki', 'kaos kaki'], emoji: '🧦' },
  { keys: ['topi', 'payung', 'jaket hujan'], emoji: '🧢' },
  { keys: ['hidung', 'mata', 'mulut', 'telinga', 'telapak', 'kaki', 'tangan'], emoji: '👤' },
  { keys: ['emosi', 'perasaan'], emoji: '💗' },
  { keys: ['sajak', 'puisi'], emoji: '🎵' },
  { keys: ['pidato', 'presentasi', 'wawancara', 'debat'], emoji: '🎤' },
  { keys: ['hafalan', 'surat', 'hijaiyah', 'juz'], emoji: '📜' },
  { keys: ['kisah nabi', 'nabi'], emoji: '🕌' },
  { keys: ['doa', 'salat', 'sholat'], emoji: '🤲' },
  { keys: ['dream', 'mimpi'], emoji: '💭' },
  { keys: ['kumur'], emoji: '💧' },
  { keys: ['sikat gigi', 'gosok gigi', 'sela gigi', 'odol', 'floss'], emoji: '🪥' },
  { keys: ['basuh tangan', 'cuci tangan', 'sabun'], emoji: '🧼' },
  { keys: ['mandi', 'bak mandi', 'keringkan', 'lap muka', 'cuci muka', 'cuci kaki', 'kuku'], emoji: '🛁' },
  { keys: ['sisir', 'ikat rambut', 'gaya rambut', 'rambut'], emoji: '💇' },
  { keys: ['gigi 1 menit', 'gigergeraham', 'sikat gigi 2 menit'], emoji: '😁' },
  { keys: ['popok', 'bilas', 'ganti'], emoji: '🧷' },
  { keys: ['toilet', 'pipis', 'bab', 'flush', 'cebok'], emoji: '🚽' },
  { keys: ['makan', 'suap', 'makanan', 'nasi', 'camilan', 'beres piring', 'susun kotak makanan'], emoji: '🍚' },
  { keys: ['minum', 'gelas', 'botol', 'cangkir', 'susu', 'campur', 'tuang'], emoji: '🥛' },
  { keys: ['sendok', 'garpu', 'aduk', 'mangkuk', 'piring'], emoji: '🥄' },
  { keys: ['buah', 'sayur', 'iris', 'potong buah', 'masak telur'], emoji: '🍎' },
  { keys: ['siram', 'tanaman', 'bunga', 'pupuk', 'halaman', 'kebun', 'tumbuh', 'rawat 1 tanaman', 'siram kloset'], emoji: '🪴' },
  { keys: ['daun', 'pungut', 'cabut', 'sapu', 'pel', 'sampah'], emoji: '🍂' },
  { keys: ['baju', 'kaus', 'celana', 'jaket', 'pakaian', 'seragam', 'kancing', 'resleting', 'pilih', 'pakai', 'lepas', 'kerah', 'gaya', 'mix-match', 'jaga'], emoji: '👕' },
  { keys: ['tas', 'buku', 'rak', 'perpustakaan', 'katalog'], emoji: '🎒' },
  { keys: ['mainan', 'balok', 'kuzzle', 'sortir mainan', 'collect'], emoji: '🧸' },
  { keys: ['kotak', 'tutup', 'kemasan', 'bungkus', 'paket', 'bottle'], emoji: '📦' },
  { keys: ['lap', 'lapping', 'bersihkan', 'rapikan', 'rapikan', 'beres', 'bereskan', 'susun', 'atur', 'siapkan', 'simpan', 'tutup semua', 'ganti'], emoji: '🧹' },
  { keys: ['jemur', 'gantung', 'lipat', 'serbet', 'handuk', 'sprei', 'kering'], emoji: '👕' },
  { keys: ['kursi', 'meja', 'kasur', 'kamar', 'jendela', 'pintu', 'kunci', 'lampu', 'listrik', 'colokan', 'gammon'], emoji: '🛏️' },
  { keys: ['handuk'], emoji: '🧻' },
  { keys: ['basuh', 'muka'], emoji: '💧' },
  { keys: ['doa', 'salam', 'sholat', 'salat', 'hafalan', 'surat', 'hijaiyah', 'juz', 'proyek', 'refleksi', 'evaluasi'], emoji: '🤲' },
  { keys: ['sapa', 'nama', 'panggil', 'salam', 'bicara', 'ucap', 'kata', 'cerita', 'tell'], emoji: '💬' },
  { keys: ['hitung', 'uang', 'koin', 'tabungan', 'hemat', 'belanja', 'kembalian'], emoji: '🔢' },
  { keys: ['huruf', 'abjad', 'suku kata', 'menyalin', 'tulis', 'cetak', 'kartuPos', 'surat', 'daftar'], emoji: '✍️' },
  { keys: ['baca', 'buku', 'bacaan', 'komik', 'resep', 'peta', 'denah', 'jadwal', 'label', 'papan', 'alamat', 'pengumuman', 'undangan', 'bab', 'ibukota', 'surat'], emoji: '📖' },
  { keys: ['gambar', 'kisah', 'dongeng', 'film', 'sejarah', 'ceritaSYUKUR', 'proyek'], emoji: '🖼️' },
  { keys: ['warna', 'eksperimen', 'sains', 'terapung', 'magnet', 'bayangan', 'bentuk', 'ruang', 'datar', 'pola', 'sebab-akibat'], emoji: '🔬' },
  { keys: ['tanya', 'diskusi', 'debat', 'apa-kenapa', 'mengapa', 'guna', 'asal', 'proses', 'cita-cita', 'profesi', 'pekerjaan', 'milik', 'kenapa'], emoji: '❓' },
  { keys: ['tebak', 'rahasia'], emoji: '❓' },
  { keys: ['suara', 'bunyi', 'dengar', 'tiru', 'ocehan', 'nyanyi', 'lagu', 'musik'], emoji: '🔊' },
  { keys: ['binatang', 'hewan', 'burung', 'sungai', 'alam', 'kucing', 'anjing', 'sapi', 'bebek', 'kuda', 'ikan'], emoji: '🐮' },
  { keys: ['lukis', 'gambar'], emoji: '🎨' },
  { keys: ['balok', 'menara', 'susun'], emoji: '🧱' },
  { keys: ['kertas', 'karton', 'koran', 'bungkus'], emoji: '📄' },
  { keys: ['bola', 'guling', 'dorong', 'balapan'], emoji: '⚽' },
  { keys: ['kain', 'selimut', 'sapu tangan'], emoji: '🧣' },
  { keys: ['air', 'siram', 'bascom', 'ember', 'splash'], emoji: '💦' },
  { keys: ['adik', 'kakak', 'bersama'], emoji: '👭' },
  { keys: ['peluk', 'salam', 'sayang'], emoji: '🤗' },
  { keys: ['aku', 'nama', 'biodata'], emoji: '🙋' },
  { keys: ['bangun', 'bangun pagi', 'alarm', 'tidur', 'sahur'], emoji: '⏰' },
  { keys: ['subuh', 'pagi', 'malam'], emoji: '🌙' },
  { keys: ['kapan', 'waktu', 'jam', 'menit', 'detik'], emoji: '⏰' },
  { keys: ['hari', 'tanggal', 'kalender', 'bulan', 'musim', 'cuaca', 'hijaiyah', 'malam', 'siang'], emoji: '📅' },
  { keys: ['arah', 'mata angin', 'penunjuk', 'bicara'], emoji: '🧭' },
  { keys: ['jalan', 'perjalanan', 'berangkat', 'berkumpul'], emoji: '🧳' },
  { keys: ['bola', 'permainan', 'bermain'], emoji: '🎲' },
  { keys: ['makan', 'coba', 'rasa', 'lidah'], emoji: '👅' },
  { keys: ['gigit', 'gigit-gigitan', 'kunyah'], emoji: '🦷' },
  { keys: ['buka mata', 'lihat', 'tatap', 'tutup mata', 'mata'], emoji: '👁️' },
  { keys: ['dengar', 'telinga'], emoji: '👂' },
  { keys: ['jalan', 'berjalan', 'langkah', 'kaki'], emoji: '🦶' },
  { keys: ['tangan', 'pegang', 'genggam', 'jari', 'remas'], emoji: '🤏' },
  { keys: ['angkat', 'tutup', 'buka-tutup'], emoji: '🙌' }
]

const FALLBACK_BELAJAR = '💬'
const FALLBACK_MANDIRI = '🙋'

const norm = (value: string): string => value.toLowerCase()

const cache = new Map<string, string>()

const findEmoji = (title: string, guide: string, fallback: string): string => {
  const match = (haystack: string): string | null => {
    for (const theme of THEMES) {
      for (const key of theme.keys) {
        if (haystack.includes(key)) return theme.emoji
      }
    }
    return null
  }
  return match(norm(title)) ?? match(norm(guide)) ?? fallback
}

export const bankEmoji = (id: string): string => {
  const cached = cache.get(id)
  if (cached) return cached
  const activity = BANK_ACTIVITIES.find((a) => a.id === id)
  if (!activity) return FALLBACK_MANDIRI
  const fallback = activity.category === 'belajar' ? FALLBACK_BELAJAR : FALLBACK_MANDIRI
  const emoji = findEmoji(activity.title, activity.guide, fallback)
  cache.set(id, emoji)
  return emoji
}
