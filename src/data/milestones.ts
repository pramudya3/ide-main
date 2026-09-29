import type { Bucket } from '../lib/types'

export interface Milestone {
  id: string
  bucket: Bucket
  text: string
}

export const MILESTONES: Milestone[] = [
  { id: 'm69-berguling', bucket: '6-9', text: 'Berguling dari telentang ke tengkurap dan sebaliknya' },
  { id: 'm69-duduk', bucket: '6-9', text: 'Duduk tanpa topangan walau sebentar' },
  { id: 'm69-meraih', bucket: '6-9', text: 'Meraih dan memegang benda yang ditawarkan' },
  { id: 'm69-menoleh', bucket: '6-9', text: 'Menoleh saat namanya dipanggil' },
  { id: 'm69-mengoceh', bucket: '6-9', text: 'Mengoceh seperti “bababa” atau “mamama”' },
  { id: 'm69-pindah-tangan', bucket: '6-9', text: 'Memindahkan benda dari satu tangan ke tangan lain' },
  { id: 'm912-merangkak', bucket: '9-12', text: 'Merangkak atau merayap untuk mencapai mainan' },
  { id: 'm912-berdiri', bucket: '9-12', text: 'Berdiri berpegangan pada perabot' },
  { id: 'm912-jepit', bucket: '9-12', text: 'Mengambil benda kecil dengan ibu jari dan telunjuk' },
  { id: 'm912-menunjuk', bucket: '9-12', text: 'Menunjuk benda yang diinginkan' },
  { id: 'm912-kata', bucket: '9-12', text: 'Mengucap satu dua kata bermakna' },
  { id: 'm912-meniru', bucket: '9-12', text: 'Meniru gerakan sederhana seperti melambai' },
  { id: 'm1218-berjalan', bucket: '12-18', text: 'Berjalan sendiri beberapa langkah' },
  { id: 'm1218-kosakata', bucket: '12-18', text: 'Mengucap beberapa kata selain mama papa' },
  { id: 'm1218-tubuh', bucket: '12-18', text: 'Menunjuk anggota tubuh atau benda yang disebut' },
  { id: 'm1218-coret', bucket: '12-18', text: 'Mencoret-coret dengan krayon' },
  { id: 'm1218-cangkir', bucket: '12-18', text: 'Minum dari cangkir dengan bantuan' },
  { id: 'm1218-minta', bucket: '12-18', text: 'Meminta dengan menunjuk atau menarik tangan' },
  { id: 'm1824-dua-kata', bucket: '18-24', text: 'Menggabung dua kata, mis. “mau air”' },
  { id: 'm1824-instruksi', bucket: '18-24', text: 'Mengikuti perintah satu langkah' },
  { id: 'm1824-bola', bucket: '18-24', text: 'Menendang bola ke depan' },
  { id: 'm1824-balok', bucket: '18-24', text: 'Menyusun dua sampai empat balok' },
  { id: 'm1824-sendok', bucket: '18-24', text: 'Makan dengan sendok walau berantakan' },
  { id: 'm1824-gambar', bucket: '18-24', text: 'Menunjuk gambar di buku saat disebutkan' },
  { id: 'm2436-kalimat', bucket: '24-36', text: 'Berbicara dengan kalimat dua tiga kata' },
  { id: 'm2436-lompat', bucket: '24-36', text: 'Melompat dengan dua kaki' },
  { id: 'm2436-garis', bucket: '24-36', text: 'Menggambar garis atau lingkaran' },
  { id: 'm2436-berdampingan', bucket: '24-36', text: 'Bermain di samping anak lain' },
  { id: 'm2436-baju', bucket: '24-36', text: 'Melepas pakaian sederhana sendiri' },
  { id: 'm2436-nama', bucket: '24-36', text: 'Menyebut namanya sendiri saat ditanya' },
  { id: 'm3648-cerita', bucket: '36-48', text: 'Bercerita dua tiga kalimat tentang harinya' },
  { id: 'm3648-giliran', bucket: '36-48', text: 'Berbagi dan bergiliran dengan bantuan' },
  { id: 'm3648-hitung', bucket: '36-48', text: 'Menghitung sampai sepuluh' },
  { id: 'm3648-lipat', bucket: '36-48', text: 'Melipat pakaian kecil' },
  { id: 'm3648-wajah', bucket: '36-48', text: 'Menggambar wajah atau lingkaran' },
  { id: 'm3648-tanya', bucket: '36-48', text: 'Bertanya dengan kata apa dan mengapa' },
  { id: 'm4860-urutan', bucket: '48-60', text: 'Bercerita berurutan dari awal sampai akhir' },
  { id: 'm4860-satu-kaki', bucket: '48-60', text: 'Melompat atau berdiri satu kaki sebentar' },
  { id: 'm4860-aturan', bucket: '48-60', text: 'Bermain mengikuti aturan bergiliran' },
  { id: 'm4860-pakaian', bucket: '48-60', text: 'Berpakaian sendiri termasuk kancing besar' },
  { id: 'm4860-orang', bucket: '48-60', text: 'Menggambar orang dengan beberapa bagian' },
  { id: 'm4860-nama-tulis', bucket: '48-60', text: 'Menulis sebagian huruf namanya' }
]

export const milestonesForBucket = (bucket: Bucket): Milestone[] =>
  MILESTONES.filter((m) => m.bucket === bucket)
