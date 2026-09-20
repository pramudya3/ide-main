export const ageBucketFor = (months) => {
  if (months >= 6 && months < 9) return '6-9'
  if (months >= 9 && months < 12) return '9-12'
  if (months >= 12 && months < 18) return '12-18'
  if (months >= 18 && months <= 24) return '18-24'
  return null
}

export const computeAgeMonths = (birthDateISO, now = new Date()) => {
  const birth = new Date(birthDateISO)
  let months = (now.getFullYear() - birth.getFullYear()) * 12
  months += now.getMonth() - birth.getMonth()
  return months
}

export const ACTIVITIES = [
  {
    id: 'masuk-keluar',
    title: 'Masuk & Keluar',
    ageBuckets: ['9-12', '12-18'],
    durationMin: 10,
    energy: 'chill',
    location: 'indoor',
    materials: ['mangkuk', 'benda kecil aman'],
    prep: 'none',
    steps: [
      'Siapkan satu mangkuk besar kosong.',
      'Letakkan 3 benda aman di samping mangkuk.',
      'Masukkan benda satu per satu sambil bilang "Masuk!"',
      'Keluarkan sambil bilang "Keluar!"',
      'Biarkan si kecil mencoba sendiri.'
    ],
    parentScript: ['"Ini bola."', '"Bola masuk!"', '"Satu lagi! Masuk!"', '"Ayo kamu coba."'],
    skills: ['motorik-halus', 'bahasa', 'sebab-akibat'],
    ifNotInterested: ['Coba dengan benda yang lebih menarik', 'Ikuti dulu mainnya sendiri dengan ekspresi ceria', 'Jangan dipaksa, coba lagi nanti'],
    variation: 'Ganti mangkuk dengan ember atau kardus agar suara beda.'
  },
  {
    id: 'dorong-kardus',
    title: 'Dorong Kardus',
    ageBuckets: ['9-12', '12-18'],
    durationMin: 10,
    energy: 'active',
    location: 'indoor',
    materials: ['kardus besar'],
    prep: 'minimal',
    steps: [
      'Siapkan satu kardus kosong yang tidak terlalu besar.',
      'Masukkan beberapa benda ringan sebagai pengisi.',
      'Dorong kardus pelan-pelan sambil bilang "Dorong!"',
      'Biarkan si kecil mencoba mendorong sendiri.'
    ],
    parentScript: ['"Kamu dorong!"', '"Kardusnya jalan!"', '"Ayo, dorong lagi."'],
    skills: ['motorik-kasar', 'bahasa'],
    ifNotInterested: ['Isi kardus dengan benda bertekstur menarik', 'Dorong kardus ke depan dan belakang dengan riang', 'Coba di permukaan lain, seperti tikar'],
    variation: 'Beri isi yang berderik agar terdengar suara saat digoyang.'
  },
  {
    id: 'cari-pasangan-kaos-kaki',
    title: 'Cari Pasangan Kaus Kaki',
    ageBuckets: ['18-24'],
    durationMin: 10,
    energy: 'chill',
    location: 'indoor',
    materials: ['kaus kaki'],
    prep: 'none',
    steps: [
      'Siapkan 3 pasang kaus kaki berwarna berbeda.',
      'Letakkan semuanya bercampur di lantai.',
      'Ambil satu kaus kaki, tunjukkan ke si kecil.',
      'Ajak mencari pasangannya yang sama, bilang "Mana yang sama?"'
    ],
    parentScript: ['"Ini kaus kaki merah."', '"Mana yang sama?"', '"Ketemu! Sama!"'],
    skills: ['sebab-akibat', 'motorik-halus', 'bahasa'],
    ifNotInterested: ['Tunjukkan satu per satu dengan ekspresi lucu', 'Mulai dengan hanya 2 pasang dulu', 'Pakai warna sangat kontras agar mudah ditemukan'],
    variation: 'Ganti dengan 2 pasang sendok besar.'
  },
  {
    id: 'cilukba-saputangan',
    title: 'Cilukba Saputangan',
    ageBuckets: ['6-9', '9-12'],
    durationMin: 5,
    energy: 'calm',
    location: 'indoor',
    materials: ['saputangan', 'kain tipis'],
    prep: 'none',
    steps: [
      'Duduk berhadapan dengan si kecil.',
      'Tutup wajahmu dengan saputangan.',
      'Buka sambil bilang "Cilukba!"',
      'Tutup lagi, biarkan menunggu, lalu buka kembali.'
    ],
    parentScript: ['"Ciluk... baa!"', '"Berapa lama wajah Ibu hilang?"', '"Ada Ibu! Hehe!"'],
    skills: ['sosial-emosional', 'sebab-akibat', 'bahasa'],
    ifNotInterested: ['Cilukba pakai kain yang lebih besar', 'Selipkan mainan kesukaannya di balik kain', 'Tunggu lebih lama sebelum membuka'],
    variation: 'Tutup mainan, bukan wajahmu, lalu tunjukkan lagi.'
  },
  {
    id: 'menyusun-gelas',
    title: 'Menara Gelas Plastik',
    ageBuckets: ['9-12', '12-18'],
    durationMin: 10,
    energy: 'chill',
    location: 'indoor',
    materials: ['gelas plastik'],
    prep: 'none',
    steps: [
      'Siapkan 4-5 gelas plastik bekas yang bersih.',
      'Tumpuk gelas menjadi menara di lantai.',
      'Runtuhkan dengan lembut, bilang "Jatuh!"',
      'Biarkan si kecil menumpuk ulang atau meruntuhkan sendiri.'
    ],
    parentScript: ['"Susun ya, satu di atas."', '"Tinggi sekali!"', '"Jatuh! Ayo bikin lagi."'],
    skills: ['motorik-halus', 'sebab-akibat', 'motorik-kasar'],
    ifNotInterested: ['Gunakan gelas warna-warni yang mencolok', 'Runtuhkan menara dengan ekspresi terkejut', 'Mulai dari 2 gelas saja dulu'],
    variation: 'Letakkan bola kecil di atas menara sebagai mahkota.'
  },
  {
    id: 'bola-masuk-keranjang',
    title: 'Bola Masuk Keranjang',
    ageBuckets: ['12-18', '18-24'],
    durationMin: 10,
    energy: 'active',
    location: 'indoor',
    materials: ['bola', 'keranjang'],
    prep: 'none',
    steps: [
      'Letakkan keranjang di lantai di depan kalian.',
      'Tunjukkan cara memasukkan bola ke keranjang.',
      'Bilang "Masuk!" setiap bola masuk.',
      'Biarkan si kecil mencoba melempar atau memasukkan.'
    ],
    parentScript: ['"Lempar bolanya!"', '"Masuk! Hore!"', '"Hampir! Coba lagi."'],
    skills: ['motorik-kasar', 'sebab-akibat', 'bahasa'],
    ifNotInterested: ['Dekatkan keranjang sampai hampir menempel', 'Gunakan bola besar yang mudah digenggam', 'Ganti keranjang dengan ember yang lebih besar'],
    variation: 'Jarak keranjang dibuat semakin jauh untuk yang tertarik tantangan.'
  },
  {
    id: 'main-tepuk',
    title: 'Tepuk Tangan',
    ageBuckets: ['6-9', '9-12'],
    durationMin: 5,
    energy: 'calm',
    location: 'indoor',
    materials: [],
    prep: 'none',
    steps: [
      'Duduk berhadapan dengan si kecil.',
      'Tepuk tanganmu pelan sambil mengucap kata satu-satu.',
      'Ajak si kecil menepuk telapakmu.',
      'Ulangi dengan ritme yang berbeda.'
    ],
    parentScript: ['"Plak, plak, plak."', '"Tepuk lagi!"', '"Sekarang pelan... ayo, ikut!"'],
    skills: ['sosial-emosional', 'bahasa', 'motorik-halus'],
    ifNotInterested: ['Cari lagu favoritnya sambil menepuk', 'Tepuk di perut atau paha untuk variasi bunyi', 'Sesuaikan ritme dengan yang ia suka'],
    variation: 'Ganti gerakan: ulurkan dua telapak untuk disentuh.'
  },
  {
    id: 'lihat-cermin',
    title: 'Kenalan di Cermin',
    ageBuckets: ['6-9', '9-12'],
    durationMin: 5,
    energy: 'calm',
    location: 'indoor',
    materials: ['cermin'],
    prep: 'none',
    steps: [
      'Dekatkan si kecil di depan cermin.',
      'Tunjuk bayangan, bilang "Ini kamu!"',
      'Buat ekspresi lucu dan lihat reaksinya.',
      'Sentuh hidungnya lalu hidungmu di cermin sambil menyebut nama.'
    ],
    parentScript: ['"Ini hidung Raka, ini hidung Ibu."', '"Halo, Raka di cermin!"', '"Tersenyum dong!"'],
    skills: ['sosial-emosional', 'bahasa'],
    ifNotInterested: ['Gunakan cermin lebih besar agar lebih terlihat', 'Pindahkan mainan hingga terpantul di cermin', 'Kurangi waktu bermain, coba lagi besok'],
    variation: 'Buat ekspresi wajah berlebihan dan minta ia meniru.'
  },
  {
    id: 'merobek-kertas',
    title: 'Merobek Kertas',
    ageBuckets: ['12-18', '18-24'],
    durationMin: 10,
    energy: 'chill',
    location: 'indoor',
    materials: ['kertas bekas', 'majalah lama'],
    prep: 'none',
    steps: [
      'Siapkan beberapa lembar kertas bekas yang tidak penting.',
      'Robek kertas besar menjadi dua di depan si kecil.',
      'Bilang "Robek!" setiap kali merobek.',
      'Biarkan ia merobek sendiri, awasi agar tidak dimakan.'
    ],
    parentScript: ['"Robek!"', '"Berbunyi, kan!"', '"Sekarang kamu coba."'],
    skills: ['motorik-halus', 'sebab-akibat', 'bahasa'],
    ifNotInterested: ['Gunakan kertas berwarna cerah', 'Robek dengan ritme dan bunyi yang lucu', 'Mulai dari satu lembar dulu'],
    variation: 'Kumpulkan robekan di mangkuk lalu aduk-aduk.'
  },
  {
    id: 'celup-celup-air',
    title: 'Celup-Celup Air',
    ageBuckets: ['6-9', '9-12'],
    durationMin: 10,
    energy: 'calm',
    location: 'indoor',
    materials: ['ember', 'air', 'bola'],
    prep: 'minimal',
    steps: [
      'Isi ember kecil dengan air sedikit saja.',
      'Masukkan bola ke air, bilang "Plung!"',
      'Biarkan si kecil mencelup-celupkan bola.',
      'Amati gelembung dan air yang berpindah.'
    ],
    parentScript: ['"Plung!"', '"Bolanya basah."', '"Coba lebih keras, ya?"'],
    skills: ['sensorik', 'sebab-akibat', 'motorik-halus'],
    ifNotInterested: ['Gunakan spons yang menyerap air', 'Tambahkan sendok untuk menciduk', 'Ajak bermain di dekat wastafel'],
    variation: 'Letakkan handuk di bawahnya agar lantai tidak basah.'
  },
  {
    id: 'dorong-bola-bolak-balik',
    title: 'Dorong Bola Bolak-Balik',
    ageBuckets: ['9-12', '12-18'],
    durationMin: 5,
    energy: 'chill',
    location: 'indoor',
    materials: ['bola'],
    prep: 'none',
    steps: [
      'Duduk saling berhadapan di lantai.',
      'Dorong bola pelan ke arah si kecil.',
      'Bilang "Ini bolanya!"',
      'Dorong kembali ke arahmu atau biarkan ia mengejar.'
    ],
    parentScript: ['"Ini bolanya untuk kamu."', '"Ayo dorong kembali."', '"Bagus, Raka!"'],
    skills: ['motorik-kasar', 'sosial-emosional', 'sebab-akibat'],
    ifNotInterested: ['Gunakan bola yang mengeluarkan bunyi', 'Gulingkan lebih cepat agar ia mengejar', 'Duduk lebih dekat dulu'],
    variation: 'Gulingkan bergiliran untuk melatih giliran.'
  },
  {
    id: 'tutup-buka-kotak',
    title: 'Tutup-Buka Kotak',
    ageBuckets: ['9-12', '12-18'],
    durationMin: 10,
    energy: 'chill',
    location: 'indoor',
    materials: ['kotak', 'benda kecil aman'],
    prep: 'none',
    steps: [
      'Siapkan satu kotak kecil.',
      'Letakkan benda kecil di dalamnya.',
      'Tutup lalu buka kotak, bilang "Buka!"',
      'Biarkan si kecil membuka dan menutup sendiri.'
    ],
    parentScript: ['"Buka!"', '"Di dalam ada apa?"', '"Tutup lagi, ya."'],
    skills: ['motorik-halus', 'sebab-akibat', 'bahasa'],
    ifNotInterested: ['Gunakan kotak yang bersuara saat dibuka', 'Tempatkan mainan favorit di dalam', 'Coba kotak yang lebih mudah dibuka'],
    variation: 'Ganti dengan lho atau toples kosong.'
  },
  {
    id: 'telepon-gelas',
    title: 'Telepon Kaleng',
    ageBuckets: ['12-18', '18-24'],
    durationMin: 10,
    energy: 'calm',
    location: 'indoor',
    materials: ['kaleng', 'benang'],
    prep: 'minimal',
    steps: [
      'Ikat dua kaleng dengan benang hingga kencang.',
      'Letakkan satu kaleng di telinga si kecil.',
      'Bicaralah dari kaleng satunya sambil tersenyum.',
      'Biarkan ia membalas atau hanya mendengarkan.'
    ],
    parentScript: ['"Halo, halo!"', '"Kamu dengar suara Ibu?"', '"Ayo, bilang halo!"'],
    skills: ['bahasa', 'sosial-emosional', 'sebab-akibat'],
    ifNotInterested: ['Bicarakan topik yang ia sukai', 'Buat suara kocak lewat kaleng', 'Berpura-pura telepon dengan mainan lain'],
    variation: 'Ganti kaleng dengan gelas plastik yang ditutup plastik tipis.'
  },
  {
    id: 'menyortir-benda',
    title: 'Menyortir Benda',
    ageBuckets: ['18-24'],
    durationMin: 15,
    energy: 'chill',
    location: 'indoor',
    materials: ['benda beraneka', 'mangkuk'],
    prep: 'minimal',
    steps: [
      'Siapkan benda-benda beraneka, misal bola dan balok.',
      'Tunjukkan cara memisahkan bola ke satu mangkuk.',
      'Pisahkan balok ke tempat lain sambil menyebut nama benda.',
      'Biarkan si kecil melanjutkan sendiri.'
    ],
    parentScript: ['"Ini bola, taruh di sini."', '"Ini balok, taruh di sini."', '"Mana yang bola?"'],
    skills: ['sebab-akibat', 'bahasa', 'motorik-halus'],
    ifNotInterested: ['Sederhanakan: satu kategori dulu', 'Gunakan benda dengan warna kontras', 'Bermain sambil bercerita tentang benda itu'],
    variation: 'Sortir berdasarkan bentuk atau ukuran, bukan warna.'
  },
  {
    id: 'obstacle-tali-rendah',
    title: 'Tantangan Tali Rendah',
    ageBuckets: ['12-18', '18-24'],
    durationMin: 10,
    energy: 'active',
    location: 'indoor',
    materials: ['tali', 'kursi'],
    prep: 'minimal',
    steps: [
      'Ikat tali rendah di antara dua kursi.',
      'Tunjukkan cara melewati atau merangkak di bawahnya.',
      'Bilang "Sekarang giliranmu!"',
      'Bantu si kecil saat melewati, lalu ulangi.'
    ],
    parentScript: ['"Rendah! Merangkak dulu."', '"Lewat! Pintar sekali."', '"Sekali lagi, yuk!"'],
    skills: ['motorik-kasar', 'sebab-akibat'],
    ifNotInterested: ['Turunkan tali atau hilangkan dulu', 'Gantungkan lonceng di tali untuk iming-iming', 'Bermain di lain waktu yang lebih ceria'],
    variation: 'Buat lintasan kecil dengan dua tali.'
  },
  {
    id: 'tarik-kereta-kain',
    title: 'Tarik Kereta Kain',
    ageBuckets: ['9-12', '12-18'],
    durationMin: 10,
    energy: 'chill',
    location: 'indoor',
    materials: ['kain panjang', 'mainan'],
    prep: 'none',
    steps: [
      'Ikat satu ujung kain ke mainan roda.',
      'Letakkan mainan di lantai.',
      'Tarik kain pelan-pelan sambil bilang "Kereta jalan!"',
      'Ajak si kecil menarik sendiri dan mengikut.'
    ],
    parentScript: ['"Kereta jalan!"', '"Tarik, tarik!"', '"Waduh, cepat sekali!"'],
    skills: ['motorik-kasar', 'sebab-akibat'],
    ifNotInterested: ['Ganti dengan tali ke mainan bersuara', 'Jadikan kereta membawa boneka kecil', 'Buat suara klakson saat jalan'],
    variation: 'Letakkan beberapa benda kecil sebagai barang bawaannya.'
  },
  {
    id: 'mengisi-botol',
    title: 'Mengisi Botol',
    ageBuckets: ['12-18', '18-24'],
    durationMin: 10,
    energy: 'chill',
    location: 'indoor',
    materials: ['botol', 'benda kecil aman'],
    prep: 'none',
    steps: [
      'Siapkan satu botol kosong berlubang lebar.',
      'Siapkan beberapa benda kecil yang masuk ke botol.',
      'Masukkan satu per satu sambil bilang "Masuk!"',
      'Biarkan si kecil mengisi dan mengosongkan sendiri.'
    ],
    parentScript: ['"Masuk!"', '"Satu lagi!"', '"Kamu bisa, coba sendiri."'],
    skills: ['motorik-halus', 'sebab-akibat', 'bahasa'],
    ifNotInterested: ['Gunakan corong dari kertas', 'Pilih benda berwarna-warni', 'Kocok botol saat terisi untuk bunyi'],
    variation: 'Kocok botol berisi benda dan dengarkan bunyinya.'
  },
  {
    id: 'tepuk-hujan',
    title: 'Tepuk-Tepuk Seperti Hujan',
    ageBuckets: ['18-24'],
    durationMin: 5,
    energy: 'calm',
    location: 'indoor',
    materials: [],
    prep: 'none',
    steps: [
      'Dengar contoh: tepuk pelan di kaki seperti hujan.',
      'Contohkan dalam tiga ritme: pelan, sedang, cepat.',
      'Biarkan si kecil menirukan.',
      'Ulangi hingga menemukan irama yang nyaman.'
    ],
    parentScript: ['"Tik-tik-tik, hujan kecil."', '"Coba pelan-pelan dulu."', '"Sekarang cepat! Hore!"'],
    skills: ['bahasa', 'motorik-halus', 'sosial-emosional'],
    ifNotInterested: ['Ganti dengan tepuk paha paling riang', 'Mainkan lagu hujan', 'Jadikan giliran: ia menepuk, kamu meniru'],
    variation: 'Tambahkan bunyi mulut "plu-plu-plu" sambil menepuk.'
  },
  {
    id: 'gelang-bunyi',
    title: 'Bunyikan Gelang',
    ageBuckets: ['6-9', '9-12'],
    durationMin: 5,
    energy: 'chill',
    location: 'indoor',
    materials: ['gelang', 'lonceng kecil', 'karet'],
    prep: 'minimal',
    steps: [
      'Ikat satu lonceng kecil di gelang tangan.',
      'Pasang gelang di pergelangan atau pergelangan kaki si kecil.',
      'Gerakkan tangan agar berbunyi, bilang "Kreyeng!"',
      'Biarkan si kecil menggerakkan tubuh untuk berbunyi.'
    ],
    parentScript: ['"Kreyeng!"', '"Bunyi lagi, yuk!"', '"Raka bisa sekali!"'],
    skills: ['sensorik', 'sebab-akibat', 'motorik-kasar'],
    ifNotInterested: ['Goyangkan gelang di depan wajahnya', 'Ikat ke mainan agar bergerak berbunyi', 'Gunakan bunyi lebih nyaring'],
    variation: 'Pasang gelang di kaki untuk bunyi saat menendang.'
  },
  {
    id: 'lihat-mainan-warna',
    title: 'Lihat Mainan Warna-Warni',
    ageBuckets: ['6-9'],
    durationMin: 5,
    energy: 'calm',
    location: 'indoor',
    materials: ['kain warna', 'mainan'],
    prep: 'none',
    steps: [
      'Siapkan beberapa mainan atau kain warna kontras.',
      'Letakkan satu warna di depan si kecil.',
      'Gerakkan pelan dari kiri ke kanan.',
      'Sebutkan nama warnanya satu per satu.'
    ],
    parentScript: ['"Ini merah."', '"Sekarang biru!"', '"Ayo, lihat ke sini."'],
    skills: ['sensorik', 'bahasa'],
    ifNotInterested: ['Dekatkan mainan lebih dekat', 'Gunakan warna cerah yang jelas', 'Ganti mainan yang lebih disukai'],
    variation: 'Letakkan dua warna bersamaan dan bandingkan.'
  },
  {
    id: 'merangkak-belajar',
    title: 'Merangkak Menuju Mainan',
    ageBuckets: ['6-9', '9-12'],
    durationMin: 10,
    energy: 'active',
    location: 'indoor',
    materials: ['mainan favorit'],
    prep: 'none',
    steps: [
      'Letakkan mainan favorit beberapa langkah di depan.',
      'Tunjukkan mainan sambil membelai pelan.',
      'Ajak si kecil meraih dengan merangkak.',
      'Puji saat ia berhasil menjangkau.'
    ],
    parentScript: ['"Ambil mainannya!"', '"Hampir! Ayo!"', '"Hei, berhasil!"'],
    skills: ['motorik-kasar', 'sebab-akibat'],
    ifNotInterested: ['Jarak lebih dekat dulu', 'Mainan yang berbunyi lebih menarik', 'Merangkak bersama si kecil dulu'],
    variation: 'Jauhkan mainan bertahap untuk tantangan.'
  }
]

export const eligibleActivities = (bucket) => ACTIVITIES.filter((a) => a.ageBuckets.includes(bucket))

export const ENERGY_META = {
  calm: { label: 'Tenang' },
  chill: { label: 'Santai' },
  active: { label: 'Aktif' }
}

export const SKILL_META = {
  'motorik-halus': { label: 'Motorik halus' },
  'motorik-kasar': { label: 'Motorik kasar' },
  bahasa: { label: 'Bahasa' },
  'sebab-akibat': { label: 'Sebab-akibat' },
  'sosial-emosional': { label: 'Sosial-emosional' },
  sensorik: { label: 'Sensorik' }
}

export const ACTIVITY_EMOJI = {
  'masuk-keluar': '🟠',
  'dorong-kardus': '📦',
  'cari-pasangan-kaos-kaki': '🧦',
  'cilukba-saputangan': '🙈',
  'menyusun-gelas': '🥛',
  'bola-masuk-keranjang': '🏀',
  'main-tepuk': '👏',
  'lihat-cermin': '🪞',
  'merobek-kertas': '📄',
  'celup-celup-air': '🪣',
  'dorong-bola-bolak-balik': '⚽',
  'tutup-buka-kotak': '🎁',
  'telepon-gelas': '🥫',
  'menyortir-benda': '🧺',
  'obstacle-tali-rendah': '🪢',
  'tarik-kereta-kain': '🚂',
  'mengisi-botol': '🍼',
  'tepuk-hujan': '🌧️',
  'gelang-bunyi': '🔔',
  'lihat-mainan-warna': '🌈',
  'merangkak-belajar': '🧸'
}