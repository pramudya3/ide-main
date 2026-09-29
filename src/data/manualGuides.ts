import type { Bucket } from '../lib/types'

export type GuideGroup = '6-18' | '18-36' | '36-60'

export interface ManualGuide {
  templateId: string
  ageGroup: GuideGroup
  text: string
}

export const MANUAL_GUIDES: ManualGuide[] = [
  {
    templateId: 'belajar-membaca-buku',
    ageGroup: '6-18',
    text: 'Pangku si kecil dan tunjuk gambar besar sambil menyebut namanya, contohnya “Ini kucing”. Biarkan ia menepuk atau menunjuk balik. Berhasil bila ia menatap dan menunjuk gambar.'
  },
  {
    templateId: 'belajar-membaca-buku',
    ageGroup: '18-36',
    text: 'Bacakan satu buku gambar dan tanya “Mana kucingnya?” Minta ia menunjuk jawabannya. Berhasil bila ia menunjuk dengan benar.'
  },
  {
    templateId: 'belajar-membaca-buku',
    ageGroup: '36-60',
    text: 'Bacakan cerita pendek lalu tanya “Apa yang terjadi di gambar?” Minta ia bercerita ulang satu kalimat. Berhasil bila ia menjawab dengan katanya sendiri.'
  },
  {
    templateId: 'belajar-berbicara',
    ageGroup: '6-18',
    text: 'Ajak bicara saat ganti popok atau makan, sebut nama benda: “Ini sendok”. Tirukan ocehannya dengan gembira. Berhasil bila ia membalas dengan suara.'
  },
  {
    templateId: 'belajar-berbicara',
    ageGroup: '18-36',
    text: 'Pancing dua kata: ucap “mau…” lalu jeda agar ia melengkapi dengan kata seperti “air”. Ulangi permainannya. Berhasil bila ia menggabung dua kata.'
  },
  {
    templateId: 'belajar-berbicara',
    ageGroup: '36-60',
    text: 'Minta ia bercerita tentang harinya dalam 2–3 kalimat. Tanya “mengapa” satu kali saja. Berhasil bila ceritanya berurutan.'
  },
  {
    templateId: 'belajar-mengenal-huruf',
    ageGroup: '6-18',
    text: 'Belum perlu huruf; fokus ke suara dan gambar saja. Sebut nama benda dengan jelas setiap hari. Berhasil bila ia menoleh saat namanya disebut.'
  },
  {
    templateId: 'belajar-mengenal-huruf',
    ageGroup: '18-36',
    text: 'Kenalkan huruf lewat benda favorit, contohnya “B untuk bola”. Satu huruf sehari cukup. Berhasil bila ia menunjuk huruf yang disebut.'
  },
  {
    templateId: 'belajar-mengenal-huruf',
    ageGroup: '36-60',
    text: 'Ajak mencocokkan huruf dengan namanya sendiri. Tulis besar-besar lalu minta ia menjiplak. Berhasil bila ia mengenali huruf awal namanya.'
  },
  {
    templateId: 'belajar-kosakata',
    ageGroup: '6-18',
    text: 'Sebut nama 3 benda sekitar berulang-ulang: “Ini bola”. Tunjuk bendanya setiap menyebut. Berhasil bila ia menatap benda yang disebut.'
  },
  {
    templateId: 'belajar-kosakata',
    ageGroup: '18-36',
    text: 'Tambah 2 kata baru sehari dari benda dan hewan sekitar. Minta ia mengulang. Berhasil bila ia memakai kata baru hari itu.'
  },
  {
    templateId: 'belajar-kosakata',
    ageGroup: '36-60',
    text: 'Kenalkan kata perasaan dan ukuran: senang, besar-kecil. Pakai dalam kalimat sehari-hari. Berhasil bila ia memakai kata baru dengan tepat.'
  },
  {
    templateId: 'belajar-worksheet',
    ageGroup: '6-18',
    text: 'Belum perlu lembar kerja; ganti dengan benda nyata. Beri dua tekstur berbeda untuk diraba. Berhasil bila ia memegang keduanya bergantian.'
  },
  {
    templateId: 'belajar-worksheet',
    ageGroup: '18-36',
    text: 'Cukup sortir warna atau menempel stiker besar. Dampingi tanpa mengoreksi. Berhasil bila ia menyelesaikan satu tugas.'
  },
  {
    templateId: 'belajar-worksheet',
    ageGroup: '36-60',
    text: 'Beri menebalkan garis, menghitung 1–10, atau mencocokkan pola. Akhiri sebelum ia bosan. Berhasil bila ia fokus sampai selesai.'
  }
]

export const groupForBucket = (bucket: Bucket): GuideGroup => {
  if (bucket === '6-9' || bucket === '9-12' || bucket === '12-18') return '6-18'
  if (bucket === '18-24' || bucket === '24-36') return '18-36'
  return '36-60'
}

export const guideFor = (templateId: string, bucket: Bucket): ManualGuide | null =>
  MANUAL_GUIDES.find((g) => g.templateId === templateId && g.ageGroup === groupForBucket(bucket)) ?? null
