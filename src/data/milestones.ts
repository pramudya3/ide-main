import type { Bucket } from '../lib/types'

export interface Milestone {
  id: string
  bucket: Bucket
  skill: string
  text: string
}

export const MILESTONES: Milestone[] = [
  { id: 'm69-berguling', bucket: '6-9', skill: 'motorik-kasar', text: 'Berguling dari telentang ke tengkurap dan sebaliknya' },
  { id: 'm69-duduk', bucket: '6-9', skill: 'motorik-kasar', text: 'Duduk tanpa topangan walau sebentar' },
  { id: 'm69-meraih', bucket: '6-9', skill: 'motorik-halus', text: 'Meraih dan memegang benda yang ditawarkan' },
  { id: 'm69-menoleh', bucket: '6-9', skill: 'bahasa', text: 'Menoleh saat namanya dipanggil' },
  { id: 'm69-mengoceh', bucket: '6-9', skill: 'bahasa', text: 'Mengoceh seperti “bababa” atau “mamama”' },
  { id: 'm69-pindah-tangan', bucket: '6-9', skill: 'motorik-halus', text: 'Memindahkan benda dari satu tangan ke tangan lain' },
  { id: 'm69-kenali', bucket: '6-9', skill: 'kognitif', text: 'Kenali benda dan orang yang biasa ditemui' },
  { id: 'm69-tawa', bucket: '6-9', skill: 'sosial-emosional', text: 'Tertawa atau bersorak saat disentuh oleh orang tua' },
  { id: 'm69-cilukba', bucket: '6-9', skill: 'kognitif', text: 'Mencari benda yang jatuh atau tertutup sebagian kain' },
  { id: 'm69-ekspresi', bucket: '6-9', skill: 'sosial-emosional', text: 'Merespons ekspresi wajah orang tua dengan senyum atau tatapan lekat' },

  { id: 'm912-merangkak', bucket: '9-12', skill: 'motorik-kasar', text: 'Merangkak atau merayap untuk mencapai mainan' },
  { id: 'm912-berdiri', bucket: '9-12', skill: 'motorik-kasar', text: 'Berdiri berpegangan pada perabot' },
  { id: 'm912-jepit', bucket: '9-12', skill: 'motorik-halus', text: 'Mengambil benda kecil dengan ibu jari dan telunjuk' },
  { id: 'm912-menunjuk', bucket: '9-12', skill: 'bahasa', text: 'Menunjuk benda yang diinginkan' },
  { id: 'm912-kata', bucket: '9-12', skill: 'bahasa', text: 'Mengucap satu dua kata bermakna' },
  { id: 'm912-meniru', bucket: '9-12', skill: 'sosial-emosional', text: 'Meniru gerakan sederhana seperti melambai' },
  { id: 'm912-cari', bucket: '9-12', skill: 'kognitif', text: 'Mencari benda yang disembunyikan sebagian' },
  { id: 'm912-minum', bucket: '9-12', skill: 'kemandirian', text: 'Minum dari gelas atau botol dengan bantuan' },
  { id: 'm912-lepas-benda', bucket: '9-12', skill: 'motorik-halus', text: 'Melepaskan benda dari genggaman dengan sengaja ke dalam wadah' },
  { id: 'm912-dadah', bucket: '9-12', skill: 'sosial-emosional', text: 'Melambaikan tangan saat diajak berpamitan' },

  { id: 'm1218-berjalan', bucket: '12-18', skill: 'motorik-kasar', text: 'Berjalan sendiri beberapa langkah' },
  { id: 'm1218-kosakata', bucket: '12-18', skill: 'bahasa', text: 'Mengucap beberapa kata selain mama papa' },
  { id: 'm1218-tubuh', bucket: '12-18', skill: 'bahasa', text: 'Menunjuk anggota tubuh atau benda yang disebut' },
  { id: 'm1218-coret', bucket: '12-18', skill: 'motorik-halus', text: 'Mencoret-coret dengan krayon' },
  { id: 'm1218-cangkir', bucket: '12-18', skill: 'kemandirian', text: 'Minum dari cangkir dengan bantuan' },
  { id: 'm1218-minta', bucket: '12-18', skill: 'sosial-emosional', text: 'Meminta dengan menunjuk atau menarik tangan' },
  { id: 'm1218-wadah', bucket: '12-18', skill: 'kognitif', text: 'Mencoba memasukkan benda ke dalam wadah' },
  { id: 'm1218-susun-dua', bucket: '12-18', skill: 'motorik-halus', text: 'Menumpuk dua balok atau cangkir bertingkat' },
  { id: 'm1218-tarik-dorong', bucket: '12-18', skill: 'motorik-kasar', text: 'Menarik atau mendorong mainan sambil melangkah maju' },

  { id: 'm1824-dua-kata', bucket: '18-24', skill: 'bahasa', text: 'Menggabung dua kata, mis. “mau air”' },
  { id: 'm1824-instruksi', bucket: '18-24', skill: 'kognitif', text: 'Mengikuti perintah satu langkah' },
  { id: 'm1824-bola', bucket: '18-24', skill: 'motorik-kasar', text: 'Menendang bola ke depan' },
  { id: 'm1824-balok', bucket: '18-24', skill: 'motorik-halus', text: 'Menyusun dua sampai empat balok' },
  { id: 'm1824-sendok', bucket: '18-24', skill: 'kemandirian', text: 'Makan dengan sendok walau berantakan' },
  { id: 'm1824-gambar', bucket: '18-24', skill: 'bahasa', text: 'Menunjuk gambar di buku saat disebutkan' },
  { id: 'm1824-pelukan', bucket: '18-24', skill: 'sosial-emosional', text: 'Memeluk orang tua atau menunjukkan kasih sayang dengan caranya sendiri' },
  { id: 'm1824-tangga', bucket: '18-24', skill: 'motorik-kasar', text: 'Menaiki beberapa anak tangga dengan bertopang pada tangan orang tua' },
  { id: 'm1824-lepas-sepatu', bucket: '18-24', skill: 'kemandirian', text: 'Membantu melepaskan sepatu atau kaus kaki sendiri' },

  { id: 'm2436-kalimat', bucket: '24-36', skill: 'bahasa', text: 'Berbicara dengan kalimat dua tiga kata' },
  { id: 'm2436-lompat', bucket: '24-36', skill: 'motorik-kasar', text: 'Melompat dengan dua kaki' },
  { id: 'm2436-garis', bucket: '24-36', skill: 'motorik-halus', text: 'Menggambar garis atau lingkaran' },
  { id: 'm2436-berdampingan', bucket: '24-36', skill: 'sosial-emosional', text: 'Bermain di samping anak lain' },
  { id: 'm2436-baju', bucket: '24-36', skill: 'kemandirian', text: 'Melepas pakaian sederhana sendiri' },
  { id: 'm2436-nama', bucket: '24-36', skill: 'bahasa', text: 'Menyebut namanya sendiri saat ditanya' },
  { id: 'm2436-kelompok', bucket: '24-36', skill: 'kognitif', text: 'Mengelompokkan benda berdasarkan ukuran atau warnanya' },
  { id: 'm2436-cuci-tangan', bucket: '24-36', skill: 'kemandirian', text: 'Membasuh dan mengeringkan tangan dengan sedikit bantuan' },
  { id: 'm2436-buka-pintu', bucket: '24-36', skill: 'motorik-halus', text: 'Memutar gagang pintu atau membuka tutup toples berulir' },

  { id: 'm3648-cerita', bucket: '36-48', skill: 'bahasa', text: 'Bercerita dua tiga kalimat tentang harinya' },
  { id: 'm3648-lempar', bucket: '36-48', skill: 'motorik-kasar', text: 'Melempar bola dengan tangan dari atas bahu' },
  { id: 'm3648-giliran', bucket: '36-48', skill: 'sosial-emosional', text: 'Berbagi dan bergiliran dengan bantuan' },
  { id: 'm3648-hitung', bucket: '36-48', skill: 'kognitif', text: 'Menghitung sampai sepuluh' },
  { id: 'm3648-lipat', bucket: '36-48', skill: 'kemandirian', text: 'Melipat pakaian kecil' },
  { id: 'm3648-wajah', bucket: '36-48', skill: 'motorik-halus', text: 'Menggambar wajah atau lingkaran' },
  { id: 'm3648-tanya', bucket: '36-48', skill: 'kognitif', text: 'Bertanya dengan kata apa dan mengapa' },
  { id: 'm3648-gunting-tumpul', bucket: '36-48', skill: 'motorik-halus', text: 'Menggunting kertas lurus menggunakan gunting tumpul anak' },
  { id: 'm3648-pakai-sepatu', bucket: '36-48', skill: 'kemandirian', text: 'Memakai sepatu berperekat tanpa dibantu' },

  { id: 'm4860-urutan', bucket: '48-60', skill: 'bahasa', text: 'Mencerita berurutan dari awal sampai akhir' },
  { id: 'm4860-satu-kaki', bucket: '48-60', skill: 'motorik-kasar', text: 'Melompat atau berdiri satu kaki sebentar' },
  { id: 'm4860-aturan', bucket: '48-60', skill: 'sosial-emosional', text: 'Bermain mengikuti aturan bergiliran' },
  { id: 'm4860-pakaian', bucket: '48-60', skill: 'kemandirian', text: 'Berpakaian sendiri termasuk kancing besar' },
  { id: 'm4860-orang', bucket: '48-60', skill: 'motorik-halus', text: 'Menggambar orang dengan beberapa bagian' },
  { id: 'm4860-nama-tulis', bucket: '48-60', skill: 'kognitif', text: 'Menulis sebagian huruf namanya' },
  { id: 'm4860-tangkap-bola', bucket: '48-60', skill: 'motorik-kasar', text: 'Menangkap bola besar yang dilempar dari jarak dua langkah' },
  { id: 'm4860-toilet-mandiri', bucket: '48-60', skill: 'kemandirian', text: 'Pergi ke kamar kecil dan mencuci tangan secara mandiri' }
]

export const milestonesForBucket = (bucket: Bucket): Milestone[] =>
  MILESTONES.filter((m) => m.bucket === bucket)
