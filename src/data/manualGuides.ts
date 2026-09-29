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
    templateId: 'belajar-doa-harian',
    ageGroup: '6-18',
    text: 'Perdengarkan doa pendek sebelum makan setiap hari. Ucapkan perlahan sambil mengusap tangannya. Berhasil bila ia tenang mendengarkan.'
  },
  {
    templateId: 'belajar-doa-harian',
    ageGroup: '18-36',
    text: 'Ajak menirukan satu doa pendek, contohnya doa sebelum makan. Ulangi kata per kata dengan ceria. Berhasil bila ia menirukan sebagian.'
  },
  {
    templateId: 'belajar-doa-harian',
    ageGroup: '36-60',
    text: 'Minta ia memimpin doa sebelum makan bergantian. Jelaskan artinya dengan sederhana. Berhasil bila ia mengucap sendiri.'
  },
  {
    templateId: 'belajar-kisah-nabi',
    ageGroup: '6-18',
    text: 'Ceritakan kisah nabi satu kalimat sambil menunjukkan gambar. Pakai suara lembut dan ekspresi hangat. Berhasil bila ia menyimak sampai selesai.'
  },
  {
    templateId: 'belajar-kisah-nabi',
    ageGroup: '18-36',
    text: 'Bacakan kisah nabi bergambar yang pendek. Tunjuk tokohnya dan sebut namanya. Berhasil bila ia menunjuk tokoh yang disebut.'
  },
  {
    templateId: 'belajar-kisah-nabi',
    ageGroup: '36-60',
    text: 'Ceritakan satu kisah nabi lalu tanya pesan baiknya. Kaitkan dengan hari ini, contohnya berbagi. Berhasil bila ia menyebut pesannya.'
  },
  {
    templateId: 'belajar-adab',
    ageGroup: '6-18',
    text: 'Biasakan mengucap salam dan Bismillah di depannya setiap hari. Ia belajar dari meniru. Berhasil bila rutinitasnya konsisten.'
  },
  {
    templateId: 'belajar-adab',
    ageGroup: '18-36',
    text: 'Latih mengucap salam dan terima kasih bergantian. Beri contoh langsung setiap kejadian. Berhasil bila ia mengucap tanpa diingatkan sekali.'
  },
  {
    templateId: 'belajar-adab',
    ageGroup: '36-60',
    text: 'Latih adab makan, bertamu, dan meminta izin lewat peran. Puji spesifik perilakunya. Berhasil bila ia mempraktikkan dua adab berbeda.'
  },
  {
    templateId: 'belajar-worksheet',
    ageGroup: '36-60',
    text: 'Beri menebalkan garis, menghitung 1–10, atau mencocokkan pola. Akhiri sebelum ia bosan. Berhasil bila ia fokus sampai selesai.'
  },
  {
    templateId: 'mandiri-merapikan-mainan',
    ageGroup: '6-18',
    text: 'Ajak si kecil memasukkan mainan ke keranjang terbuka sambil bersorak gembira. Beri contoh satu per satu dengan sabar. Berhasil bila ia ikut menjatuhkan mainan ke wadah.'
  },
  {
    templateId: 'mandiri-merapikan-mainan',
    ageGroup: '18-36',
    text: 'Ajak merapikan mainan dengan permainan seru mengantar mainan pulang ke rumahnya. Batasi 2–3 benda terlebih dahulu agar ia tidak kewalahan. Berhasil bila ia mau memasukkan mainan ke tempatnya.'
  },
  {
    templateId: 'mandiri-merapikan-mainan',
    ageGroup: '36-60',
    text: 'Beri instruksi spesifik untuk mengembalikan mainan ke wadah atau rak masing-masing. Puji usahanya menjaga kerapian kamar. Berhasil bila ia mengelompokkan mainan ke tempatnya sendiri.'
  },
  {
    templateId: 'mandiri-membereskan-tempat-tidur',
    ageGroup: '6-18',
    text: 'Ajak si kecil menepuk bantal atau memegang ujung selimut setelah bangun tidur. Lakukan bersama dengan suasana pagi yang ceria. Berhasil bila ia senang meniru gerakan merapikan kasur.'
  },
  {
    templateId: 'mandiri-membereskan-tempat-tidur',
    ageGroup: '18-36',
    text: 'Minta si kecil menaruh bantalnya sendiri di kepala kasur dan menarik selimut ke atas. Dampingi sambil meratakan sprei bersama. Berhasil bila ia menempatkan bantal pada posisinya.'
  },
  {
    templateId: 'mandiri-membereskan-tempat-tidur',
    ageGroup: '36-60',
    text: 'Tantang ia melipat selimut kecilnya menjadi dua bagian dan merapikan bantal guling. Hargai setiap kerapian yang dibuatnya. Berhasil bila kasur tertata lebih rapi atas usahanya sendiri.'
  },
  {
    templateId: 'mandiri-makan-sendiri',
    ageGroup: '6-18',
    text: 'Beri kesempatan memegang potongan makanan lunak atau sendok tumpul sendiri walau masih belepotan. Dampingi dengan tenang tanpa terburu-buru. Berhasil bila ia memasukkan makanan ke mulut secara mandiri.'
  },
  {
    templateId: 'mandiri-makan-sendiri',
    ageGroup: '18-36',
    text: 'Sediakan mangkuk yang tidak mudah geser dan biarkan ia menyendok makanannya sendiri. Jangan langsung mengambil alih sendoknya. Berhasil bila ia menghabiskan sebagian porsi makannya sendiri.'
  },
  {
    templateId: 'mandiri-makan-sendiri',
    ageGroup: '36-60',
    text: 'Latih ia makan rapi menggunakan sendok di tangan kanan serta minum tanpa tumpah. Ingatkan untuk mengelap mulut jika kotor. Berhasil bila ia menyelesaikan makannya sampai selesai di tempat duduk.'
  },
  {
    templateId: 'mandiri-memakai-baju',
    ageGroup: '6-18',
    text: 'Minta si kecil mengulurkan tangan ke lengan baju atau menjulurkan kaki ke celana. Sebutkan bagian tubuh yang sedang dimasukkan. Berhasil bila ia antusias merespons instruksi memasukkan tangan atau kaki.'
  },
  {
    templateId: 'mandiri-memakai-baju',
    ageGroup: '18-36',
    text: 'Beri celana berpinggang karet atau kaus kaki longgar agar ia menariknya sendiri ke atas. Bantu hanya pada bagian yang sulit. Berhasil bila ia berhasil menarik celana atau melepas kaus kakinya.'
  },
  {
    templateId: 'mandiri-memakai-baju',
    ageGroup: '36-60',
    text: 'Biarkan ia memilih bajunya sendiri lalu memasukkan kepala serta kedua tangan tanpa terbalik. Latih memasang kancing besar perlahan. Berhasil bila ia berhasil memakai kaus atau celana sendiri.'
  },
  {
    templateId: 'mandiri-mencuci-tangan',
    ageGroup: '6-18',
    text: 'Bawa si kecil ke wastafel atau baskom, basahi tangannya dan ajak mengusap busa sabun. Keringkan dengan handuk lembut sambil tersenyum. Berhasil bila ia menikmati aliran air dan mengusap tangannya.'
  },
  {
    templateId: 'mandiri-mencuci-tangan',
    ageGroup: '18-36',
    text: 'Bimbing ia menggosok telapak dan punggung tangan dengan sabun sebelum dibilas hingga bersih. Jadikan rutinitas sebelum makan. Berhasil bila ia menggosok kedua tangan dengan sabun sendiri.'
  },
  {
    templateId: 'mandiri-mencuci-tangan',
    ageGroup: '36-60',
    text: 'Latih urutan lengkap: basahi tangan, pakai sabun, gosok sela jari, bilas bersih, lalu lap hingga kering. Berhasil bila ia berinisiatif mencuci tangan sebelum makan atau sesudah dari toilet.'
  },
  {
    templateId: 'mandiri-membantu-pekerjaan-rumah',
    ageGroup: '6-18',
    text: 'Beri waslap kering untuk ia genggam dan tepuk-tepukkan ke meja saat Bunda sedang membersihkan meja. Sambut rasa ingin tahunya dengan hangat. Berhasil bila ia senang meniru kegiatan membersihkan rumah.'
  },
  {
    templateId: 'mandiri-membantu-pekerjaan-rumah',
    ageGroup: '18-36',
    text: 'Minta bantuan sederhana seperti menaruh pakaian kotor ke keranjang cucian atau membuang tisu ke tempat sampah. Ucapkan terima kasih dengan tulus. Berhasil bila ia menyelesaikan satu bantuan kecil.'
  },
  {
    templateId: 'mandiri-membantu-pekerjaan-rumah',
    ageGroup: '36-60',
    text: 'Ajak menyiram tanaman dengan gayung kecil atau memisahkan sendok plastik di rak piring. Tumbuhkan rasa bangga telah membantu keluarga. Berhasil bila ia menyelesaikan tugas rumah tangga yang disepakati.'
  },
  {
    templateId: 'mandiri-menaruh-barang',
    ageGroup: '6-18',
    text: 'Tunjukkan letak keranjang mainan atau rak sepatunya, lalu bimbing tangannya meletakkan benda di sana. Ucapkan nama tempatnya dengan jelas. Berhasil bila ia menatap atau mengarahkan benda ke tempatnya.'
  },
  {
    templateId: 'mandiri-menaruh-barang',
    ageGroup: '18-36',
    text: 'Setiap selesai beraktivitas, ajak si kecil menaruh sepatu di dekat rak atau botol minum di meja. Beri apresiasi atas usahanya. Berhasil bila ia meletakkan barang miliknya di tempat yang ditentukan.'
  },
  {
    templateId: 'mandiri-menaruh-barang',
    ageGroup: '36-60',
    text: 'Sediakan gantungan tas setinggi tubuhnya dan biasakan menaruh sepatu berjajar rapi setelah bepergian. Latih tanggung jawab terhadap barang pribadi. Berhasil bila barang pribadi kembali ke tempatnya tanpa diingatkan berulang kali.'
  }
]

export const groupForBucket = (bucket: Bucket): GuideGroup => {
  if (bucket === '6-9' || bucket === '9-12' || bucket === '12-18') return '6-18'
  if (bucket === '18-24' || bucket === '24-36') return '18-36'
  return '36-60'
}

export const guideFor = (templateId: string, bucket: Bucket): ManualGuide | null =>
  MANUAL_GUIDES.find((g) => g.templateId === templateId && g.ageGroup === groupForBucket(bucket)) ?? null
