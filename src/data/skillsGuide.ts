export interface SkillDetail {
  label: string
  emoji: string
  shortDesc: string
  description: string
  benefits: string[]
  homeExamples: string
}

export const SKILL_DETAILS: Record<string, SkillDetail> = {
  'motorik-halus': {
    label: 'Motorik halus',
    emoji: '🖐️',
    shortDesc: 'Koordinasi jari jemari dan ketangkasan tangan.',
    description: 'Kemampuan mengontrol otot-otot kecil di jari dan pergelangan tangan yang bekerja sama dengan koordinasi mata.',
    benefits: [
      'Pondasi kesiapan memegang pensil dan menulis',
      'Kemandirian makan dengan sendok atau membuka kancing',
      'Meningkatkan ketelitian dan koordinasi mata-tangan'
    ],
    homeExamples: 'Menjumput remahan, menata balok/gelas, meremas kertas, atau mengupas selotip.'
  },
  'motorik-kasar': {
    label: 'Motorik kasar',
    emoji: '🏃',
    shortDesc: 'Kekuatan otot besar untuk bergerak dan keseimbangan.',
    description: 'Keterampilan fisik yang melibatkan otot-otot besar di lengan, kaki, dan seluruh tubuh untuk bergerak secara seimbang dan terkoordinasi.',
    benefits: [
      'Membangun postur tubuh tegap dan kekuatan tulang',
      'Keseimbangan saat berjalan, berlari, dan melompat',
      'Penyaluran energi fisik yang sehat agar tidur lebih nyenyak'
    ],
    homeExamples: 'Mendaki tumpukan bantal, merangkak di bawah meja, mendorong kardus, atau menendang bola gulung kaus kaki.'
  },
  'bahasa': {
    label: 'Bahasa',
    emoji: '💬',
    shortDesc: 'Kosakata, pemahaman instruksi, dan komunikasi dua arah.',
    description: 'Perkembangan kemampuan memahami kata-kata (reseptif) dan mengekspresikan keinginan, ide, atau perasaan melalui suara dan kalimat (ekspresif).',
    benefits: [
      'Memperkaya pembendaharaan kata harian anak',
      'Membiasakan giliran bicara (serve-and-return communication)',
      'Mengurangi tantrum karena anak mampu mengutarakan maksudnya'
    ],
    homeExamples: 'Menirukan suara hewan, bernyanyi ritmis, mengobrol saat bermain, atau menunjuk nama benda di rumah.'
  },
  'sebab-akibat': {
    label: 'Sebab-akibat',
    emoji: '💡',
    shortDesc: 'Logika dasar bahwa setiap tindakan punya reaksi nyata.',
    description: 'Pemahaman kognitif bahwa suatu tindakan yang dilakukan anak akan menghasilkan akibat atau respons tertentu di lingkungannya (cause & effect).',
    benefits: [
      'Fondasi logika berpikir kritis dan pemecahan masalah (problem solving)',
      'Menumbuhkan rasa kendali diri (agency) bahwa tindakannya bermakna',
      'Rasa ingin tahu ilmiah terhadap cara kerja dunia sekitar'
    ],
    homeExamples: 'Mendorong menara gelas hingga jatuh "klotak", mencelup spons basah, atau menjatuhkan bola ke dalam keranjang.'
  },
  'sosial-emosional': {
    label: 'Sosial-emosional',
    emoji: '💛',
    shortDesc: 'Mengenal emosi, empati, dan kelekatan aman dengan orang tua.',
    description: 'Kemampuan mengenali perasaan diri sendiri, merespons ekspresi orang lain, serta membangun kelekatan aman (secure attachment) dengan pengasuh.',
    benefits: [
      'Membangun rasa aman dan percaya diri dalam bereksplorasi',
      'Melatih kesabaran dan giliran bermain bersama',
      'Menumbuhkan kepekaan empati sejak usia dini'
    ],
    homeExamples: 'Main cilukba tatap mata, menyayangi boneka, ekspresi wajah tersenyum/terkejut, atau bermain pura-pura sederhana.'
  },
  'sensorik': {
    label: 'Sensorik',
    emoji: '✨',
    shortDesc: 'Pematangan indra: rabaan, pendengaran, dan penglihatan.',
    description: 'Proses otak menerima, mengolah, dan merespons informasi yang masuk dari indra peraba (taktil), pendengaran (auditori), visual, maupun vestibular.',
    benefits: [
      'Membantu regulasi sistem saraf dan ketenangan emosi anak',
      'Memperkaya pengalaman tekstur (kasar, halus, basah, kering)',
      'Mencegah anak menjadi terlalu sensitif (tactile defensiveness)'
    ],
    homeExamples: 'Meraba daun kering, memegang es batu/air hangat, mendengarkan kocokan botol beras, atau merasakan rumput tanpa alas kaki.'
  },
  'kognitif': {
    label: 'Kognitif',
    emoji: '🧠',
    shortDesc: 'Kemampuan berpikir: mengenali, mengingat, dan memecahkan hal baru.',
    description: 'Cara si kecil memahami dunia lewat mengamati, mencoba, dan menghubungkan apa yang ia lakukan dengan apa yang terjadi.',
    benefits: [
      'Melatih daya ingat dan kepekaan mengenali pola',
      'Menumbuhkan keberanian mencoba dan rasa ingin tahu',
      'Pondasi kesiapan belajar membaca dan berhitung'
    ],
    homeExamples: 'Sembunyikan mainan di balik kain lalu biarkan si kecil menemukannya, atau ajak mengelompokkan sendok dan gelas.'
  },
  'keseimbangan': {
    label: 'Keseimbangan',
    emoji: '⚖️',
    shortDesc: 'Kemampuan menjaga tubuh tetap tegak saat bergerak.',
    description: 'Hasil kerja sama otot, mata, dan telinga bagian dalam yang membuat si kecil bisa berdiri, berjalan, dan berlari tanpa mudah jatuh.',
    benefits: [
      'Langkah mantap dan tubuh tegap saat berjalan dan berlari',
      'Keberanian mencoba gerakan baru seperti melompat dan memanjat',
      'Melatih fokus karena tubuh belajar menyesuaikan posisi'
    ],
    homeExamples: 'Berjalan di atas garis selotip, berdiri satu kaki sambil berpegangan, atau mendaki tumpukan bantal.'
  },
  'kemandirian': {
    label: 'Kemandirian',
    emoji: '🌱',
    shortDesc: 'Keberanian melakukan hal sendiri sesuai usianya.',
    description: 'Rasa percaya bahwa dirinya mampu, yang tumbuh setiap kali Bunda memberi kesempatan mencoba dan menghargai usahanya.',
    benefits: [
      'Percaya diri dan tidak mudah menyerah',
      'Terampil merawat diri seperti makan dan merapikan mainan',
      'Belajar bertanggung jawab atas barang miliknya'
    ],
    homeExamples: 'Biarkan si kecil makan dengan sendok sendiri, memilih baju, atau memasukkan mainan ke keranjang.'
  },
  'rasa-syukur': {
    label: 'Rasa syukur',
    emoji: '🤲',
    shortDesc: 'Kebiasaan berterima kasih atas pemberian Tuhan.',
    description: 'Benih keimanan yang tumbuh saat si kecil diajak mengucap Alhamdulillah dan melihat keindahan Ciptaan Tuhan di sekitarnya.',
    benefits: [
      'Hati yang tenang dan mudah bahagia dengan hal sederhana',
      'Empati dan kemurahan hati kepada orang lain',
      'Menumbuhkan kedekatan kepada Tuhan sejak dini'
    ],
    homeExamples: 'Ucapkan Alhamdulillah bersama saat melihat bunga, makan buah, atau menerima hadiah kecil.'
  },
  'koordinasi-mata-tangan': {
    label: 'Koordinasi mata-tangan',
    emoji: '🎯',
    shortDesc: 'Kerja sama mata dan tangan untuk membidik dengan tepat.',
    description: 'Kemampuan mata memandu tangan, misalnya memasukkan benda ke lubang atau menumpuk balok tanpa menjatuhkan.',
    benefits: [
      'Tangan makin terampil memegang sendok dan krayon',
      'Ketelitian saat memasang, menyusun, dan menuang',
      'Pondasi kesiapan menulis'
    ],
    homeExamples: 'Memasukkan kancing besar ke toples, menumpuk gelas plastik, atau memindahkan air dengan sendok.'
  },
  'spasial': {
    label: 'Spasial',
    emoji: '🧭',
    shortDesc: 'Pemahaman tentang ruang, arah, dan bentuk.',
    description: 'Kemampuan membayangkan posisi benda: atas dan bawah, dalam dan luar, besar dan kecil, yang kelak jadi bekal berhitung dan menggambar.',
    benefits: [
      'Mudah memahami perintah arah seperti masuk, keluar, dan susun',
      'Bekal awal mengenal bentuk dan ukuran',
      'Melatih perkiraan jarak agar langkah makin mantap'
    ],
    homeExamples: 'Masuk dan keluar kardus, menyusun benda dari besar ke kecil, atau melempar bola ke keranjang.'
  },
  'auditori': {
    label: 'Auditori',
    emoji: '👂',
    shortDesc: 'Kepekaan telinga menangkap dan membedakan bunyi.',
    description: 'Latihan mendengar yang menjadi pintu masuk bahasa: membedakan suara lembut dan keras, dekat dan jauh, serta irama lagu.',
    benefits: [
      'Pendengaran tajam yang mendukung kemampuan bicara',
      'Peka terhadap panggilan dan instruksi Bunda',
      'Rasa gembira lewat lagu dan bunyi-bunyian'
    ],
    homeExamples: 'Menebak bunyi sendok yang diketuk ke gelas, bernyanyi bersama, atau mendengarkan kocokan botol beras.'
  },
  'kreativitas': {
    label: 'Kreativitas',
    emoji: '🎨',
    shortDesc: 'Keberanian membuat dan membayangkan hal baru.',
    description: 'Kebebasan bereksperimen dengan benda sederhana tanpa takut salah, yang menumbuhkan ide-ide segar si kecil.',
    benefits: [
      'Imajinasi subur dan berani menyampaikan pendapat',
      'Lentur mencari jalan keluar saat mainan tidak sesuai rencana',
      'Rasa bangga atas karya sendiri'
    ],
    homeExamples: 'Menggambar bebas dengan krayon, membuat bentuk dari kardus, atau menyusun balok sesuka hati.'
  },
  'fokus': {
    label: 'Fokus',
    emoji: '🔍',
    shortDesc: 'Kemampuan mengarahkan perhatian ke satu hal.',
    description: 'Saat si kecil menatap mainan, menoleh ketika dipanggil, atau menunjuk benda yang menarik, itulah fokus yang sedang berlatih.',
    benefits: [
      'Mudah menyerap hal baru karena perhatian tidak mudah terpecah',
      'Melatih kesabaran menyelesaikan satu kegiatan',
      'Membantu Bunda berkomunikasi dua arah dengan si kecil'
    ],
    homeExamples: 'Ajak melihat kucing sambil berkata meong, ikuti arah tunjuk si kecil, lalu sebutkan nama bendanya.'
  },
  'pretend-play': {
    label: 'Bermain pura-pura',
    emoji: '🎭',
    shortDesc: 'Bermain pura-pura menjadi sesuatu atau seseorang.',
    description: 'Saat si kecil berpura-pura minum dari gelas kosong atau menyuapi boneka, ia sedang berlatih memahami perasaan dan peran orang lain.',
    benefits: [
      'Empati dan kemampuan bergaul dengan teman',
      'Belajar mengatur emosi lewat peran yang dimainkan',
      'Kosakata bertambah lewat percakapan pura-pura'
    ],
    homeExamples: 'Main koki-kokian dengan sendok sungguhan, menjadi dokter boneka, atau pura-pura menelepon.'
  },
  'daya-fokus': {
    label: 'Daya fokus',
    emoji: '⏳',
    shortDesc: 'Ketahanan perhatian untuk tekun sampai selesai.',
    description: 'Kemampuan bertahan pada satu kegiatan sedikit demi sedikit lebih lama. Pada batita, beberapa menit tekun sudah prestasi besar.',
    benefits: [
      'Terbiasa menyelesaikan permainan sampai tuntas',
      'Tidak mudah menyerah saat menemui kesulitan kecil',
      'Bekal duduk tenang saat belajar nanti'
    ],
    homeExamples: 'Susun balok sampai menaranya jadi, lanjutkan puzzle sederhana, atau siram tanaman sampai semua kebagian.'
  },
  'imajinasi': {
    label: 'Imajinasi',
    emoji: '🌈',
    shortDesc: 'Kemampuan membayangkan hal yang tidak terlihat.',
    description: 'Kekuatan membayangkan di balik benda nyata: kardus menjadi mobil, bantal menjadi gunung. Inilah jendela menuju cara berpikir yang lebih dalam.',
    benefits: [
      'Berpikir lentur dan kaya gagasan',
      'Bermain mandiri lebih lama tanpa bosan',
      'Menyalurkan emosi lewat cerita khayalan'
    ],
    homeExamples: 'Bacakan dongeng lalu lanjutkan permainannya, jadikan selimut sebagai tenda, atau ajak berandai-andai.'
  },
  'tanggung-jawab': {
    label: 'Tanggung jawab',
    emoji: '🤝',
    shortDesc: 'Kesadaran merawat barang dan menepati tugas kecil.',
    description: 'Benih amanah yang tumbuh dari tugas sederhana: merapikan mainan, membuang sampah, atau menyiram tanaman setiap hari.',
    benefits: [
      'Disiplin dan bisa diandalkan sesuai usianya',
      'Menghargai barang milik sendiri dan orang lain',
      'Rasa bangga karena dipercaya'
    ],
    homeExamples: 'Masukkan mainan ke keranjang setelah bermain, lap meja yang basah, atau beri makan kucing peliharaan.'
  },
  'konsentrasi': {
    label: 'Konsentrasi',
    emoji: '🧘',
    shortDesc: 'Perhatian mendalam yang tidak mudah terganggu.',
    description: 'Kemampuan tenggelam dalam satu kegiatan sambil mengabaikan gangguan di sekitar, seperti menyusun menara sampai tinggi tanpa menoleh.',
    benefits: [
      'Hasil karya lebih rapi dan teliti',
      'Terbiasa tenang dan tidak mudah teralihkan',
      'Belajar mengatur diri saat ada distraksi'
    ],
    homeExamples: 'Sediakan sudut yang tenang, singkirkan distraksi, lalu ajak meronce, memilah warna, atau menuang air perlahan.'
  },
  'sensorik-taktil': {
    label: 'Sensorik taktil',
    emoji: '🤚',
    shortDesc: 'Kepekaan kulit merasakan berbagai sentuhan.',
    description: 'Latihan indra peraba mengenali halus, kasar, basah, dan kenyal, yang membantu si kecil tenang dan nyaman dengan tubuhnya.',
    benefits: [
      'Tidak mudah kaget dengan tekstur baru seperti rumput atau pasir',
      'Menenangkan emosi lewat sentuhan yang nyaman',
      'Memperkaya pengalaman belajar lewat tangan'
    ],
    homeExamples: 'Meraba beras, menyentuh es batu dan air hangat, atau berjalan tanpa alas kaki di rumput.'
  },
  'empati': {
    label: 'Empati',
    emoji: '❤️',
    shortDesc: 'Kemampuan merasakan perasaan orang lain.',
    description: 'Saat si kecil menyayangi boneka yang jatuh atau mengelus Bunda yang sedih, ia sedang belajar bahwa orang lain punya perasaan seperti dirinya.',
    benefits: [
      'Menumbuhkan kasih sayang dan kepedulian sejak dini',
      'Bekal bergaul dan bermain bersama teman',
      'Mengurangi perilaku menyakiti karena memahami rasa sakit'
    ],
    homeExamples: 'Ajak menyayangi boneka, bergantian mengelus pipi, atau beri contoh meminta maaf dengan lembut.'
  },
  'ritme': {
    label: 'Ritme',
    emoji: '🥁',
    shortDesc: 'Kepekaan mengikuti ketukan dan pola bunyi.',
    description: 'Kemampuan merasakan pola berulang dalam lagu dan tepukan, yang melatih pendengaran sekaligus menjadi pintu masuk bahasa dan berhitung.',
    benefits: [
      'Pendengaran makin tajam membedakan pola bunyi',
      'Melatih gerak mengikuti irama dengan gembira',
      'Bekal awal memahami pola dalam bahasa dan angka'
    ],
    homeExamples: 'Bertepuk tangan mengikuti hitungan, ketuk sendok ke gelas dengan pola, atau bergoyang mengikuti hitungan.'
  },
  'konsep-angka': {
    label: 'Konsep angka',
    emoji: '🔢',
    shortDesc: 'Pengenalan awal angka dan berhitung.',
    description: 'Pemahaman bahwa benda bisa dihitung satu per satu, dimulai dari menghitung mainan, jari, atau langkah bersama Bunda.',
    benefits: [
      'Pondasi berhitung sebelum masuk sekolah',
      'Melatih ingatan urutan satu, dua, tiga',
      'Menumbuhkan rasa senang pada angka lewat bermain'
    ],
    homeExamples: 'Hitung balok saat menyusun, hitung jari kaki sambil tertawa, atau hitung potongan buah sebelum dimakan.'
  },
  'regulasi-emosi': {
    label: 'Regulasi emosi',
    emoji: '🌊',
    shortDesc: 'Kemampuan menenangkan diri saat emosi besar.',
    description: 'Latihan mengelola rasa marah, kecewa, atau terlalu gembira dengan bantuan Bunda, sampai si kecil bisa tenang sendiri.',
    benefits: [
      'Tantrum mereda lebih cepat dan jarang',
      'Si kecil belajar meminta bantuan dengan kata-kata',
      'Suasana rumah lebih tenang dan hangat'
    ],
    homeExamples: 'Peluk dan temani saat menangis, ajak bernapas perlahan bersama, atau beri nama perasaannya dengan lembut.'
  },
  'visual': {
    label: 'Visual',
    emoji: '👀',
    shortDesc: 'Ketajaman mata mengamati dunia sekitar.',
    description: 'Latihan penglihatan mengenali wajah, warna, dan gerakan, yang menjadi pintu masuk hampir semua permainan dan pembelajaran.',
    benefits: [
      'Cepat mengenali wajah, benda, dan perubahan di sekitar',
      'Mendukung kemampuan membaca gambar dan buku',
      'Melatih perhatian lewat mengamati detail'
    ],
    homeExamples: 'Main cilukba, cari benda berwarna yang Bunda sebut, atau amati gambar di buku bersama.'
  },
  'kesabaran': {
    label: 'Kesabaran',
    emoji: '🐢',
    shortDesc: 'Kemampuan menunggu giliran dengan tenang.',
    description: 'Latihan menahan keinginan untuk segera mendapat sesuatu, yang tumbuh lewat antrean kecil dan permainan bergiliran setiap hari.',
    benefits: [
      'Tidak mudah rewel saat harus menunggu',
      'Terbiasa bergiliran saat bermain bersama',
      'Bekal mengatur diri di tempat ramai'
    ],
    homeExamples: 'Bergiliran melempar bola, antre mengambil mainan, atau tunggu jajanan matang sambil bernyanyi.'
  },
  'koordinasi-bilateral': {
    label: 'Koordinasi bilateral',
    emoji: '🙌',
    shortDesc: 'Kerja sama kedua sisi tubuh kiri dan kanan.',
    description: 'Kemampuan kedua tangan atau kaki bekerja kompak, misalnya satu tangan memegang dan satunya membuka, atau bertepuk dengan dua tangan.',
    benefits: [
      'Tangan makin cekatan untuk makan, berpakaian, dan bermain',
      'Keseimbangan tubuh kiri dan kanan lebih mantap',
      'Pondasi aktivitas dua tangan seperti menggunting dan meronce'
    ],
    homeExamples: 'Bertepuk tangan, membuka tutup toples dengan dua tangan, atau merobek kertas bersama.'
  },
  'visual-tracking': {
    label: 'Mengikuti gerak',
    emoji: '🚗',
    shortDesc: 'Kemampuan mata mengikuti benda bergerak.',
    description: 'Latihan mata mengejar gerakan, dari mengikuti mainan yang digeser sampai menatap bola yang menggelinding menjauh.',
    benefits: [
      'Otot mata kuat sebagai bekal membaca nanti',
      'Refleks dan kewaspadaan terhadap gerakan di sekitar',
      'Melatih perhatian bertahan pada satu objek'
    ],
    homeExamples: 'Gelindingkan bola dan ikuti dengan mata, gerakkan mainan gantung perlahan, atau gelembungkan balon lalu kejar.'
  },
  'kesadaran-tubuh': {
    label: 'Kesadaran tubuh',
    emoji: '🧍',
    shortDesc: 'Mengenal anggota tubuh dan fungsinya.',
    description: 'Pemahaman bahwa dirinya punya kepala, tangan, kaki, dan setiap bagian bisa digerakkan. Inilah peta tubuh pertama si kecil.',
    benefits: [
      'Kosakata nama anggota tubuh bertambah',
      'Gerakan makin terkendali dan percaya diri',
      'Bekal merawat diri seperti mencuci tangan dan kaki'
    ],
    homeExamples: 'Sebutkan hidung, mata, dan telinga sambil disentuh, bercermin bersama, atau bernyanyi sambil menunjuk anggota tubuh.'
  },
  'sains-awal': {
    label: 'Sains awal',
    emoji: '🔬',
    shortDesc: 'Rasa ingin tahu tentang cara kerja dunia.',
    description: 'Eksperimen kecil versi batita: apa yang tenggelam, apa yang mengapung, apa yang terjadi kalau air dituang. Inilah bibit berpikir ilmiah.',
    benefits: [
      'Keberanian mencoba dan mengamati hasil',
      'Melatih menebak lalu membuktikan lewat bermain',
      'Kagum pada Ciptaan Tuhan di sekitarnya'
    ],
    homeExamples: 'Celupkan benda ke air untuk menebak tenggelam atau mengapung, campur warna cat, atau amati semut berjalan.'
  },
  'pemecahan-masalah': {
    label: 'Pemecahan masalah',
    emoji: '🧩',
    shortDesc: 'Kemampuan mencari jalan keluar sendiri.',
    description: 'Saat mainan tersangkut atau balok tidak muat, si kecil belajar berhenti, mencoba cara lain, dan tidak langsung menyerah.',
    benefits: [
      'Mandiri dan tidak mudah putus asa',
      'Berpikir lentur dengan mencoba berbagai cara',
      'Rasa bangga saat berhasil menyelesaikan sendiri'
    ],
    homeExamples: 'Biarkan si kecil memutar puzzle yang terbalik, keluarkan bola yang tersangkut, atau cari tutup toples yang pas.'
  },
  'kekuatan-kaki': {
    label: 'Kekuatan kaki',
    emoji: '⚽',
    shortDesc: 'Otot kaki yang kuat untuk berdiri dan bergerak.',
    description: 'Tenaga di paha dan betis yang membuat si kecil mantap berdiri, kuat menendang, dan tahan berjalan jauh bersama Bunda.',
    benefits: [
      'Berdiri, berjalan, dan berlari makin stabil',
      'Siap belajar melompat dan menaiki tangga',
      'Energi tersalurkan sehat lewat gerak aktif'
    ],
    homeExamples: 'Menendang bola kain, naik-turun tangga sambil berpegangan, atau mendorong kardus dengan kaki.'
  },
  'keberanian': {
    label: 'Keberanian',
    emoji: '🦁',
    shortDesc: 'Keberanian mencoba hal baru yang aman.',
    description: 'Rasa berani yang tumbuh dari pengalaman kecil yang berhasil, dengan Bunda selalu dekat sebagai tempat kembali yang aman.',
    benefits: [
      'Tidak takut mencoba permainan dan tempat baru',
      'Percaya diri menghadapi tantangan sesuai usia',
      'Rasa aman karena tahu Bunda selalu mendampingi'
    ],
    homeExamples: 'Merangkak lewat terowongan bantal, menyapa tetangga bersama Bunda, atau mencoba perosotan pendek.'
  },
  'pincer-grasp': {
    label: 'Jumput jari',
    emoji: '👌',
    shortDesc: 'Jumput presisi antara ibu jari dan telunjuk.',
    description: 'Gerakan menjumput kecil yang menjadi cikal bakal memegang pensil, mengancingkan baju, dan makan dengan rapi.',
    benefits: [
      'Jari makin lincah untuk tugas-tugas kecil',
      'Pondasi langsung kesiapan menulis',
      'Kemandirian makan dan berpakaian meningkat'
    ],
    homeExamples: 'Pungut remahan dengan dua jari, tempel stiker, atau pindahkan kancing besar ke wadah.'
  },
  'klasifikasi': {
    label: 'Mengelompokkan',
    emoji: '🧺',
    shortDesc: 'Kemampuan mengelompokkan benda sejenis.',
    description: 'Pemahaman bahwa benda bisa dikumpulkan berdasarkan kesamaan, misalnya sendok dengan sendok dan bola dengan bola.',
    benefits: [
      'Berpikir teratur dan sistematis sejak dini',
      'Kosakata kategori seperti besar, kecil, dan warna',
      'Bekal berhitung dan mengenal pola'
    ],
    homeExamples: 'Pisahkan sendok dan garpu mainan, kumpulkan bola ke keranjang, atau kelompokkan kaus kaki berpasangan.'
  },
  'daya-ingat': {
    label: 'Daya ingat',
    emoji: '🐘',
    shortDesc: 'Kemampuan mengingat hal yang sudah dilihat.',
    description: 'Gudang ingatan si kecil yang menyimpan wajah, lagu, dan tempat mainan, lalu memanggilnya kembali saat dibutuhkan.',
    benefits: [
      'Mudah mengenali orang, rutinitas, dan tempat',
      'Bekal menghafal lagu, doa pendek, dan kosakata',
      'Rasa aman karena dunia terasa dapat diprediksi'
    ],
    homeExamples: 'Main tebak benda yang disembunyikan, ulangi lagu favorit, atau tanya di mana mainan disimpan kemarin.'
  },
  'bonding-keluarga': {
    label: 'Ikatan keluarga',
    emoji: '🏠',
    shortDesc: 'Kelekatan hangat dengan keluarga.',
    description: 'Rasa aman bahwa Bunda dan keluarga selalu ada, yang menjadi rumah tempat si kecil pulang setiap selesai menjelajah.',
    benefits: [
      'Percaya diri menjelajah karena punya tempat aman',
      'Hubungan hangat yang jadi teladan bergaul',
      'Emosi stabil karena merasa dicintai'
    ],
    homeExamples: 'Pelukan rutin pagi dan malam, makan bersama tanpa distraksi, atau bermain kejar-kejaran dengan Ayah dan Bunda.'
  },
  'peniruan': {
    label: 'Meniru',
    emoji: '🐵',
    shortDesc: 'Belajar dengan meniru gerakan dan suara.',
    description: 'Cara belajar utama batita: melihat lalu meniru, dari melambaikan tangan sampai menirukan suara kucing meong.',
    benefits: [
      'Cepat menguasai gerakan dan kata baru',
      'Melatih perhatian mengamati orang lain',
      'Jembatan menuju permainan bersama'
    ],
    homeExamples: 'Tirukan ekspresi wajah di depan cermin, mainkan gerakan lagu, atau tiru suara hewan bergantian.'
  },
  'perencanaan-gerak': {
    label: 'Perencanaan gerak',
    emoji: '🗺️',
    shortDesc: 'Kemampuan merencanakan gerakan tubuh.',
    description: 'Otak kecil yang menyusun rencana sebelum bergerak: bagaimana memanjat, lewat mana, dan mendarat di mana dengan aman.',
    benefits: [
      'Gerakan makin mulus dan jarang terbentur',
      'Berpikir sebelum bertindak dalam bermain',
      'Keberanian mencoba rintangan baru dengan perhitungan'
    ],
    homeExamples: 'Susun rintangan bantal untuk dilewati, minta si kecil memanjat kursi kecil sendiri, atau main susun jalan balok.'
  },
  'motorik-oral': {
    label: 'Motorik oral',
    emoji: '👄',
    shortDesc: 'Kekuatan otot mulut dan lidah.',
    description: 'Latihan otot bibir, lidah, dan rahang lewat meniup, mengunyah, dan bersuara, yang menjadi bekal bicara jelas.',
    benefits: [
      'Ucapan makin jelas dan lancar',
      'Kemampuan mengunyah makanan bertekstur',
      'Kontrol napas yang mendukung bicara'
    ],
    homeExamples: 'Meniup balon atau kapas, minum dengan sedotan, atau menirukan bunyi mobil dan hewan.'
  },
  'kelincahan': {
    label: 'Kelincahan',
    emoji: '🐇',
    shortDesc: 'Gerak cepat dan lincah mengubah arah.',
    description: 'Kemampuan tubuh bergerak gesit, berhenti, dan berbelok, seperti saat bermain kejar-kejaran atau menghindari rintangan.',
    benefits: [
      'Refleks dan keseimbangan makin baik',
      'Energi tersalurkan lewat gerak menyenangkan',
      'Tubuh tangkas dan jarang terjatuh'
    ],
    homeExamples: 'Main kejar-kejaran ringan, zig-zag melewati botol, atau bergerak cepat-lambat mengikuti hitungan.'
  },
  'koordinasi': {
    label: 'Koordinasi',
    emoji: '🤸',
    shortDesc: 'Gerakan tubuh yang selaras dan terkendali.',
    description: 'Kemampuan umum menyelaraskan tangan, kaki, dan mata dalam satu gerakan mulus, dari melempar sampai menangkap.',
    benefits: [
      'Gerakan halus dan tidak kaku',
      'Siap mengikuti permainan aturan sederhana',
      'Percaya diri bergerak di ruang baru'
    ],
    homeExamples: 'Lempar-tangkap bola kain, tepuk tangan mengikuti pola, atau berjalan sambil membawa mainan.'
  },
  'koordinasi-napas': {
    label: 'Koordinasi napas',
    emoji: '🌬️',
    shortDesc: 'Mengatur napas mengikuti aktivitas.',
    description: 'Latihan menghembus dan menarik napas dengan sadar, yang menenangkan tubuh sekaligus melatih otot bicara.',
    benefits: [
      'Tubuh cepat tenang saat emosi memuncak',
      'Napas kuat mendukung suara dan bicara',
      'Belajar merasakan dan mengatur tubuh sendiri'
    ],
    homeExamples: 'Meniup lilin mainan, meniup perahu kertas di air, atau tarik napas dalam sambil mengembangkan perut.'
  },
  'perbandingan': {
    label: 'Membandingkan',
    emoji: '🔎',
    shortDesc: 'Kemampuan melihat sama dan beda.',
    description: 'Latihan memperhatikan dua benda lalu menemukan persamaan dan perbedaannya, bibit kemampuan menganalisis.',
    benefits: [
      'Pengamatan makin tajam dan detail',
      'Kosakata sama, beda, besar, dan kecil',
      'Bekal berpikir logis sebelum berhitung'
    ],
    homeExamples: 'Bandingkan dua sendok berbeda ukuran, cari pasangan kaus kaki, atau tebak mana yang lebih berat.'
  },
  'visual-spatial': {
    label: 'Ruang visual',
    emoji: '🧱',
    shortDesc: 'Membayangkan susunan benda di ruang.',
    description: 'Kemampuan melihat dalam pikiran bagaimana balok tersusun atau mainan tertata, bekal menggambar dan berhitung.',
    benefits: [
      'Pandai menyusun dan menata mainan',
      'Mudah memahami posisi atas, bawah, dan samping',
      'Imajinasi bentuk makin kaya'
    ],
    homeExamples: 'Susun menara balok, masukkan bentuk ke lubangnya, atau tata gelas menjadi piramida.'
  },
  'kekuatan-jari': {
    label: 'Kekuatan jari',
    emoji: '🤏',
    shortDesc: 'Tenaga jari untuk menjumput dan menekan.',
    description: 'Otot-otot kecil jari yang dikuatkan lewat meremas, menjumput, dan menekan, bekal menulis dan merawat diri.',
    benefits: [
      'Jari kuat memegang krayon dan sendok',
      'Terampil membuka tutup dan mengancingkan',
      'Tangan tidak cepat lelah saat berkreasi'
    ],
    homeExamples: 'Remas kertas menjadi bola, mainkan jepit jemuran besar, atau tekan adonan kue bersama.'
  },
  'diskriminasi-sensorik': {
    label: 'Membedakan rangsang',
    emoji: '✋',
    shortDesc: 'Membedakan berbagai rangsang indra.',
    description: 'Kemampuan memilah informasi dari indra: mana yang halus dan kasar, hangat dan dingin, keras dan lembut.',
    benefits: [
      'Otak terlatih memilah informasi penting',
      'Tidak mudah kaget dengan sensasi baru',
      'Pengalaman belajar lewat indra makin kaya'
    ],
    homeExamples: 'Raba kain halus dan spons kasar bergantian, pegang air hangat dan dingin, atau dengar bunyi keras dan lembut.'
  },
  'visual-matching': {
    label: 'Mencocokkan',
    emoji: '🧦',
    shortDesc: 'Menemukan pasangan yang sama.',
    description: 'Permainan mencari yang kembar: pasangan kaus kaki, kartu gambar sama, atau tutup yang cocok dengan wadahnya.',
    benefits: [
      'Daya ingat dan ketelitian terasah bersama',
      'Senang menyelesaikan tantangan sampai tuntas',
      'Bekal mengenal huruf dan angka yang mirip'
    ],
    homeExamples: 'Cari pasangan kaus kaki, cocokkan tutup dengan toplesnya, atau main kartu gambar kembar.'
  },
  'peduli-lingkungan': {
    label: 'Peduli lingkungan',
    emoji: '🌿',
    shortDesc: 'Menjaga keindahan Ciptaan Tuhan di sekitar.',
    description: 'Benih cinta pada Ciptaan Tuhan: menyiram tanaman, tidak memetik bunga sembarangan, dan membuang sampah pada tempatnya.',
    benefits: [
      'Tumbuh rasa syukur atas keindahan sekitar',
      'Kebiasaan menjaga kebersihan sejak dini',
      'Empati meluas ke makhluk hidup lain'
    ],
    homeExamples: 'Siram tanaman bersama, pungut sampah di halaman, atau amati kupu-kupu tanpa menangkapnya.'
  },
  'konsep-ukuran': {
    label: 'Konsep ukuran',
    emoji: '📏',
    shortDesc: 'Memahami besar, kecil, panjang, dan pendek.',
    description: 'Pengenalan bahwa benda punya ukuran berbeda lewat membandingkan langsung dengan tangan dan mata sendiri.',
    benefits: [
      'Kosakata besar, kecil, panjang, dan pendek',
      'Bekal awal berhitung dan mengukur',
      'Pengamatan makin cermat'
    ],
    homeExamples: 'Susun sendok dari pendek ke panjang, bandingkan sepatu Ayah dan si kecil, atau pilih bola besar dan kecil.'
  },
  'klasifikasi-warna': {
    label: 'Mengelompokkan warna',
    emoji: '🟣',
    shortDesc: 'Mengumpulkan benda berdasarkan warnanya.',
    description: 'Latihan mata mengenali warna lalu tangan mengumpulkan yang sama, misalnya semua yang merah ke satu wadah.',
    benefits: [
      'Nama-nama warna melekat lewat bermain',
      'Ketelitian membedakan warna yang mirip',
      'Berpikir teratur lewat kegiatan menyortir'
    ],
    homeExamples: 'Kumpulkan mainan merah, kuning, dan hijau ke wadah masing-masing, atau pilah kancing warna-warni.'
  },
  'ketelitian': {
    label: 'Ketelitian',
    emoji: '🧐',
    shortDesc: 'Kemampuan memperhatikan hal kecil.',
    description: 'Kebiasaan melihat sampai detail: menemukan yang beda, memasang dengan pas, dan memeriksa hasil karyanya sendiri.',
    benefits: [
      'Hasil karya rapi dan sesuai rencana',
      'Tidak ceroboh saat bermain dan beraktivitas',
      'Rasa puas atas pekerjaan yang teliti'
    ],
    homeExamples: 'Cari benda yang beda di antara yang sama, pasang puzzle dengan sabar, atau susun balok agar tidak miring.'
  },
  'kekuatan-otot': {
    label: 'Kekuatan otot',
    emoji: '🏋️',
    shortDesc: 'Tubuh yang kuat untuk bergerak aktif.',
    description: 'Tenaga seluruh tubuh yang dibangun lewat gerak setiap hari: mendorong, mengangkat, memanjat, dan berlari.',
    benefits: [
      'Tubuh bugar dan jarang cepat lelah',
      'Postur tegap mendukung semua gerakan',
      'Tidur lebih nyenyak setelah aktif bergerak'
    ],
    homeExamples: 'Dorong kardus berisi mainan, angkat galon kecil mainan, atau panjat-turun tangga dengan aman.'
  },
  'kekuatan-tangan': {
    label: 'Kekuatan tangan',
    emoji: '💪',
    shortDesc: 'Tangan yang kuat menggenggam dan mengangkat.',
    description: 'Tenaga genggaman dan lengan untuk memegang, menarik, dan membawa benda dalam permainan sehari-hari.',
    benefits: [
      'Genggaman mantap memegang sendok dan mainan',
      'Mandiri membuka wadah dan membawa tas kecil',
      'Siap belajar menulis tanpa tangan cepat pegal'
    ],
    homeExamples: 'Tarik tambang dengan kain, gantung sebentar di palang aman, atau bawa keranjang mainan sendiri.'
  },
  'auditori-spasial': {
    label: 'Arah bunyi',
    emoji: '🔔',
    shortDesc: 'Menebak dari mana bunyi berasal.',
    description: 'Latihan telinga menentukan arah suara: dari kiri atau kanan, dekat atau jauh, lalu menoleh ke sumbernya.',
    benefits: [
      'Kewaspadaan terhadap suara di sekitar',
      'Melatih kerja sama telinga kiri dan kanan',
      'Kesadaran ruang lewat pendengaran'
    ],
    homeExamples: 'Bunyikan bel dari arah berbeda lalu tebak, tutup mata dan cari suara tepukan Bunda, atau dengar kendaraan lewat.'
  },
  'visual-fokus': {
    label: 'Fokus visual',
    emoji: '👁️',
    shortDesc: 'Menatap detail kecil dengan saksama.',
    description: 'Kemampuan mata bertahan menatap satu titik detail, misalnya menemukan semut kecil atau melihat gambar mungil di buku.',
    benefits: [
      'Pengamatan detail makin tajam',
      'Bekal mengikuti tulisan dan gambar',
      'Perhatian bertahan lebih lama'
    ],
    homeExamples: 'Cari gambar kecil di buku, amati serangga dari dekat, atau temukan stiker yang tersembunyi.'
  },
  'logika-sekuensial': {
    label: 'Urutan langkah',
    emoji: '🔗',
    shortDesc: 'Memahami urutan pertama, kedua, ketiga.',
    description: 'Pemahaman bahwa kegiatan punya urutan: buka dulu baru isi, susun bawah dulu baru atas. Bibit berpikir runtut.',
    benefits: [
      'Terbiasa mengikuti langkah sampai selesai',
      'Mudah memahami rutinitas harian',
      'Bekal bercerita dengan urutan yang jelas'
    ],
    homeExamples: 'Susun balok dari bawah ke atas, ceritakan urutan mandi, atau main masak-masakan dengan langkah berurutan.'
  },
  'kewaspadaan-spasial': {
    label: 'Waspada sekitar',
    emoji: '🦉',
    shortDesc: 'Peka terhadap ruang dan benda di sekitar.',
    description: 'Kesadaran akan posisi tubuh terhadap benda sekitar sehingga si kecil bisa menghindari benturan dan bergerak aman.',
    benefits: [
      'Jarang terbentur saat bergerak di ruang sempit',
      'Berani menjelajah dengan tetap hati-hati',
      'Melatih perhatian pada lingkungan'
    ],
    homeExamples: 'Lewati lorong bantal tanpa menyentuh, jalan di antara kursi, atau ambil mainan di kolong meja perlahan.'
  },
  'penciuman': {
    label: 'Penciuman',
    emoji: '👃',
    shortDesc: 'Kepekaan hidung mengenali aroma.',
    description: 'Latihan indra penciuman membedakan wangi dan tidak wangi, dari aroma buah segar sampai daun pandan di dapur.',
    benefits: [
      'Pengalaman sensorik makin lengkap dan kaya',
      'Membantu selera makan lewat aroma masakan',
      'Melatih ingatan lewat bau yang khas'
    ],
    homeExamples: 'Cium potongan jeruk dan daun pandan, tebak masakan dari aromanya, atau cium bunga di halaman.'
  },
  'gravitasi': {
    label: 'Gravitasi',
    emoji: '🍎',
    shortDesc: 'Memahami bahwa benda jatuh ke bawah.',
    description: 'Penemuan seru bahwa semua yang dilempar atau dijatuhkan selalu jatuh ke bawah, pelajaran fisika pertama lewat bermain.',
    benefits: [
      'Rasa ingin tahu tentang cara kerja dunia',
      'Belajar memprediksi apa yang terjadi',
      'Tawa gembira lewat eksperimen berulang'
    ],
    homeExamples: 'Jatuhkan bola dan bulu lalu bandingkan, lempar kaus kaki gulung ke atas, atau tuang air dan amati alirannya.'
  },
  'sensorik-pengecap': {
    label: 'Indra pengecap',
    emoji: '😋',
    shortDesc: 'Kepekaan lidah merasakan rasa.',
    description: 'Petualangan lidah mengenali manis, asam, asin, dan tekstur makanan, yang mendukung keberanian mencoba makanan baru.',
    benefits: [
      'Tidak pilih-pilih makanan sejak dini',
      'Kosakata rasa bertambah lewat mencicipi',
      'Momen makan jadi eksplorasi menyenangkan'
    ],
    homeExamples: 'Cicipi potongan buah berbeda rasa, bandingkan manis dan asam, atau jilat es buah buatan sendiri.'
  },
  'kontrol-suara': {
    label: 'Kontrol suara',
    emoji: '🔊',
    shortDesc: 'Mengatur keras dan lembutnya suara.',
    description: 'Latihan menggunakan suara sesuai keadaan: berbisik saat adik tidur, bersuara lantang saat bermain di luar.',
    benefits: [
      'Peka situasi kapan keras dan kapan pelan',
      'Otot suara terlatih untuk bicara jelas',
      'Komunikasi makin sopan dan menyenangkan'
    ],
    homeExamples: 'Main berbisik-bisik, bersuara keras lalu pelan, atau menirukan suara hewan besar dan kecil.'
  },
  'kepercayaan-diri': {
    label: 'Percaya diri',
    emoji: '🌟',
    shortDesc: 'Yakin pada kemampuan diri sendiri.',
    description: 'Perasaan mampu yang tumbuh setiap kali usaha si kecil dihargai, sekecil apa pun hasilnya.',
    benefits: [
      'Berani tampil dan menyampaikan keinginan',
      'Tidak mudah menyerah saat gagal',
      'Mandiri mencoba tanpa selalu dibantu'
    ],
    homeExamples: 'Puji usaha bukan hanya hasil, beri tepuk tangan meriah, atau biarkan si kecil memimpin permainan.'
  },
  'proprioseptif': {
    label: 'Posisi tubuh',
    emoji: '🤗',
    shortDesc: 'Merasakan posisi dan gerakan tubuh.',
    description: 'Indra dalam yang memberi tahu di mana tangan dan kaki berada tanpa melihat, lewat aktivitas mendorong, menarik, dan melompat.',
    benefits: [
      'Gerakan tepat tanpa harus selalu melihat',
      'Tubuh tenang setelah aktivitas berat yang aman',
      'Keseimbangan dan kekuatan tumbuh bersama'
    ],
    homeExamples: 'Dorong dinding dengan dua tangan, lompat di kasur, atau tarik kain bersama Bunda.'
  },
  'pemilahan-warna': {
    label: 'Memilah warna',
    emoji: '🥣',
    shortDesc: 'Memisahkan benda ke wadah warnanya.',
    description: 'Kegiatan tangan memindahkan benda ke wadah sesuai warna, melatih mata sekaligus ketangkasan jari.',
    benefits: [
      'Nama warna makin hafal lewat tindakan',
      'Jari terampil mengambil dan menaruh',
      'Senang merapikan sambil belajar'
    ],
    homeExamples: 'Pindahkan pompom ke mangkuk warnanya, pilah tutup botol warna-warni, atau susun balok per warna.'
  },
  'keingintahuan': {
    label: 'Rasa ingin tahu',
    emoji: '🔭',
    shortDesc: 'Hasrat menjelajah hal yang belum dikenal.',
    description: 'Bahan bakar semua belajar: bertanya, membongkar, dan mencoba. Tugas Bunda menjaganya tetap menyala dengan aman.',
    benefits: [
      'Semangat belajar tumbuh dari dalam diri',
      'Berani bertanya dan mencari jawaban',
      'Pengetahuan bertambah lewat eksplorasi'
    ],
    homeExamples: 'Ikuti pertanyaan kenapa dengan sabar, biarkan membongkar mainan aman, atau jelajahi halaman bersama.'
  },
  'minat-baca': {
    label: 'Minat baca',
    emoji: '📖',
    shortDesc: 'Kegemaran pada buku dan cerita.',
    description: 'Benih cinta membaca yang ditanam lewat pangkuan Bunda, gambar menarik, dan cerita yang diulang-ulang dengan gembira.',
    benefits: [
      'Kosakata melejit lewat cerita',
      'Momen dekat yang menghangatkan hubungan',
      'Kesiapan sekolah tumbuh alami tanpa dipaksa'
    ],
    homeExamples: 'Bacakan buku bergambar setiap malam, biarkan si kecil membalik halaman, atau dongengkan kisah para nabi dengan sederhana.'
  },
  'pemahaman-bahasa': {
    label: 'Memahami kata',
    emoji: '🗣️',
    shortDesc: 'Mengerti kata dan instruksi Bunda.',
    description: 'Kemampuan menangkap arti kata sebelum bisa mengucapkannya, dari nama benda sampai perintah sederhana.',
    benefits: [
      'Mudah diajak kerja sama dalam kegiatan',
      'Frustrasi berkurang karena saling mengerti',
      'Bekal bicara lancar karena banyak kata tersimpan'
    ],
    homeExamples: 'Minta ambilkan bola, sebutkan nama benda saat bermain, atau beri perintah dua langkah yang sederhana.'
  },
  'koordinasi-kaki': {
    label: 'Koordinasi kaki',
    emoji: '🦵',
    shortDesc: 'Kedua kaki bergerak selaras.',
    description: 'Kerja sama kaki kiri dan kanan untuk melangkah, menendang, dan melompat dengan ritme yang pas.',
    benefits: [
      'Berjalan dan berlari makin luwes',
      'Siap belajar melompat dan naik sepeda roda tiga',
      'Jarang tersandung saat bergerak cepat'
    ],
    homeExamples: 'Tendang bola bergantian kaki, lompat katak bersama, atau injak garis selotip bergantian.'
  },
  'humor-positif': {
    label: 'Canda ceria',
    emoji: '😄',
    shortDesc: 'Tertawa dan bergembira bersama.',
    description: 'Kegembiraan lewat canda yang hangat: wajah lucu, suara aneh, dan kejutan kecil yang membuat seisi rumah tertawa.',
    benefits: [
      'Ikatan Bunda dan si kecil makin erat',
      'Meredakan tegang dan mengubah tangis jadi tawa',
      'Belajar bergembira dengan cara yang baik'
    ],
    homeExamples: 'Buat wajah lucu di cermin, main cilukba dengan suara aneh, atau tertawa bersama saat gelembung pecah.'
  }
}
