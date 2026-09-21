import type { Activity, Bucket, Energy } from '../lib/types'

export const ACTIVITIES: Activity[] = [
  {
    "id": "masuk-keluar",
    "title": "Masuk & Keluar",
    "ageBuckets": [
      "9-12",
      "12-18"
    ],
    "durationMin": 10,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "mangkuk",
      "benda kecil aman"
    ],
    "prep": "none",
    "steps": [
      "Siapkan satu mangkuk besar kosong.",
      "Letakkan 3 benda aman di samping mangkuk.",
      "Masukkan benda satu per satu sambil bilang \"Masuk!\"",
      "Keluarkan sambil bilang \"Keluar!\"",
      "Biarkan si kecil mencoba sendiri."
    ],
    "parentScript": [
      "\"Ini bola.\"",
      "\"Bola masuk!\"",
      "\"Satu lagi! Masuk!\"",
      "\"Ayo kamu coba.\""
    ],
    "skills": [
      "motorik-halus",
      "bahasa",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Coba dengan benda yang lebih menarik",
      "Ikuti dulu mainnya sendiri dengan ekspresi ceria",
      "Jangan dipaksa, coba lagi nanti"
    ],
    "variation": "Ganti mangkuk dengan ember atau kardus agar suara beda."
  },
  {
    "id": "dorong-kardus",
    "title": "Dorong Kardus",
    "ageBuckets": [
      "9-12",
      "12-18"
    ],
    "durationMin": 10,
    "energy": "active",
    "location": "indoor",
    "materials": [
      "kardus besar"
    ],
    "prep": "minimal",
    "steps": [
      "Siapkan satu kardus kosong yang tidak terlalu besar.",
      "Masukkan beberapa benda ringan sebagai pengisi.",
      "Dorong kardus pelan-pelan sambil bilang \"Dorong!\"",
      "Biarkan si kecil mencoba mendorong sendiri."
    ],
    "parentScript": [
      "\"Kamu dorong!\"",
      "\"Kardusnya jalan!\"",
      "\"Ayo, dorong lagi.\""
    ],
    "skills": [
      "motorik-kasar",
      "bahasa"
    ],
    "ifNotInterested": [
      "Isi kardus dengan benda bertekstur menarik",
      "Dorong kardus ke depan dan belakang dengan riang",
      "Coba di permukaan lain, seperti tikar"
    ],
    "variation": "Beri isi yang berderik agar terdengar suara saat digoyang."
  },
  {
    "id": "cari-pasangan-kaos-kaki",
    "title": "Cari Pasangan Kaus Kaki",
    "ageBuckets": [
      "18-24"
    ],
    "durationMin": 10,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "kaus kaki"
    ],
    "prep": "none",
    "steps": [
      "Siapkan 3 pasang kaus kaki berwarna berbeda.",
      "Letakkan semuanya bercampur di lantai.",
      "Ambil satu kaus kaki, tunjukkan ke si kecil.",
      "Ajak mencari pasangannya yang sama, bilang \"Mana yang sama?\""
    ],
    "parentScript": [
      "\"Ini kaus kaki merah.\"",
      "\"Mana yang sama?\"",
      "\"Ketemu! Sama!\""
    ],
    "skills": [
      "sebab-akibat",
      "motorik-halus",
      "bahasa"
    ],
    "ifNotInterested": [
      "Tunjukkan satu per satu dengan ekspresi lucu",
      "Mulai dengan hanya 2 pasang dulu",
      "Pakai warna sangat kontras agar mudah ditemukan"
    ],
    "variation": "Ganti dengan 2 pasang sendok besar."
  },
  {
    "id": "cilukba-saputangan",
    "title": "Cilukba Saputangan",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 5,
    "energy": "calm",
    "location": "indoor",
    "materials": [
      "saputangan",
      "kain tipis"
    ],
    "prep": "none",
    "steps": [
      "Duduk berhadapan dengan si kecil.",
      "Tutup wajahmu dengan saputangan.",
      "Buka sambil bilang \"Cilukba!\"",
      "Tutup lagi, biarkan menunggu, lalu buka kembali."
    ],
    "parentScript": [
      "\"Ciluk... baa!\"",
      "\"Berapa lama wajah Ibu hilang?\"",
      "\"Ada Ibu! Hehe!\""
    ],
    "skills": [
      "sosial-emosional",
      "sebab-akibat",
      "bahasa"
    ],
    "ifNotInterested": [
      "Cilukba pakai kain yang lebih besar",
      "Selipkan mainan kesukaannya di balik kain",
      "Tunggu lebih lama sebelum membuka"
    ],
    "variation": "Tutup mainan, bukan wajahmu, lalu tunjukkan lagi."
  },
  {
    "id": "menyusun-gelas",
    "title": "Menara Gelas Plastik",
    "ageBuckets": [
      "9-12",
      "12-18"
    ],
    "durationMin": 10,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "gelas plastik"
    ],
    "prep": "none",
    "steps": [
      "Siapkan 4-5 gelas plastik bekas yang bersih.",
      "Tumpuk gelas menjadi menara di lantai.",
      "Runtuhkan dengan lembut, bilang \"Jatuh!\"",
      "Biarkan si kecil menumpuk ulang atau meruntuhkan sendiri."
    ],
    "parentScript": [
      "\"Susun ya, satu di atas.\"",
      "\"Tinggi sekali!\"",
      "\"Jatuh! Ayo bikin lagi.\""
    ],
    "skills": [
      "motorik-halus",
      "sebab-akibat",
      "motorik-kasar"
    ],
    "ifNotInterested": [
      "Gunakan gelas warna-warni yang mencolok",
      "Runtuhkan menara dengan ekspresi terkejut",
      "Mulai dari 2 gelas saja dulu"
    ],
    "variation": "Letakkan bola kecil di atas menara sebagai mahkota."
  },
  {
    "id": "bola-masuk-keranjang",
    "title": "Bola Masuk Keranjang",
    "ageBuckets": [
      "12-18",
      "18-24"
    ],
    "durationMin": 10,
    "energy": "active",
    "location": "indoor",
    "materials": [
      "bola",
      "keranjang"
    ],
    "prep": "none",
    "steps": [
      "Letakkan keranjang di lantai di depan kalian.",
      "Tunjukkan cara memasukkan bola ke keranjang.",
      "Bilang \"Masuk!\" setiap bola masuk.",
      "Biarkan si kecil mencoba melempar atau memasukkan."
    ],
    "parentScript": [
      "\"Lempar bolanya!\"",
      "\"Masuk! Hore!\"",
      "\"Hampir! Coba lagi.\""
    ],
    "skills": [
      "motorik-kasar",
      "sebab-akibat",
      "bahasa"
    ],
    "ifNotInterested": [
      "Dekatkan keranjang sampai hampir menempel",
      "Gunakan bola besar yang mudah digenggam",
      "Ganti keranjang dengan ember yang lebih besar"
    ],
    "variation": "Jarak keranjang dibuat semakin jauh untuk yang tertarik tantangan."
  },
  {
    "id": "main-tepuk",
    "title": "Tepuk Tangan",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 5,
    "energy": "calm",
    "location": "indoor",
    "materials": [],
    "prep": "none",
    "steps": [
      "Duduk berhadapan dengan si kecil.",
      "Tepuk tanganmu pelan sambil mengucap kata satu-satu.",
      "Ajak si kecil menepuk telapakmu.",
      "Ulangi dengan ritme yang berbeda."
    ],
    "parentScript": [
      "\"Plak, plak, plak.\"",
      "\"Tepuk lagi!\"",
      "\"Sekarang pelan... ayo, ikut!\""
    ],
    "skills": [
      "sosial-emosional",
      "bahasa",
      "motorik-halus"
    ],
    "ifNotInterested": [
      "Cari lagu favoritnya sambil menepuk",
      "Tepuk di perut atau paha untuk variasi bunyi",
      "Sesuaikan ritme dengan yang ia suka"
    ],
    "variation": "Ganti gerakan: ulurkan dua telapak untuk disentuh."
  },
  {
    "id": "lihat-cermin",
    "title": "Kenalan di Cermin",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 5,
    "energy": "calm",
    "location": "indoor",
    "materials": [
      "cermin"
    ],
    "prep": "none",
    "steps": [
      "Dekatkan si kecil di depan cermin.",
      "Tunjuk bayangan, bilang \"Ini kamu!\"",
      "Buat ekspresi lucu dan lihat reaksinya.",
      "Sentuh hidungnya lalu hidungmu di cermin sambil menyebut nama."
    ],
    "parentScript": [
      "\"Ini hidung Raka, ini hidung Ibu.\"",
      "\"Halo, Raka di cermin!\"",
      "\"Tersenyum dong!\""
    ],
    "skills": [
      "sosial-emosional",
      "bahasa"
    ],
    "ifNotInterested": [
      "Gunakan cermin lebih besar agar lebih terlihat",
      "Pindahkan mainan hingga terpantul di cermin",
      "Kurangi waktu bermain, coba lagi besok"
    ],
    "variation": "Buat ekspresi wajah berlebihan dan minta ia meniru."
  },
  {
    "id": "merobek-kertas",
    "title": "Merobek Kertas",
    "ageBuckets": [
      "12-18",
      "18-24"
    ],
    "durationMin": 10,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "kertas bekas",
      "majalah lama"
    ],
    "prep": "none",
    "steps": [
      "Siapkan beberapa lembar kertas bekas yang tidak penting.",
      "Robek kertas besar menjadi dua di depan si kecil.",
      "Bilang \"Robek!\" setiap kali merobek.",
      "Biarkan ia merobek sendiri, awasi agar tidak dimakan."
    ],
    "parentScript": [
      "\"Robek!\"",
      "\"Berbunyi, kan!\"",
      "\"Sekarang kamu coba.\""
    ],
    "skills": [
      "motorik-halus",
      "sebab-akibat",
      "bahasa"
    ],
    "ifNotInterested": [
      "Gunakan kertas berwarna cerah",
      "Robek dengan ritme dan bunyi yang lucu",
      "Mulai dari satu lembar dulu"
    ],
    "variation": "Kumpulkan robekan di mangkuk lalu aduk-aduk."
  },
  {
    "id": "celup-celup-air",
    "title": "Celup-Celup Air",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 10,
    "energy": "calm",
    "location": "indoor",
    "materials": [
      "ember",
      "air",
      "bola"
    ],
    "prep": "minimal",
    "steps": [
      "Isi ember kecil dengan air sedikit saja.",
      "Masukkan bola ke air, bilang \"Plung!\"",
      "Biarkan si kecil mencelup-celupkan bola.",
      "Amati gelembung dan air yang berpindah."
    ],
    "parentScript": [
      "\"Plung!\"",
      "\"Bolanya basah.\"",
      "\"Coba lebih keras, ya?\""
    ],
    "skills": [
      "sensorik",
      "sebab-akibat",
      "motorik-halus"
    ],
    "ifNotInterested": [
      "Gunakan spons yang menyerap air",
      "Tambahkan sendok untuk menciduk",
      "Ajak bermain di dekat wastafel"
    ],
    "variation": "Letakkan handuk di bawahnya agar lantai tidak basah."
  },
  {
    "id": "dorong-bola-bolak-balik",
    "title": "Dorong Bola Bolak-Balik",
    "ageBuckets": [
      "9-12",
      "12-18"
    ],
    "durationMin": 5,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "bola"
    ],
    "prep": "none",
    "steps": [
      "Duduk saling berhadapan di lantai.",
      "Dorong bola pelan ke arah si kecil.",
      "Bilang \"Ini bolanya!\"",
      "Dorong kembali ke arahmu atau biarkan ia mengejar."
    ],
    "parentScript": [
      "\"Ini bolanya untuk kamu.\"",
      "\"Ayo dorong kembali.\"",
      "\"Bagus, Raka!\""
    ],
    "skills": [
      "motorik-kasar",
      "sosial-emosional",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Gunakan bola yang mengeluarkan bunyi",
      "Gulingkan lebih cepat agar ia mengejar",
      "Duduk lebih dekat dulu"
    ],
    "variation": "Gulingkan bergiliran untuk melatih giliran."
  },
  {
    "id": "tutup-buka-kotak",
    "title": "Tutup-Buka Kotak",
    "ageBuckets": [
      "9-12",
      "12-18"
    ],
    "durationMin": 10,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "kotak",
      "benda kecil aman"
    ],
    "prep": "none",
    "steps": [
      "Siapkan satu kotak kecil.",
      "Letakkan benda kecil di dalamnya.",
      "Tutup lalu buka kotak, bilang \"Buka!\"",
      "Biarkan si kecil membuka dan menutup sendiri."
    ],
    "parentScript": [
      "\"Buka!\"",
      "\"Di dalam ada apa?\"",
      "\"Tutup lagi, ya.\""
    ],
    "skills": [
      "motorik-halus",
      "sebab-akibat",
      "bahasa"
    ],
    "ifNotInterested": [
      "Gunakan kotak yang bersuara saat dibuka",
      "Tempatkan mainan favorit di dalam",
      "Coba kotak yang lebih mudah dibuka"
    ],
    "variation": "Ganti dengan lho atau toples kosong."
  },
  {
    "id": "telepon-gelas",
    "title": "Telepon Kaleng",
    "ageBuckets": [
      "12-18",
      "18-24"
    ],
    "durationMin": 10,
    "energy": "calm",
    "location": "indoor",
    "materials": [
      "kaleng",
      "benang"
    ],
    "prep": "minimal",
    "steps": [
      "Ikat dua kaleng dengan benang hingga kencang.",
      "Letakkan satu kaleng di telinga si kecil.",
      "Bicaralah dari kaleng satunya sambil tersenyum.",
      "Biarkan ia membalas atau hanya mendengarkan."
    ],
    "parentScript": [
      "\"Halo, halo!\"",
      "\"Kamu dengar suara Ibu?\"",
      "\"Ayo, bilang halo!\""
    ],
    "skills": [
      "bahasa",
      "sosial-emosional",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Bicarakan topik yang ia sukai",
      "Buat suara kocak lewat kaleng",
      "Berpura-pura telepon dengan mainan lain"
    ],
    "variation": "Ganti kaleng dengan gelas plastik yang ditutup plastik tipis."
  },
  {
    "id": "menyortir-benda",
    "title": "Menyortir Benda",
    "ageBuckets": [
      "18-24"
    ],
    "durationMin": 15,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "benda beraneka",
      "mangkuk"
    ],
    "prep": "minimal",
    "steps": [
      "Siapkan benda-benda beraneka, misal bola dan balok.",
      "Tunjukkan cara memisahkan bola ke satu mangkuk.",
      "Pisahkan balok ke tempat lain sambil menyebut nama benda.",
      "Biarkan si kecil melanjutkan sendiri."
    ],
    "parentScript": [
      "\"Ini bola, taruh di sini.\"",
      "\"Ini balok, taruh di sini.\"",
      "\"Mana yang bola?\""
    ],
    "skills": [
      "sebab-akibat",
      "bahasa",
      "motorik-halus"
    ],
    "ifNotInterested": [
      "Sederhanakan: satu kategori dulu",
      "Gunakan benda dengan warna kontras",
      "Bermain sambil bercerita tentang benda itu"
    ],
    "variation": "Sortir berdasarkan bentuk atau ukuran, bukan warna."
  },
  {
    "id": "obstacle-tali-rendah",
    "title": "Tantangan Tali Rendah",
    "ageBuckets": [
      "12-18",
      "18-24"
    ],
    "durationMin": 10,
    "energy": "active",
    "location": "indoor",
    "materials": [
      "tali",
      "kursi"
    ],
    "prep": "minimal",
    "steps": [
      "Ikat tali rendah di antara dua kursi.",
      "Tunjukkan cara melewati atau merangkak di bawahnya.",
      "Bilang \"Sekarang giliranmu!\"",
      "Bantu si kecil saat melewati, lalu ulangi."
    ],
    "parentScript": [
      "\"Rendah! Merangkak dulu.\"",
      "\"Lewat! Pintar sekali.\"",
      "\"Sekali lagi, yuk!\""
    ],
    "skills": [
      "motorik-kasar",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Turunkan tali atau hilangkan dulu",
      "Gantungkan lonceng di tali untuk iming-iming",
      "Bermain di lain waktu yang lebih ceria"
    ],
    "variation": "Buat lintasan kecil dengan dua tali."
  },
  {
    "id": "tarik-kereta-kain",
    "title": "Tarik Kereta Kain",
    "ageBuckets": [
      "9-12",
      "12-18"
    ],
    "durationMin": 10,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "kain panjang",
      "mainan"
    ],
    "prep": "none",
    "steps": [
      "Ikat satu ujung kain ke mainan roda.",
      "Letakkan mainan di lantai.",
      "Tarik kain pelan-pelan sambil bilang \"Kereta jalan!\"",
      "Ajak si kecil menarik sendiri dan mengikut."
    ],
    "parentScript": [
      "\"Kereta jalan!\"",
      "\"Tarik, tarik!\"",
      "\"Waduh, cepat sekali!\""
    ],
    "skills": [
      "motorik-kasar",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Ganti dengan tali ke mainan bersuara",
      "Jadikan kereta membawa boneka kecil",
      "Buat suara klakson saat jalan"
    ],
    "variation": "Letakkan beberapa benda kecil sebagai barang bawaannya."
  },
  {
    "id": "mengisi-botol",
    "title": "Mengisi Botol",
    "ageBuckets": [
      "12-18",
      "18-24"
    ],
    "durationMin": 10,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "botol",
      "benda kecil aman"
    ],
    "prep": "none",
    "steps": [
      "Siapkan satu botol kosong berlubang lebar.",
      "Siapkan beberapa benda kecil yang masuk ke botol.",
      "Masukkan satu per satu sambil bilang \"Masuk!\"",
      "Biarkan si kecil mengisi dan mengosongkan sendiri."
    ],
    "parentScript": [
      "\"Masuk!\"",
      "\"Satu lagi!\"",
      "\"Kamu bisa, coba sendiri.\""
    ],
    "skills": [
      "motorik-halus",
      "sebab-akibat",
      "bahasa"
    ],
    "ifNotInterested": [
      "Gunakan corong dari kertas",
      "Pilih benda berwarna-warni",
      "Kocok botol saat terisi untuk bunyi"
    ],
    "variation": "Kocok botol berisi benda dan dengarkan bunyinya."
  },
  {
    "id": "tepuk-hujan",
    "title": "Tepuk-Tepuk Seperti Hujan",
    "ageBuckets": [
      "18-24"
    ],
    "durationMin": 5,
    "energy": "calm",
    "location": "indoor",
    "materials": [],
    "prep": "none",
    "steps": [
      "Dengar contoh: tepuk pelan di kaki seperti hujan.",
      "Contohkan dalam tiga ritme: pelan, sedang, cepat.",
      "Biarkan si kecil menirukan.",
      "Ulangi hingga menemukan irama yang nyaman."
    ],
    "parentScript": [
      "\"Tik-tik-tik, hujan kecil.\"",
      "\"Coba pelan-pelan dulu.\"",
      "\"Sekarang cepat! Hore!\""
    ],
    "skills": [
      "bahasa",
      "motorik-halus",
      "sosial-emosional"
    ],
    "ifNotInterested": [
      "Ganti dengan tepuk paha paling riang",
      "Mainkan lagu hujan",
      "Jadikan giliran: ia menepuk, kamu meniru"
    ],
    "variation": "Tambahkan bunyi mulut \"plu-plu-plu\" sambil menepuk."
  },
  {
    "id": "gelang-bunyi",
    "title": "Bunyikan Gelang",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 5,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "gelang",
      "lonceng kecil",
      "karet"
    ],
    "prep": "minimal",
    "steps": [
      "Ikat satu lonceng kecil di gelang tangan.",
      "Pasang gelang di pergelangan atau pergelangan kaki si kecil.",
      "Gerakkan tangan agar berbunyi, bilang \"Kreyeng!\"",
      "Biarkan si kecil menggerakkan tubuh untuk berbunyi."
    ],
    "parentScript": [
      "\"Kreyeng!\"",
      "\"Bunyi lagi, yuk!\"",
      "\"Raka bisa sekali!\""
    ],
    "skills": [
      "sensorik",
      "sebab-akibat",
      "motorik-kasar"
    ],
    "ifNotInterested": [
      "Goyangkan gelang di depan wajahnya",
      "Ikat ke mainan agar bergerak berbunyi",
      "Gunakan bunyi lebih nyaring"
    ],
    "variation": "Pasang gelang di kaki untuk bunyi saat menendang."
  },
  {
    "id": "lihat-mainan-warna",
    "title": "Lihat Mainan Warna-Warni",
    "ageBuckets": [
      "6-9"
    ],
    "durationMin": 5,
    "energy": "calm",
    "location": "indoor",
    "materials": [
      "kain warna",
      "mainan"
    ],
    "prep": "none",
    "steps": [
      "Siapkan beberapa mainan atau kain warna kontras.",
      "Letakkan satu warna di depan si kecil.",
      "Gerakkan pelan dari kiri ke kanan.",
      "Sebutkan nama warnanya satu per satu."
    ],
    "parentScript": [
      "\"Ini merah.\"",
      "\"Sekarang biru!\"",
      "\"Ayo, lihat ke sini.\""
    ],
    "skills": [
      "sensorik",
      "bahasa"
    ],
    "ifNotInterested": [
      "Dekatkan mainan lebih dekat",
      "Gunakan warna cerah yang jelas",
      "Ganti mainan yang lebih disukai"
    ],
    "variation": "Letakkan dua warna bersamaan dan bandingkan."
  },
  {
    "id": "merangkak-belajar",
    "title": "Merangkak Menuju Mainan",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 10,
    "energy": "active",
    "location": "indoor",
    "materials": [
      "mainan favorit"
    ],
    "prep": "none",
    "steps": [
      "Letakkan mainan favorit beberapa langkah di depan.",
      "Tunjukkan mainan sambil membelai pelan.",
      "Ajak si kecil meraih dengan merangkak.",
      "Puji saat ia berhasil menjangkau."
    ],
    "parentScript": [
      "\"Ambil mainannya!\"",
      "\"Hampir! Ayo!\"",
      "\"Hei, berhasil!\""
    ],
    "skills": [
      "motorik-kasar",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Jarak lebih dekat dulu",
      "Mainan yang berbunyi lebih menarik",
      "Merangkak bersama si kecil dulu"
    ],
    "variation": "Jauhkan mainan bertahap untuk tantangan."
  },
  {
    "id": "tarik-selotip-lantai",
    "title": "Tarik Selotip Lantai",
    "ageBuckets": [
      "9-12",
      "12-18"
    ],
    "durationMin": 10,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "selotip kertas",
      "lantai bersih"
    ],
    "prep": "minimal",
    "steps": [
      "Tempelkan 3-4 potongan selotip kertas di lantai.",
      "Lipat sedikit salah satu ujungnya agar ada celah.",
      "Tunjukkan cara mengorek dan menarik selotip.",
      "Biarkan si kecil mengulang menarik selotip lainnya."
    ],
    "parentScript": [
      "\"Bisa lepas?\"",
      "\"Tarik kuat-kuat!\"",
      "\"Kreeek! Lepas deh!\"",
      "\"Hebat jempolnya!\""
    ],
    "skills": [
      "motorik-halus",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Pakai selotip bermotif warna-warni",
      "Bantu kupas separuh dulu",
      "Tempel di nampan plastik agar mudah digeser"
    ],
    "variation": "Tempelkan mainan kecil di lantai dengan selotip silang untuk diselamatkan."
  },
  {
    "id": "rintangan-bantal",
    "title": "Mendaki Bukit Bantal",
    "ageBuckets": [
      "9-12",
      "12-18"
    ],
    "durationMin": 15,
    "energy": "active",
    "location": "indoor",
    "materials": [
      "bantal tidur",
      "guling"
    ],
    "prep": "minimal",
    "steps": [
      "Susun 2-3 bantal lantai menjadi gundukan rendah.",
      "Letakkan mainan menarik di sisi seberang bantal.",
      "Ajak si kecil merangkak atau melangkah menaiki bantal.",
      "Dampingi di samping untuk menjaga keseimbangan."
    ],
    "parentScript": [
      "\"Naik ke atas bukit!\"",
      "\"Ayo mendaki bantal!\"",
      "\"Hati-hati turunnya.\"",
      "\"Hore, sampai!\""
    ],
    "skills": [
      "motorik-kasar",
      "sensorik"
    ],
    "ifNotInterested": [
      "Gunakan bantal yang lebih pipih dulu",
      "Duduk bersama di atas bantal",
      "Goyangkan mainan yang berbunyi di seberang"
    ],
    "variation": "Ganti bantal dengan selimut tebal yang digulung."
  },
  {
    "id": "posting-stik-botol",
    "title": "Masukkan Stik ke Botol",
    "ageBuckets": [
      "12-18",
      "18-24"
    ],
    "durationMin": 10,
    "energy": "calm",
    "location": "indoor",
    "materials": [
      "botol plastik",
      "sedotan tebal"
    ],
    "prep": "minimal",
    "steps": [
      "Siapkan botol plastik transparan tanpa tutup.",
      "Berikan potongan sedotan tebal atau stik es tumpul.",
      "Contohkan memasukkan satu stik ke mulut botol.",
      "Biarkan anak memasukkan satu per satu dengan teliti."
    ],
    "parentScript": [
      "\"Masuk lubang kecil!\"",
      "\"Pluk! Masuk satu.\"",
      "\"Coba lagi yuk.\"",
      "\"Pintar sekali fokusnya.\""
    ],
    "skills": [
      "motorik-halus",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Gunakan wadah bermulut lebih lebar dulu",
      "Pakai stik dengan warna mencolok",
      "Bunyikan botol setiap stik masuk"
    ],
    "variation": "Buka tutup botol bersama-sama untuk mengeluarkan isinya."
  },
  {
    "id": "tunjuk-anggota-tubuh",
    "title": "Mana Hidungmu?",
    "ageBuckets": [
      "12-18",
      "18-24"
    ],
    "durationMin": 5,
    "energy": "calm",
    "location": "indoor",
    "materials": [],
    "prep": "none",
    "steps": [
      "Duduk berhadapan atau di depan cermin bersama.",
      "Sentuh hidungmu sambil bilang \"Ini hidung Ibu.\"",
      "Sentuh hidung si kecil pelan \"Mana hidung Adik?\"",
      "Lanjutkan ke mata, perut, dan jari kaki."
    ],
    "parentScript": [
      "\"Mana hidung Adik?\"",
      "\"Ini hidungnya, tut!\"",
      "\"Mata mana mata?\"",
      "\"Wah betul sekali!\""
    ],
    "skills": [
      "bahasa",
      "sosial-emosional"
    ],
    "ifNotInterested": [
      "Gunakan boneka sebagai contoh",
      "Sambil menyanyikan lagu anggota tubuh",
      "Kilik lembut bagian tubuh yang ditunjuk"
    ],
    "variation": "Tempelkan stiker kecil di hidung atau dahi untuk dilepas."
  },
  {
    "id": "jalan-garis-lurus",
    "title": "Jalan di Garis Lurus",
    "ageBuckets": [
      "18-24"
    ],
    "durationMin": 10,
    "energy": "active",
    "location": "indoor",
    "materials": [
      "selotip kertas"
    ],
    "prep": "minimal",
    "steps": [
      "Tempel selotip sepanjang 1,5–2 meter di lantai.",
      "Contohkan berjalan pelan di atas garis selotip.",
      "Ajak si kecil meniti garis tanpa keluar ke lantai.",
      "Beri tepuk tangan di ujung garis."
    ],
    "parentScript": [
      "\"Ayo jalan di atas garis!\"",
      "\"Satu, dua, satu, dua.\"",
      "\"Jaga keseimbangan ya!\"",
      "\"Sampai di ujung! Hore!\""
    ],
    "skills": [
      "motorik-kasar",
      "sensorik"
    ],
    "ifNotInterested": [
      "Jadikan seperti jembatan melintasi air",
      "Garis dibuat lebih lebar",
      "Pegang kedua tangannya sambil berjalan"
    ],
    "variation": "Buat garis selotip berkelok-kelok."
  },
  {
    "id": "sendok-kacang-mangkuk",
    "title": "Menyendok Butiran",
    "ageBuckets": [
      "18-24"
    ],
    "durationMin": 10,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "sendok makan",
      "mangkuk",
      "kacang merah"
    ],
    "prep": "minimal",
    "steps": [
      "Sediakan 2 mangkuk di atas nampan, satu berisi kacang merah/kancing besar.",
      "Beri anak sendok makan plastik atau logam kecil.",
      "Contohkan menyendok butiran dan tuang ke mangkuk kosong.",
      "Biarkan si kecil berlatih memindahkan butiran."
    ],
    "parentScript": [
      "\"Sendok pelan-pelan.\"",
      "\"Pindahkan ke mangkuk ini.\"",
      "\"Tumpah sedikit tidak apa-apa.\"",
      "\"Kring! Masuk bunyinya.\""
    ],
    "skills": [
      "motorik-halus",
      "sensorik"
    ],
    "ifNotInterested": [
      "Gunakan sendok yang lebih besar seperti centong nasi",
      "Biarkan mengambil pakai tangan dulu",
      "Ganti isi dengan bola kapas warna-warni"
    ],
    "variation": "Gunakan corong untuk wadah target yang berbeda."
  },
  {
    "id": "tirukan-suara-hewan",
    "title": "Tirukan Suara Hewan",
    "ageBuckets": [
      "9-12",
      "12-18",
      "18-24"
    ],
    "durationMin": 5,
    "energy": "chill",
    "location": "indoor",
    "materials": [],
    "prep": "none",
    "steps": [
      "Duduk bersama sambil menatap wajah si kecil.",
      "Sebutkan satu nama hewan dan bunyikan suaranya dengan ekspresif.",
      "Ajak si kecil menirukan bunyi dan gerakan mulutmu.",
      "Tunggu beberapa detik memberi waktu ia merespons."
    ],
    "parentScript": [
      "\"Kucing bunyinya meong!\"",
      "\"Meoong... coba kamu?\"",
      "\"Sapi bilang apa? Mooo!\"",
      "\"Pintar tiru suara!\""
    ],
    "skills": [
      "bahasa",
      "sosial-emosional"
    ],
    "ifNotInterested": [
      "Gunakan buku bergambar hewan",
      "Tambahkan gerakan tangan seperti cakar atau telinga",
      "Tiru suara yang paling ia kenal sehari-hari"
    ],
    "variation": "Padukan dengan tebak gambar hewan."
  },
  {
    "id": "meremas-kertas-roti",
    "title": "Meremas Kertas Gemerisik",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 5,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "kertas roti"
    ],
    "prep": "none",
    "steps": [
      "Berikan selembar kertas roti bersih ke tangan si kecil.",
      "Contohkan meremas hingga berbunyi gemerisik.",
      "Biarkan si kecil memegang dan meremas sendiri.",
      "Perhatikan ekspresinya saat mendengar suara remasan."
    ],
    "parentScript": [
      "\"Krusuk-krusuk bunyinya!\"",
      "\"Remas yang kuat ya!\"",
      "\"Wah, suaranya ramai sekali!\"",
      "\"Pintar tangan kecilnya.\""
    ],
    "skills": [
      "sensorik",
      "motorik-halus"
    ],
    "ifNotInterested": [
      "Ganti dengan kantong kertas bersih",
      "Remas di dekat telinganya pelan-pelan",
      "Mainkan bersama boneka favorit"
    ],
    "variation": "Remas kertas menjadi bola kecil lalu gulingkan bersama."
  },
  {
    "id": "sentuh-spons-basah",
    "title": "Eksplorasi Spons Lembut",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 5,
    "energy": "calm",
    "location": "indoor",
    "materials": [
      "spons cuci baru",
      "air"
    ],
    "prep": "minimal",
    "steps": [
      "Basahi spons mandi atau spons cuci baru dengan air suam kuku.",
      "Bantu si kecil meremas spons hingga air menetes ke mangkuk.",
      "Usapkan permukaan halus spons ke punggung tangannya.",
      "Biarkan anak mengeksplorasi tekstur basah dan kenyal."
    ],
    "parentScript": [
      "\"Tes, tes, airnya menetes!\"",
      "\"Sponsnya empuk dan basah ya.\"",
      "\"Peras lagi yuk!\"",
      "\"Segar rasanya di tangan.\""
    ],
    "skills": [
      "sensorik",
      "motorik-halus"
    ],
    "ifNotInterested": [
      "Gunakan spons kering dulu",
      "Coba saat waktu mandi sore",
      "Ganti dengan waslap lembut"
    ],
    "variation": "Bandingkan spons basah dan spons kering di kedua tangannya."
  },
  {
    "id": "goncang-botol-warna",
    "title": "Botol Sensori Gemerlap",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 5,
    "energy": "calm",
    "location": "indoor",
    "materials": [
      "botol plastik",
      "air"
    ],
    "prep": "minimal",
    "steps": [
      "Isi botol plastik kecil dengan air dan sedikit minyak kelapa.",
      "Tutup rapat botol hingga benar-benar aman.",
      "Gulingkan botol di lantai depan si kecil saat tengkurap.",
      "Ajak si kecil meraih dan mengguncang botol."
    ],
    "parentScript": [
      "\"Lihat gelembungnya bergerak!\"",
      "\"Goyang-goyang botolnya!\"",
      "\"Ada kilau di dalam air.\"",
      "\"Bagus sekali ya botolnya!\""
    ],
    "skills": [
      "sensorik",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Dekatkan botol ke tangannya",
      "Masukkan potongan pita cerah di dalam botol",
      "Posisikan bayi duduk bersandar nyaman"
    ],
    "variation": "Tambahkan butiran beras yang berbunyi saat digoyang."
  },
  {
    "id": "meraba-kain-sutra-kapas",
    "title": "Raba Sutra dan Kapas",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 5,
    "energy": "calm",
    "location": "indoor",
    "materials": [
      "kain",
      "kapas"
    ],
    "prep": "none",
    "steps": [
      "Siapkan sehelai kain licin dan gumpalan kapas lembut.",
      "Usapkan kain licin ke telapak tangan si kecil perlahan.",
      "Ganti dengan sentuhan kapas di telapak tangan satunya.",
      "Biarkan anak merasakan pergantian sensasi halus dan dingin."
    ],
    "parentScript": [
      "\"Ini kain yang licin sekali.\"",
      "\"Yang ini kapas lembut seperti awan.\"",
      "\"Sentuh pelan-pelan ya sayang.\"",
      "\"Nyaman sekali rasanya di kulit.\""
    ],
    "skills": [
      "sensorik",
      "sosial-emosional"
    ],
    "ifNotInterested": [
      "Usapkan di telapak kakinya",
      "Gunakan selimut lembut favoritnya",
      "Lakukan sebelum waktu tidur"
    ],
    "variation": "Sentuhkan ke pipi dan dahi anak dengan sangat lembut."
  },
  {
    "id": "meremas-kantong-gel",
    "title": "Remas Kantong Gel Dingin",
    "ageBuckets": [
      "6-9",
      "9-12",
      "12-18"
    ],
    "durationMin": 5,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "kantong plastik",
      "air kental"
    ],
    "prep": "minimal",
    "steps": [
      "Isi kantong ziplock tebal dengan sedikit gel atau air kental.",
      "Rekatkan tepian kantong dengan selotip kuat di atas nampan.",
      "Biarkan anak menepuk, meremas, dan merasakan tekstur kenyal di dalamnya.",
      "Amati ekspresi takjubnya saat gel berpindah tempat di balik plastik."
    ],
    "parentScript": [
      "\"Kenyal sekali di dalam plastik!\"",
      "\"Tekan pakai jari-jarimu.\"",
      "\"Lihat warnanya bergeser ke kanan.\"",
      "\"Geli ya rasanya empuk dan dingin.\""
    ],
    "skills": [
      "sensorik",
      "motorik-halus"
    ],
    "ifNotInterested": [
      "Masukkan manik-manik pipih di dalam gel",
      "Tempelkan kantong di kaca jendela",
      "Pegang tangannya menekan bersama"
    ],
    "variation": "Tambahkan beberapa tetes minyak kelapa di dalamnya."
  },
  {
    "id": "tepuk-bantal-gendang",
    "title": "Gendang Bantal Empuk",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 5,
    "energy": "active",
    "location": "indoor",
    "materials": [
      "bantal"
    ],
    "prep": "none",
    "steps": [
      "Letakkan bantal besar empuk di depan bayi yang sedang duduk tegak.",
      "Tepukkan kedua telapak tanganmu ke atas bantal dengan riang.",
      "Katakan \"Bum bum bum!\" dengan irama yang seru.",
      "Pegang tangan si kecil dan ajak menepuk bersama permukaan bantal."
    ],
    "parentScript": [
      "\"Bum, bum, bum suara gendangnya!\"",
      "\"Pukul bantal yang empuk!\"",
      "\"Ayo tepuk dua tangan bersama!\"",
      "\"Hebat tenaga tanganmu!\""
    ],
    "skills": [
      "motorik-kasar",
      "sensorik"
    ],
    "ifNotInterested": [
      "Letakkan mainan di atas bantal agar membal saat ditepuk",
      "Gunakan irama lagu anak favorit",
      "Ganti bantal dengan kardus tertutup"
    ],
    "variation": "Pukul bantal secara bergantian: orang tua sekali, lalu anak sekali."
  },
  {
    "id": "kaki-sentuh-rumput",
    "title": "Telapak Kaki di Rumput",
    "ageBuckets": [
      "6-9",
      "9-12",
      "12-18"
    ],
    "durationMin": 5,
    "energy": "calm",
    "location": "outdoor",
    "materials": [],
    "prep": "none",
    "steps": [
      "Bawa si kecil ke halaman rumput bersih atau taman dekat rumah.",
      "Buka alas kaki si kecil agar telapak kakinya telanjang.",
      "Sentuhkan ujung jari dan telapak kakinya perlahan ke helai rumput hijau.",
      "Amati reaksinya saat merasakan sensasi dingin dan tekstur rumput."
    ],
    "parentScript": [
      "\"Ini rumput hijau di halaman.\"",
      "\"Geli-geli sejuk di kaki ya.\"",
      "\"Sentuh pelan-pelan yuk.\"",
      "\"Segar udara pagi hari ini.\""
    ],
    "skills": [
      "sensorik",
      "sosial-emosional"
    ],
    "ifNotInterested": [
      "Dudukkan anak di pangkuan dengan alas tikar dulu",
      "Biarkan tangan menyentuh daun terlebih dahulu",
      "Lakukan saat rumput kering di pagi menjelang siang"
    ],
    "variation": "Sentuhkan telapak kaki ke permukaan pasir halus atau batu bulat licin."
  },
  {
    "id": "meremas-daun-kering",
    "title": "Meremas Daun Kering Halaman",
    "ageBuckets": [
      "12-18",
      "18-24"
    ],
    "durationMin": 10,
    "energy": "chill",
    "location": "outdoor",
    "materials": [
      "daun"
    ],
    "prep": "none",
    "steps": [
      "Kumpulkan beberapa lembar daun kering yang bersih di halaman rumah.",
      "Contohkan meremas daun kering di telapak tangan hingga hancur berbunyi renyah.",
      "Biarkan anak mengambil daun kering dan meremasnya dengan kedua tangan.",
      "Taburkan serpihan daun pelan-pelan ke tanah seperti hujan daun."
    ],
    "parentScript": [
      "\"Krek krek krek daunnya renyah!\"",
      "\"Remas daun keringnya pakai dua tangan.\"",
      "\"Tabur daunnya ke tanah: hujan daun!\"",
      "\"Harum aroma segar ya.\""
    ],
    "skills": [
      "sensorik",
      "motorik-halus"
    ],
    "ifNotInterested": [
      "Gunakan daun pisang segar yang lentur untuk disobek",
      "Kumpulkan daun di ember kecil terlebih dahulu",
      "Bermain di bawah pohon rindang"
    ],
    "variation": "Kelompokkan daun berdasarkan ukuran besar dan kecil."
  },
  {
    "id": "pindah-air-spons",
    "title": "Pindahkan Air Pakai Spons",
    "ageBuckets": [
      "12-18",
      "18-24"
    ],
    "durationMin": 15,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "spons",
      "mangkuk",
      "air"
    ],
    "prep": "minimal",
    "steps": [
      "Sediakan 2 mangkuk, satu berisi air hangat dan satu lagi kosong.",
      "Celupkan spons ke mangkuk air hingga meresap penuh.",
      "Pindahkan spons ke atas mangkuk kosong, lalu peras kuat-kuat hingga air mengalir.",
      "Biarkan anak mengulang proses memindahkan air menggunakan spons sendiri."
    ],
    "parentScript": [
      "\"Celupkan sponsnya biar kenyang air.\"",
      "\"Angkat ke mangkuk kosong.\"",
      "\"Peras kuat-kuat pakai dua tangan: kucuuuur!\"",
      "\"Hebat airnya pindah semua!\""
    ],
    "skills": [
      "motorik-halus",
      "sensorik",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Gunakan air berwarna cerah dengan tetesan pewarna kue",
      "Beri spons berukuran kecil yang pas di genggamannya",
      "Lakukan saat waktu mandi sore"
    ],
    "variation": "Gunakan kain waslap tebal sebagai pengganti spons."
  },
  {
    "id": "raba-sisir-sikat",
    "title": "Raba Sikat Lembut",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 5,
    "energy": "calm",
    "location": "indoor",
    "materials": [
      "sikat halus"
    ],
    "prep": "none",
    "steps": [
      "Ambil sikat rambut bayi yang berbulu sangat halus.",
      "Usapkan perlahan ke telapak tangan si kecil yang terbuka.",
      "Lanjutkan mengusap punggung kaki dan lengannya dengan irama teratur.",
      "Sebutkan sensasi geli dan lembut yang dirasakan."
    ],
    "parentScript": [
      "\"Geli-geli sikat lembut.\"",
      "\"Sret, sret, di tangan Adik.\"",
      "\"Sekarang ke kaki ya.\"",
      "\"Enak kan rasanya halus.\""
    ],
    "skills": [
      "sensorik",
      "sosial-emosional"
    ],
    "ifNotInterested": [
      "Usapkan di bajunya terlebih dahulu",
      "Biarkan anak memegang pegangan sikat sendiri",
      "Ganti dengan kuas rias yang sangat empuk"
    ],
    "variation": "Biarkan bayi menyikat kepala boneka favoritnya."
  },
  {
    "id": "tiup-gelembung-sabun",
    "title": "Kejar Gelembung Melayang",
    "ageBuckets": [
      "6-9",
      "9-12",
      "12-18"
    ],
    "durationMin": 5,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "air sabun"
    ],
    "prep": "minimal",
    "steps": [
      "Tiup 2-3 gelembung sabun perlahan ke arah depan si kecil.",
      "Tunjuk gelembung yang melayang pelan di udara.",
      "Pecahkan satu gelembung dengan jari sambil berseru \"Pop!\"",
      "Biarkan si kecil memperhatikan jalannya gelembung hingga mendarat."
    ],
    "parentScript": [
      "\"Lihat gelembung bulat terbang!\"",
      "\"Pop! Pecah satu!\"",
      "\"Mau sentuh gelembungnya?\"",
      "\"Hore, melayang tinggi!\""
    ],
    "skills": [
      "sensorik",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Tiup gelembung lebih dekat ke lantai",
      "Pecahkan gelembung di atas punggung tangannya",
      "Gunakan gelembung berukuran besar"
    ],
    "variation": "Biarkan gelembung mendarat di atas kain basah agar tidak mudah pecah."
  },
  {
    "id": "denting-mangkuk-bunyi",
    "title": "Bunyi Ting-Ting Gelas",
    "ageBuckets": [
      "6-9",
      "9-12",
      "12-18"
    ],
    "durationMin": 5,
    "energy": "calm",
    "location": "indoor",
    "materials": [
      "gelas",
      "sendok"
    ],
    "prep": "minimal",
    "steps": [
      "Isi sedikit air di dalam gelas plastik tebal atau mangkuk melamin.",
      "Ketukkan sendok plastik pelan hingga berbunyi merdu.",
      "Beri jeda 3 detik dan amati apakah anak menunggu bunyi berikutnya.",
      "Bantu tangan si kecil memegang sendok untuk mengetuk bersama."
    ],
    "parentScript": [
      "\"Ting! Dengar suaranya?\"",
      "\"Suaranya jernih ya.\"",
      "\"Sekarang giliran kamu ketuk!\"",
      "\"Ting ting ting, merdu sekali.\""
    ],
    "skills": [
      "sensorik",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Ubah ketukan menjadi lebih pelan dan lembut",
      "Ganti wadah dengan mangkuk stainless yang nyaring",
      "Bernyanyi mengikuti irama ketukan"
    ],
    "variation": "Gunakan dua mangkuk dengan tinggi air berbeda untuk dua nada suara."
  },
  {
    "id": "pantulkan-cahaya-dinding",
    "title": "Pelangi di Langit Kamar",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 5,
    "energy": "calm",
    "location": "indoor",
    "materials": [
      "cermin"
    ],
    "prep": "minimal",
    "steps": [
      "Posisikan cermin kecil di dekat jendela yang terkena sinar matahari.",
      "Arahkan pantulan cahaya berkilau ke dinding atau lantai.",
      "Gerakkan pantulan cahaya perlahan ke kiri dan kanan.",
      "Tatap mata si kecil dan perhatikan pandangan matanya mengikuti cahaya."
    ],
    "parentScript": [
      "\"Lihat ada cahaya menari di dinding!\"",
      "\"Bagus sekali cahayanya berkilau.\"",
      "\"Ayo tangkap cahayanya!\"",
      "\"Wah, cahayanya melompat ke atas!\""
    ],
    "skills": [
      "sensorik",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Gunakan senter jika cahaya matahari kurang terang",
      "Dekatkan pantulan warna ke dekat telapak tangannya",
      "Mainkan sambil bersenandung pelan"
    ],
    "variation": "Pantulkan cahaya ke lantai lalu ajak bayi merangkak mendekatinya."
  },
  {
    "id": "tepuk-air-bak",
    "title": "Kecipak Air Bak Mandi",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 5,
    "energy": "active",
    "location": "indoor",
    "materials": [
      "air"
    ],
    "prep": "none",
    "steps": [
      "Saat waktu mandi di bak yang aman, dudukkan bayi dengan topangan mantap.",
      "Tepuk permukaan air perlahan menghasilkan cipratan kecil \"Cipak cipuk!\".",
      "Ajak si kecil menepukkan kedua telapak tangannya ke air.",
      "Lihat percikan air dan dengarkan bunyi tawa riangnya."
    ],
    "parentScript": [
      "\"Kecipak kecipuk airnya!\"",
      "\"Tepuk airnya pelan-pelan ya.\"",
      "\"Segar air hangatnya mandi sore.\"",
      "\"Byur! Percik airnya lucu sekali.\""
    ],
    "skills": [
      "sensorik",
      "motorik-kasar"
    ],
    "ifNotInterested": [
      "Tepuk sangat pelan agar tidak menciprat ke mata",
      "Beri mainan bebek karet mengapung di air",
      "Gunakan cangkir plastik untuk mengalirkan air ke kakinya"
    ],
    "variation": "Ajak si kecil menggerakkan kakinya menendang air di dalam bak."
  },
  {
    "id": "tebak-bunyi-kotak-rahasia",
    "title": "Tebak Bunyi Isi Kotak",
    "ageBuckets": [
      "12-18",
      "18-24"
    ],
    "durationMin": 5,
    "energy": "calm",
    "location": "indoor",
    "materials": [
      "kotak",
      "sendok"
    ],
    "prep": "minimal",
    "steps": [
      "Masukkan sendok kecil atau balok kayu ke dalam kotak kardus kecil tertutup.",
      "Kocok kotak di depan anak menghasilkan bunyi gemertak: \"Klotok klotok!\".",
      "Tanyakan dengan ekspresi penasaran: \"Ada apa ya di dalam kotak ini?\".",
      "Biarkan anak membuka tutup kotak dan menemukan isi di dalamnya."
    ],
    "parentScript": [
      "\"Dengar! Ada bunyi di dalam kotak.\"",
      "\"Kocok kotak ke atas dan ke bawah!\"",
      "\"Coba buka tutupnya sekarang.\"",
      "\"Hore! Isinya ternyata sendok kecil!\""
    ],
    "skills": [
      "sensorik",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Gunakan kotak yang transparan terlebih dahulu",
      "Biarkan anak mengocok sendiri kotaknya",
      "Masukkan camilan biskuit di dalam kotak"
    ],
    "variation": "Sediakan dua kotak dengan bunyi keras dan bunyi lembut untuk dibandingkan."
  },
  {
    "id": "sensasi-kain-hangat-sejuk",
    "title": "Usapan Handuk Hangat",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 5,
    "energy": "calm",
    "location": "indoor",
    "materials": [
      "handuk kecil",
      "air hangat"
    ],
    "prep": "minimal",
    "steps": [
      "Basahi handuk kecil dengan air hangat suam-suam kuku, peras hingga lembap.",
      "Usapkan pelan ke kedua telapak tangan anak yang sedang berbaring.",
      "Lanjutkan mengusap telapak kaki dan pipinya dengan lembut.",
      "Katakan sensasi hangat dan nyaman yang menyentuh kulitnya."
    ],
    "parentScript": [
      "\"Hangat dan nyaman di tangan.\"",
      "\"Usap-usap telapak tangannya.\"",
      "\"Sekarang ke jari kaki ya.\"",
      "\"Enak sekali rasanya tenang.\""
    ],
    "skills": [
      "sensorik",
      "sosial-emosional"
    ],
    "ifNotInterested": [
      "Gunakan handuk kering yang bersih",
      "Usapkan pada punggung tangannya saja",
      "Lakukan sebelum waktu tidur"
    ],
    "variation": "Bandingkan dengan handuk bersuhu ruang di tangan sebelahnya."
  },
  {
    "id": "raih-mainan-tengkurap",
    "title": "Meraih Mainan Berputar",
    "ageBuckets": [
      "6-9"
    ],
    "durationMin": 5,
    "energy": "active",
    "location": "indoor",
    "materials": [
      "mainan"
    ],
    "prep": "none",
    "steps": [
      "Posisikan bayi tengkurap di atas matras empuk.",
      "Letakkan mainan warna terang sekitar 20 cm di depannya.",
      "Gerakkan mainan sedikit ke kiri dan kanan untuk memicu rotasi badan.",
      "Puji dan beri pelukan hangat saat tangan berhasil menyentuh."
    ],
    "parentScript": [
      "\"Ayo raih mainannya!\"",
      "\"Sedikit lagi sampai!\"",
      "\"Hore, kena bolanya!\"",
      "\"Hebat leher dan dadanya kuat.\""
    ],
    "skills": [
      "motorik-kasar",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Letakkan ganjalan handuk gulung di bawah dada",
      "Dekatkan mainan agar lebih mudah disentuh",
      "Gunakan mainan yang ada cerminnya"
    ],
    "variation": "Ubah posisi mainan sedikit lebih tinggi dari lantai."
  },
  {
    "id": "gelinding-handuk-tumpuan",
    "title": "Guling Handuk Ajaib",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 5,
    "energy": "active",
    "location": "indoor",
    "materials": [
      "handuk"
    ],
    "prep": "minimal",
    "steps": [
      "Gulung handuk tebal memanjang menyerupai guling mini.",
      "Letakkan di lantai, lalu bantu si kecil bertumpu perut di atasnya.",
      "Dorong badan bayi maju-mundur dengan lembut agar tangan menyentuh lantai.",
      "Biarkan kaki dan tangannya aktif bergerak menopang beban."
    ],
    "parentScript": [
      "\"Maju... mundur... pintar!\"",
      "\"Tangannya bertumpu kuat ya!\"",
      "\"Lihat ke depan, ada apa itu?\"",
      "\"Bagus sekali kakinya mendorong.\""
    ],
    "skills": [
      "motorik-kasar",
      "sensorik"
    ],
    "ifNotInterested": [
      "Gunakan gulungan kain yang lebih tipis",
      "Pegang kedua ketiaknya dengan mantap",
      "Letakkan cermin di lantai tepat di hadapannya"
    ],
    "variation": "Ajak bayi menepuk lantai dari posisi tumpuan handuk."
  },
  {
    "id": "guling-bola-ke-kaki",
    "title": "Gulingkan Bola ke Kaki",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 5,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "bola"
    ],
    "prep": "none",
    "steps": [
      "Baringkan bayi telentang santai di atas alas empuk.",
      "Gulingkan bola lembut dari ujung jari kaki naik ke lututnya.",
      "Sebutkan nama bagian tubuh yang sedang dilintasi bola.",
      "Biarkan anak menendang bola ketika bola menyentuh telapak kakinya."
    ],
    "parentScript": [
      "\"Bolanya naik ke lutut!\"",
      "\"Tendang bolanya, duar!\"",
      "\"Guling lagi ke bawah.\"",
      "\"Pintar sekali tendangan kakinya.\""
    ],
    "skills": [
      "motorik-kasar",
      "sensorik"
    ],
    "ifNotInterested": [
      "Gunakan bola bertekstur bintik halus",
      "Pegang kakinya untuk membantu menendang lembut",
      "Ganti dengan gulungan kaus kaki besar"
    ],
    "variation": "Gulingkan bola dari telapak tangan sampai ke bahu anak."
  },
  {
    "id": "dorong-kursi-jalan",
    "title": "Dorong Kursi Melangkah Mantap",
    "ageBuckets": [
      "9-12",
      "12-18"
    ],
    "durationMin": 10,
    "energy": "active",
    "location": "indoor",
    "materials": [
      "kursi"
    ],
    "prep": "minimal",
    "steps": [
      "Siapkan kursi plastik kecil yang kokoh di atas lantai yang tidak licin.",
      "Bantu kedua tangan si kecil memegang sandaran kursi.",
      "Dorong kursi perlahan sambil anak melangkahkan kedua kakinya maju.",
      "Beri sorakan gembira setiap langkah kaki yang ia ambil."
    ],
    "parentScript": [
      "\"Dorong kursinya maju ke depan!\"",
      "\"Langkah kaki kiri, kanan, kiri, kanan.\"",
      "\"Hebat mandiri melangkah!\"",
      "\"Terus jalan sampai ke karpet ya!\""
    ],
    "skills": [
      "motorik-kasar",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Beri beban buku di atas dudukan kursi agar tidak terlalu cepat meluncur",
      "Pegang tangannya bersama kursi",
      "Taruh boneka di atas kursi"
    ],
    "variation": "Ganti kursi dengan kardus besar yang diisi bantal berat."
  },
  {
    "id": "merangkak-kolong-kursi",
    "title": "Terowongan Kolong Kursi",
    "ageBuckets": [
      "9-12",
      "12-18"
    ],
    "durationMin": 10,
    "energy": "active",
    "location": "indoor",
    "materials": [
      "kursi",
      "kain"
    ],
    "prep": "minimal",
    "steps": [
      "Gantungkan kain atau sprei di atas dua kursi membuat lorong terowongan.",
      "Duduk di ujung terowongan satunya sambil memanggil nama si kecil.",
      "Ajak anak merangkak menembus lorong kain yang remang dan seru.",
      "Sambut dengan pelukan hangat saat ia keluar dari ujung terowongan."
    ],
    "parentScript": [
      "\"Halo, Ibu tunggu di sini!\"",
      "\"Ayo merangkak lewat terowongan!\"",
      "\"Maju terus sedikit lagi!\"",
      "\"Cilukba! Sampai di pelukan Ibu!\""
    ],
    "skills": [
      "motorik-kasar",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Buka tirai kain lebih tinggi agar terang",
      "Letakkan bola menggelinding di dalam terowongan",
      "Merangkak bersama di samping terowongan"
    ],
    "variation": "Taruh mainan favorit di tengah terowongan untuk diambil anak."
  },
  {
    "id": "merangkak-kejar-bola",
    "title": "Merangkak Mengejar Bola",
    "ageBuckets": [
      "9-12",
      "12-18"
    ],
    "durationMin": 10,
    "energy": "active",
    "location": "indoor",
    "materials": [
      "bola"
    ],
    "prep": "none",
    "steps": [
      "Dudukkan anak di lantai luas yang bebas hambatan.",
      "Gulingkan bola pelan sejauh 1 hingga 2 meter dari depannya.",
      "Katakan \"Ayo kejar bolanya, tangkap!\" dengan riang.",
      "Dampingi saat ia merangkak cepat menjangkau bola tersebut."
    ],
    "parentScript": [
      "\"Bolanya menggelinding jauh!\"",
      "\"Kejar bolanya cepat!\"",
      "\"Tangkap bolanya pakai tangan.\"",
      "\"Hore, bolanya berhasil ditangkap!\""
    ],
    "skills": [
      "motorik-kasar",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Gulingkan bola lebih dekat (setengah meter)",
      "Gunakan bola yang berbunyi kerincing di dalamnya",
      "Merangkak bersama di samping anak"
    ],
    "variation": "Gulingkan mobil-mobilan roda besar sebagai pengganti bola."
  },
  {
    "id": "berdiri-topang-kursi",
    "title": "Berdiri Bertopang Kursi",
    "ageBuckets": [
      "9-12",
      "12-18"
    ],
    "durationMin": 5,
    "energy": "active",
    "location": "indoor",
    "materials": [
      "kursi"
    ],
    "prep": "minimal",
    "steps": [
      "Letakkan mainan favorit di atas dudukan sofa atau kursi yang stabil.",
      "Ajak si kecil berlutut di depan kursi dan memegang tepi kursi.",
      "Beri dorongan semangat agar ia mengangkat badan bertumpu ke dua kakinya.",
      "Dampingi dari belakang menjaga stabilitas pinggulnya saat berdiri tegak."
    ],
    "parentScript": [
      "\"Ayo berdiri ambil mainannya!\"",
      "\"Kakinya kuat menopang tubuh.\"",
      "\"Pegang erat kursinya ya sayang.\"",
      "\"Hebat sekali sudah bisa berdiri tinggi!\""
    ],
    "skills": [
      "motorik-kasar",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Bantu topang kedua pinggulnya dengan tanganmu",
      "Pilih mainan yang bersuara di atas kursi",
      "Lakukan di depan cermin dinding"
    ],
    "variation": "Geser mainan sedikit ke samping agar anak melatih langkah geser."
  },
  {
    "id": "jalan-jinjit-tinggi",
    "title": "Jinjit Menggapai Bintang",
    "ageBuckets": [
      "12-18",
      "18-24"
    ],
    "durationMin": 5,
    "energy": "active",
    "location": "indoor",
    "materials": [],
    "prep": "none",
    "steps": [
      "Berdiri di hadapan si kecil dengan posisi tegak seimbang.",
      "Angkat kedua tumitmu jinjit tinggi-tinggi sambil mengangkat kedua tangan ke atas.",
      "Serukan \"Tinggi sekali seperti jerapah!\".",
      "Ajak si kecil meniru berjinjit dan mengangkat tangannya menggapai ke atas."
    ],
    "parentScript": [
      "\"Jinjit kakinya tinggi-tinggi!\"",
      "\"Gapai awan di langit!\"",
      "\"Satu, dua, tiga, turun lagi.\"",
      "\"Kuat sekali otot kakinya!\""
    ],
    "skills": [
      "motorik-kasar",
      "sensorik"
    ],
    "ifNotInterested": [
      "Pegang kedua tangannya saat ia mencoba jinjit",
      "Gantungkan balon empuk sedikit di atas jangkauan tangannya",
      "Gunakan musik berirama riang"
    ],
    "variation": "Ajak anak melangkah 2 langkah pendek sambil posisi jinjit."
  },
  {
    "id": "tangga-bantal-naik",
    "title": "Menaiki Anak Tangga Bantal",
    "ageBuckets": [
      "12-18",
      "18-24"
    ],
    "durationMin": 15,
    "energy": "active",
    "location": "indoor",
    "materials": [
      "bantal"
    ],
    "prep": "minimal",
    "steps": [
      "Susun 2 bantal bertingkat seperti anak tangga pendek di atas karpet.",
      "Pegang satu tangan si kecil mendampinginya melangkah naik satu tangga.",
      "Ajak ia berdiri seimbang di atas bantal sejenak.",
      "Bimbing ia melangkah turun kembali ke lantai dengan hati-hati."
    ],
    "parentScript": [
      "\"Naik satu tangga: hap!\"",
      "\"Berdiri di atas bukit bantal.\"",
      "\"Sekarang turun pelan-pelan ya.\"",
      "\"Hore, berhasil menaiki tangga!\""
    ],
    "skills": [
      "motorik-kasar",
      "sensorik"
    ],
    "ifNotInterested": [
      "Pegang kedua tangannya saat melangkah",
      "Gunakan bantal yang padat dan tidak terlalu gembung",
      "Letakkan mainan di puncak bantal"
    ],
    "variation": "Ajak anak melompat kecil saat turun dengan kedua tangan dipegangi."
  },
  {
    "id": "lempar-bola-kertas-ember",
    "title": "Lempar Bola Kertas ke Ember",
    "ageBuckets": [
      "12-18",
      "18-24"
    ],
    "durationMin": 10,
    "energy": "active",
    "location": "indoor",
    "materials": [
      "kertas",
      "ember"
    ],
    "prep": "minimal",
    "steps": [
      "Remas 3 lembar kertas bekas menjadi bola-bola gumpalan bulat.",
      "Letakkan ember kosong berjarak 50 cm di depan si kecil.",
      "Contohkan mengayunkan tangan ke depan dan melempar bola kertas ke ember.",
      "Biarkan anak melempar gumpalan kertas dengan antusias."
    ],
    "parentScript": [
      "\"Ayunkan tanganmu ke depan!\"",
      "\"Lempar bolanya: wuuush!\"",
      "\"Masuk ke dalam ember! Hebat!\"",
      "\"Satu lagi bolanya, lempar!\""
    ],
    "skills": [
      "motorik-kasar",
      "motorik-halus"
    ],
    "ifNotInterested": [
      "Dekatkan ember hingga jarak 20 cm saja",
      "Gunakan bola plastik warna cerah",
      "Biarkan anak menjatuhkan bola langsung dari atas ember"
    ],
    "variation": "Buat target lemparan berupa kotak kardus yang digambari wajah tersenyum."
  },
  {
    "id": "tendang-bola-gawang",
    "title": "Tendang Bola ke Gawang Kursi",
    "ageBuckets": [
      "18-24"
    ],
    "durationMin": 10,
    "energy": "active",
    "location": "indoor",
    "materials": [
      "bola",
      "kursi"
    ],
    "prep": "minimal",
    "steps": [
      "Letakkan dua kursi berjarak 1 meter sebagai tiang gawang sederhana.",
      "Posisikan bola plastik di lantai sekitar 1 meter di depan gawang.",
      "Contohkan mengayunkan satu kaki dan menendang bola ke arah gawang.",
      "Sorakkan \"Gooool!\" saat bola meluncur melewati kedua kursi."
    ],
    "parentScript": [
      "\"Tendang bolanya yang kuat: duar!\"",
      "\"Arahkan ke tengah gawang ya!\"",
      "\"Gooool! Masuk bolanya hebat!\"",
      "\"Lari ambil bolanya lagi yuk!\""
    ],
    "skills": [
      "motorik-kasar",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Perlebar jarak kedua kursi gawang",
      "Gunakan bola berukuran besar yang ringan",
      "Dekatkan posisi bola ke gawang"
    ],
    "variation": "Gunakan kardus bekas sebagai penjaga gawang yang harus ditabrak bola."
  },
  {
    "id": "lompat-kodok-dua-kaki",
    "title": "Lompat Kodok Dua Kaki",
    "ageBuckets": [
      "18-24"
    ],
    "durationMin": 5,
    "energy": "active",
    "location": "indoor",
    "materials": [],
    "prep": "none",
    "steps": [
      "Berdiri di atas karpet empuk bersama si kecil.",
      "Tekuk lutut sedikit dan ayunkan kedua tangan ke belakang.",
      "Lompat kecil bersama-sama mendarat dengan dua kaki sambil berseru \"Hap!\".",
      "Puji setiap usaha anak saat kedua kakinya berhasil terangkat dari lantai."
    ],
    "parentScript": [
      "\"Tekuk lututnya seperti kodok!\"",
      "\"Satu... dua... tiga... lompat! Hap!\"",
      "\"Mendarat dengan dua kaki ya.\"",
      "\"Hebat tinggi sekali lompatannya!\""
    ],
    "skills": [
      "motorik-kasar",
      "sensorik"
    ],
    "ifNotInterested": [
      "Pegang kedua tangannya saat melompat bersama",
      "Lompat di atas kasur busa yang membal",
      "Cukup ajak jinjit dan menghentak lantai dulu"
    ],
    "variation": "Tempelkan gambar daun di lantai sebagai titik sasaran lompatan."
  },
  {
    "id": "jalan-langkahi-bantal",
    "title": "Melangkah Melewati Bantal",
    "ageBuckets": [
      "12-18",
      "18-24"
    ],
    "durationMin": 10,
    "energy": "active",
    "location": "indoor",
    "materials": [
      "bantal"
    ],
    "prep": "minimal",
    "steps": [
      "Letakkan 2 bantal pipih berjajar di lantai berjarak 30 sentimeter.",
      "Pegang satu tangan si kecil mendampinginya berjalan melangkah.",
      "Ajak anak mengangkat satu kakinya tinggi melewati bantal tanpa menginjaknya.",
      "Beri sorak gembira saat kakinya berhasil mendarat di karpet bersih."
    ],
    "parentScript": [
      "\"Angkat kakinya tinggi: hap!\"",
      "\"Langkahi bantal yang empuk.\"",
      "\"Satu kaki lagi melangkah maju.\"",
      "\"Hebat keseimbangan kakimu kokoh!\""
    ],
    "skills": [
      "motorik-kasar",
      "sensorik"
    ],
    "ifNotInterested": [
      "Gunakan guling tipis atau tali rafia yang rata di lantai",
      "Pegang kedua tangannya erat",
      "Letakkan mainan di seberang bantal sebagai hadiah"
    ],
    "variation": "Ajak anak melangkah mundur melewati bantal dengan pendampingan penuh."
  },
  {
    "id": "merayap-kura-kura",
    "title": "Merayap Seperti Kura-Kura",
    "ageBuckets": [
      "12-18",
      "18-24"
    ],
    "durationMin": 5,
    "energy": "active",
    "location": "indoor",
    "materials": [
      "bantal"
    ],
    "prep": "none",
    "steps": [
      "Letakkan bantal kecil di atas punggung anak sebagai cangkang kura-kura.",
      "Contohkan merangkak lambat sambil berkata \"Kura-kura jalan pelan\".",
      "Ajak anak merangkak perlahan menjaga agar bantal di punggungnya tidak jatuh.",
      "Tersenyum dan tertawa bersama saat cangkangnya meluncur jatuh."
    ],
    "parentScript": [
      "\"Jalan pelan seperti kura-kura.\"",
      "\"Jaga cangkang bantal di punggungmu ya.\"",
      "\"Pelan-pelan... jangan sampai jatuh!\"",
      "\"Bruuk! Jatuh cangkangnya, pasang lagi yuk!\""
    ],
    "skills": [
      "motorik-kasar",
      "sensorik"
    ],
    "ifNotInterested": [
      "Merangkak bebas tanpa bantal di punggung",
      "Tirukan suara hewan lain seperti kucing atau sapi",
      "Ikuti anak dari belakang"
    ],
    "variation": "Ubah menjadi jalan cepat seperti kelinci melompat."
  },
  {
    "id": "meniti-jembatan-kardus",
    "title": "Meniti Jembatan Kardus",
    "ageBuckets": [
      "18-24"
    ],
    "durationMin": 15,
    "energy": "active",
    "location": "indoor",
    "materials": [
      "kardus"
    ],
    "prep": "minimal",
    "steps": [
      "Buka kardus bekas pipih dan letakkan memanjang di lantai karpet.",
      "Ajak anak berjalan meniti permukaan kardus tanpa melangkah keluar ke lantai.",
      "Perhatikan bagaimana anak mengontrol keseimbangan tapak kakinya di atas kardus.",
      "Beri pelukan dan sorakan saat anak tiba di ujung jembatan kardus."
    ],
    "parentScript": [
      "\"Ayo meniti jembatan kardus!\"",
      "\"Jangan jatuh ke lantai ya.\"",
      "\"Langkah hati-hati: satu, dua, sampai!\"",
      "\"Hebat kakinya seimbang melangkah!\""
    ],
    "skills": [
      "motorik-kasar",
      "sensorik"
    ],
    "ifNotInterested": [
      "Pegang satu tangannya saat berjalan",
      "Buat jembatan kardus lebih lebar",
      "Letakkan gambar bintang di ujung kardus untuk diambil"
    ],
    "variation": "Buat dua lembar kardus berjajar seperti pulau yang harus dilompati."
  },
  {
    "id": "langkah-mundur-kereta",
    "title": "Langkah Mundur Kereta Api",
    "ageBuckets": [
      "18-24"
    ],
    "durationMin": 5,
    "energy": "active",
    "location": "indoor",
    "materials": [],
    "prep": "none",
    "steps": [
      "Berdiri berhadapan sambil memegang kedua tangan si kecil.",
      "Ajak anak melangkah mundur perlahan satu demi satu.",
      "Tirukan bunyi rem kereta api: \"Cesss... mundur pelan-pelan!\".",
      "Lepaskan satu tangan saat anak mulai percaya diri menjaga keseimbangannya."
    ],
    "parentScript": [
      "\"Kereta apinya mau jalan mundur!\"",
      "\"Langkah ke belakang: satu, dua, tiga.\"",
      "\"Hati-hati lihat jalannya ya.\"",
      "\"Bagus sekali seimbang badannya!\""
    ],
    "skills": [
      "motorik-kasar",
      "sensorik"
    ],
    "ifNotInterested": [
      "Pegang kedua tangannya erat di dekat pinggangnya",
      "Mundur sambil menarik boneka favorit di depannya",
      "Lakukan di karpet yang sangat luas"
    ],
    "variation": "Berjalan menyamping seperti kepiting di pantai."
  },
  {
    "id": "lepas-stiker-tangan",
    "title": "Lepas Stiker di Tangan",
    "ageBuckets": [
      "9-12",
      "12-18"
    ],
    "durationMin": 5,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "selotip kertas"
    ],
    "prep": "none",
    "steps": [
      "Tempelkan potongan kecil selotip kertas di punggung tangan anak.",
      "Tunjukkan selotip itu dan biarkan ia menyadarinya.",
      "Biarkan si kecil menggunakan jempol dan telunjuk untuk mengorek dan mencabutnya.",
      "Puji usahanya saat selotip berhasil terlepas."
    ],
    "parentScript": [
      "\"Eh, ada apa menempel di tangan?\"",
      "\"Coba kupas pakai jarimu!\"",
      "\"Kupasss... lepas deh!\"",
      "\"Hebat jempol dan telunjuknya!\""
    ],
    "skills": [
      "motorik-halus",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Tempelkan di paha atau meja di depannya",
      "Biarkan ujung selotip agak terlipat agar mudah dipegang",
      "Tempel di punggung tangan orang tua untuk dicabut anak"
    ],
    "variation": "Tempelkan stiker di cermin agar anak mencabutnya dari pantulan cermin."
  },
  {
    "id": "donat-kaos-kaki-keranjang",
    "title": "Donat Kaus Kaki ke Keranjang",
    "ageBuckets": [
      "9-12",
      "12-18"
    ],
    "durationMin": 15,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "kaus kaki",
      "keranjang"
    ],
    "prep": "none",
    "steps": [
      "Gulung 3 pasang kaus kaki bersih membentuk bola donat bulat.",
      "Letakkan keranjang cucian atau kotak kardus dekat anak.",
      "Contohkan menjatuhkan bola kaus kaki ke dalam keranjang: \"Plung!\".",
      "Berikan satu gulungan ke tangan si kecil untuk dijatuhkan."
    ],
    "parentScript": [
      "\"Masukkan bola kaus kaki!\"",
      "\"Plung! Masuk satu.\"",
      "\"Ambil yang warna biru yuk.\"",
      "\"Pintar sekali memasukkannya.\""
    ],
    "skills": [
      "motorik-halus",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Dekatkan keranjang hingga menempel di kakinya",
      "Gunakan kaus kaki berwarna kontras mencolok",
      "Jatuhkan kaus kaki ke lantai untuk bunyi empuk"
    ],
    "variation": "Tumpahkan isi keranjang bersama-sama lalu ulangi mengisinya."
  },
  {
    "id": "ketuk-dua-balok-kayu",
    "title": "Ketukan Dua Balok Kayu",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 5,
    "energy": "active",
    "location": "indoor",
    "materials": [
      "balok"
    ],
    "prep": "none",
    "steps": [
      "Berikan satu balok kayu atau dua tutup toples ke masing-masing tangan anak.",
      "Pegang kedua tangannya dan pertemukan keduanya di tengah dada: \"Klak!\".",
      "Lepaskan tanganmu dan dorong ia mempertemukan kedua benda sendiri.",
      "Beri pujian setiap kali kedua benda berhasil beradu menimbulkan suara."
    ],
    "parentScript": [
      "\"Klak, klak, klak bunyinya!\"",
      "\"Ayo pertemukan dua tangan di tengah.\"",
      "\"Sekali lagi ketuk yang keras!\"",
      "\"Hebat koordinasi dua tangannya!\""
    ],
    "skills": [
      "motorik-halus",
      "sensorik"
    ],
    "ifNotInterested": [
      "Gunakan sendok plastik yang lebih ringan",
      "Contohkan di depan wajahnya dengan ekspresi seru",
      "Ketuk mengikuti irama lagu anak"
    ],
    "variation": "Ganti balok dengan dua tutup panci kecil untuk suara lebih nyaring."
  },
  {
    "id": "jumput-biskuit-jari",
    "title": "Jumput Biskuit Jari Cantik",
    "ageBuckets": [
      "9-12",
      "12-18"
    ],
    "durationMin": 10,
    "energy": "calm",
    "location": "indoor",
    "materials": [
      "biskuit"
    ],
    "prep": "minimal",
    "steps": [
      "Letakkan beberapa potongan biskuit bayi lunak di piring datar.",
      "Contohkan mengambil satu butir hanya menggunakan ujung jempol dan telunjuk.",
      "Biarkan si kecil melatih jepitan dua jarinya untuk menjumput makanan.",
      "Biarkan ia memasukkan makanan ke mulutnya secara mandiri."
    ],
    "parentScript": [
      "\"Jepit pakai dua jari kecilmu.\"",
      "\"Jempol dan telunjuk bertemu!\"",
      "\"Nyam nyam, enak biskuitnya.\"",
      "\"Hebat bisa makan sendiri!\""
    ],
    "skills": [
      "motorik-halus",
      "sensorik"
    ],
    "ifNotInterested": [
      "Gunakan potongan buah lunak seperti alpukat atau pisang",
      "Letakkan potongan di atas piring warna kontras",
      "Bantu arahkan tangannya"
    ],
    "variation": "Letakkan butiran di cetakan es batu agar butuh presisi lebih tinggi."
  },
  {
    "id": "menara-tiga-balok",
    "title": "Menara Tiga Balok",
    "ageBuckets": [
      "12-18",
      "18-24"
    ],
    "durationMin": 10,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "balok"
    ],
    "prep": "none",
    "steps": [
      "Letakkan satu balok datar di lantai sebagai fondasi kokoh.",
      "Contohkan menaruh balok kedua tepat di atas balok pertama dengan hati-hati.",
      "Berikan balok ketiga ke tangan anak dan arahkan menaruhnya di puncak.",
      "Katakan \"Hore, menaranya tinggi!\" saat balok seimbang berdiri."
    ],
    "parentScript": [
      "\"Taruh satu di atas.\"",
      "\"Pelan-pelan jangan sampai jatuh.\"",
      "\"Tiga balok bersusun rapi!\"",
      "\"Bisa kamu runtuhkan sekarang?\""
    ],
    "skills": [
      "motorik-halus",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Gunakan kotak sabun bekas yang lebih besar dan ringan",
      "Biarkan anak meruntuhkan menara yang kamu buat terlebih dahulu",
      "Ganti dengan spons kering"
    ],
    "variation": "Tantang anak menumpuk hingga 4 sampai 5 balok berturut-turut."
  },
  {
    "id": "goresan-krayon-pertama",
    "title": "Goresan Krayon Pertama",
    "ageBuckets": [
      "12-18",
      "18-24"
    ],
    "durationMin": 15,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "kertas",
      "krayon"
    ],
    "prep": "minimal",
    "steps": [
      "Rekatkan selembar kertas besar di lantai dengan selotip agar tidak bergeser.",
      "Berikan satu krayon tebal ramah anak yang mudah digenggam tangan.",
      "Contohkan membuat garis atau titik di atas kertas: \"Coret coret!\".",
      "Biarkan anak menggerakkan tangannya bebas membuat coretan warna."
    ],
    "parentScript": [
      "\"Lihat ada warna merah di kertas!\"",
      "\"Goreskan krayonnya: sret sret!\"",
      "\"Gambar apa ini sayang?\"",
      "\"Bagus sekali hasil karya pertamamu!\""
    ],
    "skills": [
      "motorik-halus",
      "sensorik"
    ],
    "ifNotInterested": [
      "Tempelkan kertas di dinding sejajar tinggi bahunya",
      "Gunakan krayon warna favoritnya",
      "Pegang tangannya menggoreskan garis pertama"
    ],
    "variation": "Gunakan kertas kardus cokelat bekas yang bertekstur kasar."
  },
  {
    "id": "latihan-cangkir-gagang",
    "title": "Latihan Cangkir Dua Gagang",
    "ageBuckets": [
      "12-18",
      "18-24"
    ],
    "durationMin": 5,
    "energy": "calm",
    "location": "indoor",
    "materials": [
      "cangkir",
      "air"
    ],
    "prep": "minimal",
    "steps": [
      "Isi sedikit air minum di dalam cangkir plastik bergagang dua.",
      "Bimbing kedua tangan kecilnya memegang gagang kanan dan kiri.",
      "Arahkan cangkir ke mulut pelan-pelan untuk meneguk air sedikit.",
      "Biarkan ia menurunkan cangkir kembali ke meja dengan seimbang."
    ],
    "parentScript": [
      "\"Pegang gagangnya pakai dua tangan ya.\"",
      "\"Angkat pelan ke mulut: glek glek glek.\"",
      "\"Taruh lagi di meja dengan hati-hati.\"",
      "\"Hebat sudah pintar minum sendiri!\""
    ],
    "skills": [
      "motorik-halus",
      "sosial-emosional"
    ],
    "ifNotInterested": [
      "Gunakan cangkir kosong tanpa air dulu untuk bermain pura-pura",
      "Isi dengan sedikit jus buah kesukaannya",
      "Bantu menyangga bagian bawah cangkir"
    ],
    "variation": "Coba dengan cangkir tanpa gagang yang berdiameter pas di genggamannya."
  },
  {
    "id": "tarik-resleting-pouch",
    "title": "Tarik Resleting Tas",
    "ageBuckets": [
      "12-18",
      "18-24"
    ],
    "durationMin": 5,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "tas pouch"
    ],
    "prep": "none",
    "steps": [
      "Siapkan tas dompet atau pouch kecil dengan resleting berukuran besar.",
      "Pasang pita di kepala resleting agar mudah digenggam.",
      "Tunjukkan cara menarik resleting ke kiri dan ke kanan: \"Sreeet!\".",
      "Biarkan si kecil melatih kekuatan jarinya membuka dan menutup resleting."
    ],
    "parentScript": [
      "\"Tarik resletingnya: sreeet!\"",
      "\"Buka dompetnya ada apa di dalam?\"",
      "\"Tutup lagi rapat-rapat ya.\"",
      "\"Jari-jarinya pintar menarik!\""
    ],
    "skills": [
      "motorik-halus",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Isi pouch dengan mainan kecil yang ia sukai",
      "Pegang bagian tepi kain dompet saat anak menarik resleting",
      "Gunakan resleting jaket besar"
    ],
    "variation": "Sembunyikan biskuit di dalam pouch untuk dibuka dan diambil sendiri."
  },
  {
    "id": "tuang-air-antar-gelas",
    "title": "Menuang Air Cangkir Plastik",
    "ageBuckets": [
      "12-18",
      "18-24"
    ],
    "durationMin": 10,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "gelas plastik",
      "air"
    ],
    "prep": "minimal",
    "steps": [
      "Duduk bersama di teras atau kamar mandi dengan nampan beralas handuk.",
      "Berikan dua cangkir plastik, satu berisi air sedikit saja.",
      "Contohkan memiringkan cangkir dan menuang air ke cangkir kosong: \"Koclak!\".",
      "Biarkan anak berlatih menuang air bolak-balik antar cangkir."
    ],
    "parentScript": [
      "\"Tuang airnya: currr!\"",
      "\"Pindah ke cangkir yang ini.\"",
      "\"Hati-hati jangan sampai tumpah banyak.\"",
      "\"Bagus sekali kontrol tangannya.\""
    ],
    "skills": [
      "motorik-halus",
      "sensorik"
    ],
    "ifNotInterested": [
      "Gunakan butiran beras jika takut basah",
      "Beri pewarna air agar warnanya menarik dilihat",
      "Gunakan cangkir bergagang"
    ],
    "variation": "Gunakan corong mini sebagai perantara aliran air."
  },
  {
    "id": "kupas-pisang-manis",
    "title": "Kupas Kulit Pisang Manis",
    "ageBuckets": [
      "12-18",
      "18-24"
    ],
    "durationMin": 5,
    "energy": "calm",
    "location": "indoor",
    "materials": [
      "pisang"
    ],
    "prep": "minimal",
    "steps": [
      "Kupas sedikit ujung atas kulit pisang matang sekitar 2 sentimeter.",
      "Berikan pisang ke tangan anak dan tunjukkan helai kulit yang terbuka.",
      "Ajak anak menarik helai kulit pisang ke bawah sampai buahnya terlihat.",
      "Biarkan ia menikmati gigitan pertama pisang yang ia kupas sendiri."
    ],
    "parentScript": [
      "\"Tarik kulit pisangnya ke bawah!\"",
      "\"Sret! Terbuka buah pisangnya.\"",
      "\"Wanginya manis sekali ya.\"",
      "\"Makan pisang buatan sendiri nyam nyam!\""
    ],
    "skills": [
      "motorik-halus",
      "sosial-emosional"
    ],
    "ifNotInterested": [
      "Kupas separuh kulitnya terlebih dahulu",
      "Gunakan buah jeruk manis yang kulitnya sudah dikupas sebagian",
      "Lakukan saat waktu camilan pagi"
    ],
    "variation": "Ajak anak mematahkan pisang menjadi dua bagian dengan tangannya."
  },
  {
    "id": "meronce-cincin-kardus",
    "title": "Meronce Cincin Kardus",
    "ageBuckets": [
      "18-24"
    ],
    "durationMin": 15,
    "energy": "calm",
    "location": "indoor",
    "materials": [
      "kardus",
      "tali"
    ],
    "prep": "minimal",
    "steps": [
      "Potong gulungan karton tisu toilet menjadi cincin-cincin selebar 2 cm.",
      "Siapkan tali tebal atau sendok kayu panjang sebagai tiang tusukan.",
      "Tunjukkan cara memasukkan cincin karton ke dalam tali atau stik.",
      "Biarkan anak memasukkan satu per satu cincin hingga tersusun berbaris."
    ],
    "parentScript": [
      "\"Masukkan cincinnya ke dalam tali.\"",
      "\"Tusuk dari lubang tengahnya ya.\"",
      "\"Pluk! Meluncur ke bawah.\"",
      "\"Hebat sabar dan teliti sekali!\""
    ],
    "skills": [
      "motorik-halus",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Gunakan gelang karet besar yang lentur",
      "Gunakan tiang tegak seperti botol sempit",
      "Warnai cincin karton dengan warna cerah"
    ],
    "variation": "Gunakan gelang kain atau donat donat mainan plastik."
  },
  {
    "id": "jepitkan-jemuran-baskom",
    "title": "Jepitkan Penjepit ke Baskom",
    "ageBuckets": [
      "18-24"
    ],
    "durationMin": 15,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "jepitan jemuran",
      "baskom"
    ],
    "prep": "none",
    "steps": [
      "Siapkan mangkuk plastik tebal dan beberapa jepit jemuran plastik yang empuk.",
      "Contohkan menekan ujung penjepit dengan jempol dan telunjuk agar mulutnya terbuka.",
      "Jepitkan ke bibir tepi mangkuk plastik: \"Klek!\".",
      "Biarkan anak melatih kekuatan otot jemarinya membuka jepit jemuran."
    ],
    "parentScript": [
      "\"Pencet ujungnya biar mulutnya mangap!\"",
      "\"Jepit di pinggir mangkuk ya.\"",
      "\"Klek! Menempel kuat jepitannya.\"",
      "\"Bagus sekali jempol dan telunjukmu bertenaga!\""
    ],
    "skills": [
      "motorik-halus",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Bantu anak mencabut penjepit yang sudah terpasang",
      "Gunakan penjepit kertas yang sangat enteng",
      "Jepitkan ke baju boneka"
    ],
    "variation": "Pasangkan penjepit sesuai warna yang serasi dengan wadahnya."
  },
  {
    "id": "susun-tutup-galon",
    "title": "Menara Tutup Galon",
    "ageBuckets": [
      "12-18",
      "18-24"
    ],
    "durationMin": 10,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "tutup botol"
    ],
    "prep": "none",
    "steps": [
      "Kumpulkan 4-5 tutup galon atau toples plastik lebar yang bersih.",
      "Contohkan menumpuk tutup satu di atas yang lain menjadi menara mini.",
      "Beri giliran pada anak untuk menaruh tutup berikutnya di puncak.",
      "Beri tepuk tangan saat menara berhasil berdiri seimbang."
    ],
    "parentScript": [
      "\"Taruh tutupnya di atas.\"",
      "\"Seimbangkan pelan-pelan ya.\"",
      "\"Satu, dua, tiga, tinggi menaranya!\"",
      "\"Bagus sekali konsentrasi matamu!\""
    ],
    "skills": [
      "motorik-halus",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Gunakan tutup dengan diameter sangat besar dulu",
      "Biarkan anak meruntuhkan menara yang kamu buat",
      "Gulingkan tutup botol di lantai"
    ],
    "variation": "Susun tutup botol berderet memanjang membentuk ulat bulu."
  },
  {
    "id": "sedotan-masuk-gelas",
    "title": "Sedotan Masuk Lubang Tutup",
    "ageBuckets": [
      "12-18",
      "18-24"
    ],
    "durationMin": 10,
    "energy": "calm",
    "location": "indoor",
    "materials": [
      "gelas plastik",
      "sedotan"
    ],
    "prep": "minimal",
    "steps": [
      "Siapkan gelas plastik bertutup yang memiliki lubang sedotan di tengahnya.",
      "Berikan beberapa sedotan ramah anak yang dipotong separuh.",
      "Tunjukkan cara membidikkan ujung sedotan tepat ke dalam lubang gelas.",
      "Biarkan anak melatih ketelitian matanya memasukkan sedotan satu per satu."
    ],
    "parentScript": [
      "\"Bidik lubang kecilnya ya.\"",
      "\"Dorong sedotannya ke dalam: sret!\"",
      "\"Pluk! Jatuh ke dasar gelas.\"",
      "\"Pintar sekali fokus membidik lubang!\""
    ],
    "skills": [
      "motorik-halus",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Buat lubang lebih besar di tutup plastik",
      "Gunakan stik es krim yang pipih",
      "Kocok gelas agar sedotan berbunyi di dalam"
    ],
    "variation": "Buka tutup gelas bersama untuk mengeluarkan kembali semua sedotannya."
  },
  {
    "id": "buka-toples-plastik",
    "title": "Buka Toples Plastik",
    "ageBuckets": [
      "9-12",
      "12-18"
    ],
    "durationMin": 10,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "toples plastik"
    ],
    "prep": "none",
    "steps": [
      "Siapkan toples plastik dengan tutup tekan yang tidak terkunci kencang.",
      "Masukkan mainan kecil di dalamnya lalu tutup longgar.",
      "Tunjukkan cara mencungkil atau mengangkat tutup toples.",
      "Biarkan si kecil berusaha membuka tutup untuk meraih isinya."
    ],
    "parentScript": [
      "\"Ada apa di dalam toples?\"",
      "\"Coba buka tutupnya yuk!\"",
      "\"Tarik ke atas: pop!\"",
      "\"Bagus sekali jemarinya kuat!\""
    ],
    "skills": [
      "motorik-halus",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Biarkan toples dalam posisi setengah terbuka",
      "Gunakan toples bening agar isinya terlihat jelas",
      "Kocok toples agar menghasilkan bunyi"
    ],
    "variation": "Ajak anak mencoba menutup kembali toples dengan menekannya."
  },
  {
    "id": "lambaian-tangan-dadah",
    "title": "Lambaian Tangan Dadah",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 5,
    "energy": "chill",
    "location": "indoor",
    "materials": [],
    "prep": "none",
    "steps": [
      "Duduk berhadapan dengan si kecil dalam jarak dekat.",
      "Lambaikan tanganmu perlahan sambil tersenyum riang.",
      "Ucapkan \"Da-dah! Sampai jumpa!\" dengan intonasi ramah.",
      "Bantu gerakkan tangannya melambai dan beri tepuk tangan."
    ],
    "parentScript": [
      "\"Dadah boneka kelinci!\"",
      "\"Dadah Ayah mau kerja.\"",
      "\"Lambaikan tanganmu: da-dah!\"",
      "\"Pintar sekali bisa melambai!\""
    ],
    "skills": [
      "sosial-emosional",
      "bahasa"
    ],
    "ifNotInterested": [
      "Lakukan di depan cermin bersama",
      "Gunakan boneka tangan yang melambai ke arahnya",
      "Lambaikan kedua tangan bersama-sama"
    ],
    "variation": "Gabungkan dengan gestur tos telapak tangan."
  },
  {
    "id": "buka-halaman-buku-tebal",
    "title": "Buka Halaman Buku Tebal",
    "ageBuckets": [
      "9-12",
      "12-18",
      "18-24"
    ],
    "durationMin": 5,
    "energy": "calm",
    "location": "indoor",
    "materials": [
      "buku"
    ],
    "prep": "none",
    "steps": [
      "Pangku si kecil dan buka buku tebal bergambar besar.",
      "Buka satu halaman sedikit dan biarkan anak membalik halaman berikutnya.",
      "Tunjuk gambar hewan atau benda sambil menyebut namanya jelas.",
      "Biarkan anak menepuk atau menunjuk gambar yang ia suka."
    ],
    "parentScript": [
      "\"Buka halamannya, sret!\"",
      "\"Lihat ada gambar kucing tidur.\"",
      "\"Mana meongnya? Ini dia!\"",
      "\"Pintar membalik halaman buku.\""
    ],
    "skills": [
      "bahasa",
      "motorik-halus"
    ],
    "ifNotInterested": [
      "Pilih buku dengan warna sangat terang dan kontras",
      "Tirukan suara hewan yang ada di gambar buku",
      "Biarkan anak memegang buku sendiri sebisanya"
    ],
    "variation": "Gunakan buku dengan fitur raba tekstur."
  },
  {
    "id": "tarik-mainan-bertali",
    "title": "Tarik Mainan Bertali",
    "ageBuckets": [
      "9-12",
      "12-18"
    ],
    "durationMin": 5,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "tali",
      "mainan"
    ],
    "prep": "minimal",
    "steps": [
      "Ikat tali pendek aman pada mobil-mobilan atau balok.",
      "Letakkan mainan agak jauh, tetapi ulurkan ujung tali ke tangan anak.",
      "Tunjukkan bahwa menarik tali akan membuat mainan ikut mendekat.",
      "Biarkan anak mencoba menarik tali dengan tangannya sendiri."
    ],
    "parentScript": [
      "\"Tarik talinya pelan-pelan.\"",
      "\"Mobilnya jalan mendekat, lihat!\"",
      "\"Hore, mainannya sampai di tangan!\"",
      "\"Hebat tahu cara mengambilnya.\""
    ],
    "skills": [
      "sebab-akibat",
      "motorik-halus"
    ],
    "ifNotInterested": [
      "Gunakan tali dengan warna mencolok",
      "Tarik bersama-sama tangan si kecil",
      "Pakai mainan favorit yang paling disukai"
    ],
    "variation": "Gunakan dua tali dengan mainan berbeda di ujungnya."
  },
  {
    "id": "susun-kotak-makanan-plastik",
    "title": "Susun Kotak Makanan Plastik",
    "ageBuckets": [
      "9-12",
      "12-18"
    ],
    "durationMin": 15,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "kotak makanan"
    ],
    "prep": "none",
    "steps": [
      "Sediakan 3 wadah makanan plastik dengan ukuran bertingkat.",
      "Tunjukkan cara memasukkan wadah kecil ke dalam wadah yang lebih besar.",
      "Keluarkan kembali dan biarkan si kecil mencoba menumpuk atau memasukkannya.",
      "Beri pujian saat ia berhasil memasukkan salah satu wadah."
    ],
    "parentScript": [
      "\"Wadah kecil masuk ke wadah besar.\"",
      "\"Muat di dalam kotak!\"",
      "\"Bisa keluarkan lagi?\"",
      "\"Pintar sekali memasukkannya.\""
    ],
    "skills": [
      "sebab-akibat",
      "motorik-halus"
    ],
    "ifNotInterested": [
      "Mulai dari 2 wadah saja dulu",
      "Jadikan wadah sebagai drum ketukan",
      "Simpan biskuit kecil di wadah terdalam"
    ],
    "variation": "Balik wadah dan susun ke atas membentuk menara piramida."
  },
  {
    "id": "putar-tutup-panci",
    "title": "Gemerincing Tutup Panci",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 5,
    "energy": "active",
    "location": "indoor",
    "materials": [
      "tutup panci"
    ],
    "prep": "none",
    "steps": [
      "Berikan tutup panci kecil yang memiliki pegangan bulat di tengahnya.",
      "Posisikan tutup di lantai ubin dan putar pelan seperti gasing.",
      "Biarkan tutup panci bergoyang dan berbunyi gemerincing hingga berhenti.",
      "Ajak anak memegang pegangannya dan mencoba memutarnya sendiri."
    ],
    "parentScript": [
      "\"Putar tutup pancinya: sreeet!\"",
      "\"Dengar bunyinya ramai sekali!\"",
      "\"Goyang-goyang lalu berhenti.\"",
      "\"Sekarang kamu coba putar ya.\""
    ],
    "skills": [
      "motorik-halus",
      "sensorik"
    ],
    "ifNotInterested": [
      "Gunakan tutup toples plastik yang lebih hening",
      "Ketukkan jari di atas tutup panci",
      "Dudukkan anak lebih dekat"
    ],
    "variation": "Gunakan dua tutup panci dan adu perlahan kedua permukaannya."
  },
  {
    "id": "cilukba-balik-pintu",
    "title": "Cilukba Balik Pintu Kamar",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 5,
    "energy": "chill",
    "location": "indoor",
    "materials": [],
    "prep": "none",
    "steps": [
      "Berdirilah di balik kusen pintu yang aman dan terbuka lebar.",
      "Sembunyikan kepalamu, lalu munculkan kembali sambil berseru \"Ciluk... baa!\".",
      "Lihat tawa anak yang sedang duduk atau berdiri memperhatikanmu.",
      "Ulangi dengan jeda beberapa detik membiarkan ia menanti kemunculanmu."
    ],
    "parentScript": [
      "\"Ibu hilang ke mana ya?\"",
      "\"Ciluk... baa! Ada Ibu di sini!\"",
      "\"Tersenyum lebar anak pintar.\"",
      "\"Coba panggil Ibu: Ibuuu!\""
    ],
    "skills": [
      "sosial-emosional",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Gunakan boneka yang muncul dari balik pintu",
      "Keluarkan suara tawa sebelum memunculkan kepala",
      "Dekatkan jarak berdiri"
    ],
    "variation": "Biarkan anak yang bersembunyi di balik gorden dan kamu yang mencarinya."
  },
  {
    "id": "menyisir-rambut-boneka",
    "title": "Menyisir Rambut Boneka",
    "ageBuckets": [
      "12-18",
      "18-24"
    ],
    "durationMin": 5,
    "energy": "calm",
    "location": "indoor",
    "materials": [
      "sisir",
      "boneka"
    ],
    "prep": "none",
    "steps": [
      "Dudukkan boneka beruang atau boneka kain di samping si kecil.",
      "Berikan sisir plastik tumpul ke tangannya.",
      "Tunjukkan cara menyisir kepala boneka sambil berkata \"Rapikan rambutnya ya\".",
      "Ajak anak menyisir rambutnya sendiri atau rambut Ibu secara bergantian."
    ],
    "parentScript": [
      "\"Sisir rambut boneka biar rapi.\"",
      "\"Sret sret, cantik sekali bonekanya.\"",
      "\"Sekarang sisir rambut kamu yuk!\"",
      "\"Sayang bonekanya ya.\""
    ],
    "skills": [
      "sosial-emosional",
      "motorik-halus"
    ],
    "ifNotInterested": [
      "Gunakan kain lap untuk mengusap muka boneka",
      "Sisir rambut Ibu dulu agar anak meniru",
      "Beri boneka pakaian mini"
    ],
    "variation": "Beri sendok mainan untuk pura-pura menyuapi boneka makan."
  },
  {
    "id": "pasang-tutup-wadah-cocok",
    "title": "Pasangkan Tutup Wadah",
    "ageBuckets": [
      "12-18",
      "18-24"
    ],
    "durationMin": 10,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "toples plastik"
    ],
    "prep": "none",
    "steps": [
      "Siapkan dua toples plastik dengan ukuran berbeda (satu bulat, satu kotak).",
      "Lepaskan kedua tutupnya dan letakkan berdampingan di lantai.",
      "Minta anak memasangkan tutup yang cocok ke wadahnya masing-masing.",
      "Biarkan ia mencoba dan memutar tutup hingga pas posisinya."
    ],
    "parentScript": [
      "\"Tutup yang ini pasnya di mana ya?\"",
      "\"Coba pasang di toples bulat.\"",
      "\"Klek! Cocok sekali pasangannya.\"",
      "\"Pintar menyelesaikan teka-teki!\""
    ],
    "skills": [
      "sebab-akibat",
      "motorik-halus"
    ],
    "ifNotInterested": [
      "Mulai dengan wadah yang bentuk dan ukurannya sangat berbeda jauh",
      "Bantu putar tutupnya setengah jalan",
      "Tepuk tangan saat tutup berhasil dipasang"
    ],
    "variation": "Tambahkan wadah ketiga untuk tingkat kesulitan yang lebih menantang."
  },
  {
    "id": "cari-boneka-bersembunyi",
    "title": "Mencari Boneka Bersembunyi",
    "ageBuckets": [
      "12-18",
      "18-24"
    ],
    "durationMin": 10,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "boneka",
      "bantal"
    ],
    "prep": "minimal",
    "steps": [
      "Dudukkan anak sejenak, lalu taruh boneka favorit di balik bantal sofa.",
      "Pastikan sebagian telinga atau kaki boneka masih sedikit menyembul terlihat.",
      "Tanyakan \"Di mana Beruang bersembunyi ya? Ayo cari!\".",
      "Ajak anak berjalan mendekati sofa dan mengambil boneka tersebut."
    ],
    "parentScript": [
      "\"Beruangnya sembunyi di mana ya?\"",
      "\"Itu ada kakinya menyembul sedikit!\"",
      "\"Buka bantalnya cepat!\"",
      "\"Ketemu! Hore, peluk Beruangnya!\""
    ],
    "skills": [
      "sebab-akibat",
      "motorik-kasar"
    ],
    "ifNotInterested": [
      "Sembunyikan di tempat yang lebih mudah dilihat",
      "Panggil suara boneka dari balik bantal",
      "Cari bersama sambil memegang tangannya"
    ],
    "variation": "Sembunyikan boneka sepenuhnya di bawah selimut tipis."
  },
  {
    "id": "sortir-bola-dua-warna",
    "title": "Sortir Bola Dua Warna",
    "ageBuckets": [
      "18-24"
    ],
    "durationMin": 15,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "bola",
      "mangkuk"
    ],
    "prep": "minimal",
    "steps": [
      "Sediakan 2 mangkuk besar dan kumpulan bola warna merah dan kuning.",
      "Tunjukkan satu bola merah dan masukkan ke mangkuk merah: \"Merah di sini\".",
      "Tunjukkan satu bola kuning dan masukkan ke mangkuk kuning: \"Kuning di sini\".",
      "Berikan bola berikutnya ke tangan anak dan minta ia mencocokkan mangkuknya."
    ],
    "parentScript": [
      "\"Ini bola merah, rumahnya di mangkuk merah.\"",
      "\"Mana mangkuk yang warnanya sama?\"",
      "\"Betul sekali di situ tempatnya!\"",
      "\"Pintar membedakan warna!\""
    ],
    "skills": [
      "sebab-akibat",
      "bahasa"
    ],
    "ifNotInterested": [
      "Mulai dengan hanya memisahkan bola besar dan bola kecil",
      "Gunakan benda favoritnya seperti mobil mainan",
      "Bantu arahkan tangannya"
    ],
    "variation": "Gunakan tiga warna sekaligus jika anak sudah menguasai dua warna."
  },
  {
    "id": "koki-cilik-aduk-sup",
    "title": "Koki Cilik Mengaduk Sup",
    "ageBuckets": [
      "18-24"
    ],
    "durationMin": 15,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "panci",
      "sendok"
    ],
    "prep": "none",
    "steps": [
      "Sediakan panci kecil bersih dan sendok kayu di lantai.",
      "Masukkan beberapa balok kayu atau bola kain sebagai bahan sayuran.",
      "Ajak anak mengaduk isi panci berputar-putar seperti koki memasak sup.",
      "Pura-pura mencicipi sup dari sendok: \"Nyam! Enak sekali masakanmu!\"."
    ],
    "parentScript": [
      "\"Ayo kita masak sup sayur lezat!\"",
      "\"Aduk-aduk pancinya pelan-pelan.\"",
      "\"Coba Ibu cicipi ya: slurp... sedap!\"",
      "\"Bisa suapi Ayah juga?\""
    ],
    "skills": [
      "sosial-emosional",
      "bahasa"
    ],
    "ifNotInterested": [
      "Gunakan daun asli dari halaman untuk bahan sup",
      "Beri mangkuk kecil untuk membagi supnya",
      "Bermain peran bersama boneka"
    ],
    "variation": "Tambahkan tutup panci untuk ditutup dan dibuka saat sup matang."
  },
  {
    "id": "lap-meja-bantu-ibu",
    "title": "Membantu Mengelap Meja",
    "ageBuckets": [
      "18-24"
    ],
    "durationMin": 5,
    "energy": "active",
    "location": "indoor",
    "materials": [
      "kain"
    ],
    "prep": "none",
    "steps": [
      "Berikan selembar kain lap bersih kering atau sedikit lembap ke tangan anak.",
      "Ajak anak berdiri di depan meja rendah.",
      "Contohkan gerakan mengusap meja memutar ke kiri dan ke kanan.",
      "Puji bantuannya yang membuat meja menjadi bersih dan rapi."
    ],
    "parentScript": [
      "\"Ayo kita bersihkan meja bersama!\"",
      "\"Usap memutar: sret, sret, bersih!\"",
      "\"Wah mejanya jadi mengkilap.\"",
      "\"Terima kasih sudah membantu Ibu pintar!\""
    ],
    "skills": [
      "sosial-emosional",
      "motorik-kasar"
    ],
    "ifNotInterested": [
      "Buat lingkaran air sedikit di meja untuk dibersihkan lap",
      "Gunakan spons lucu berbentuk binatang",
      "Bernyanyi lagu bersih-bersih rumah"
    ],
    "variation": "Ajak anak mengelap kursi kecil miliknya sendiri."
  },
  {
    "id": "bisik-kata-rahasia",
    "title": "Bisik Kata Rahasia",
    "ageBuckets": [
      "18-24"
    ],
    "durationMin": 5,
    "energy": "calm",
    "location": "indoor",
    "materials": [],
    "prep": "none",
    "steps": [
      "Duduk berdekatan dan dekatkan bibirmu ke telinga si kecil.",
      "Bisikkan satu kata lucu dengan suara pelan tapi jelas, misalnya \"Kucing!\".",
      "Tersenyumlah dan tanyakan dengan berbisik \"Apa yang Ibu katakan tadi?\".",
      "Ajak ia mendekat ke telingamu untuk membalas membisikkan sesuatu."
    ],
    "parentScript": [
      "\"Ssst... Ibu punya rahasia kecil.\"",
      "\"(Bisik) Sayang kamu!\"",
      "\"Dengar tidak tadi bisikannya?\"",
      "\"Sekarang giliran kamu bisik ke Ibu.\""
    ],
    "skills": [
      "bahasa",
      "sosial-emosional"
    ],
    "ifNotInterested": [
      "Buat suara tiupan angin lembut di telinganya dulu",
      "Bisikkan suara hewan yang lucu seperti \"Guk!\"",
      "Gunakan boneka sebagai perantara berbisik"
    ],
    "variation": "Gunakan gulungan karton tisu sebagai terompet bisik suara."
  },
  {
    "id": "piramida-enam-gelas",
    "title": "Piramida Enam Gelas",
    "ageBuckets": [
      "18-24"
    ],
    "durationMin": 15,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "gelas plastik"
    ],
    "prep": "none",
    "steps": [
      "Siapkan 6 gelas plastik bersih yang ringan.",
      "Tata 3 gelas terbalik berjajar di dasar lantai.",
      "Taruh 2 gelas di lapisan kedua, dan 1 gelas di puncak membentuk piramida.",
      "Biarkan si kecil mengamati strukturnya lalu mencoba menyusun sendiri."
    ],
    "parentScript": [
      "\"Tiga gelas di bawah yang kuat.\"",
      "\"Dua gelas di tengah.\"",
      "\"Dan satu di paling atas: jadi piramida!\"",
      "\"Hebat arsitek cilik kita!\""
    ],
    "skills": [
      "sebab-akibat",
      "motorik-halus"
    ],
    "ifNotInterested": [
      "Mulai dari piramida 3 gelas (2 di bawah, 1 di atas)",
      "Biarkan ia melempar bola kecil meruntuhkan piramidanya",
      "Gunakan gelas warna-warni"
    ],
    "variation": "Susun gelas menjadi dinding panjang berbaris."
  },
  {
    "id": "tebak-gambar-di-buku",
    "title": "Tunjuk Gambar di Buku",
    "ageBuckets": [
      "12-18",
      "18-24"
    ],
    "durationMin": 5,
    "energy": "calm",
    "location": "indoor",
    "materials": [
      "buku"
    ],
    "prep": "none",
    "steps": [
      "Buka buku cerita bergambar besar bersama si kecil di pangkuan.",
      "Tanyakan dengan ceria: \"Mana gambar bola? Tunjuk bolanya!\".",
      "Bimbing jari telunjuk anak menyentuh gambar bola di halaman buku.",
      "Beri pujian dan ciuman hangat saat ia berhasil menunjuk gambar yang tepat."
    ],
    "parentScript": [
      "\"Mana gambar anak kucing yang lucu?\"",
      "\"Tunjuk pakai jarimu: ini dia!\"",
      "\"Pintar sekali tahu tempatnya.\"",
      "\"Sekarang cari gambar mobil ya!\""
    ],
    "skills": [
      "bahasa",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Tunjuk gambarnya terlebih dahulu lalu minta anak menepuknya",
      "Gunakan buku dengan gambar foto asli binatang",
      "Tirukan suara binatang yang ada di gambar"
    ],
    "variation": "Tanyakan warna dari benda yang ada di dalam gambar buku."
  },
  {
    "id": "bicara-lewat-tabung-kardus",
    "title": "Terompet Suara Tabung",
    "ageBuckets": [
      "12-18",
      "18-24"
    ],
    "durationMin": 5,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "kardus gulungan tisu"
    ],
    "prep": "none",
    "steps": [
      "Ambil gulungan karton tisu toilet atau pipa kertas bekas.",
      "Dekatkan ke mulutmu dan bunyikan suara gema: \"Halo halo!\".",
      "Dekatkan ujung lainnya ke telinga atau mulut si kecil.",
      "Ajak si kecil bersuara ke dalam tabung dan mendengarkan suaranya sendiri."
    ],
    "parentScript": [
      "\"Halo halo! Suara siapa di dalam pipa?\"",
      "\"Coba bersuara: aaaa!\"",
      "\"Suaramu jadi bergema lucu ya.\"",
      "\"Pintar meniup dan bersuara!\""
    ],
    "skills": [
      "bahasa",
      "sensorik"
    ],
    "ifNotInterested": [
      "Gunakan tabung yang lebih pendek",
      "Lihat tembusan cahaya lewat lubang tabung seperti teropong",
      "Bicara dengan suara lembut"
    ],
    "variation": "Gunakan tabung sebagai teropong bajak laut untuk melihat benda di kamar."
  },
  {
    "id": "cium-aroma-buah-segar",
    "title": "Cium Aroma Buah Segar",
    "ageBuckets": [
      "12-18",
      "18-24"
    ],
    "durationMin": 5,
    "energy": "calm",
    "location": "indoor",
    "materials": [
      "buah jeruk"
    ],
    "prep": "minimal",
    "steps": [
      "Kupas sedikit kulit jeruk manis hingga mengeluarkan semerbak wangi segar.",
      "Dekatkan irisan jeruk ke hidung si kecil berjarak 5 cm.",
      "Tarik napas dalam-dalam mencontohkan \"Hhhhm... harum sekali!\".",
      "Biarkan anak menghirup aroma buah dan menyebutkan kata \"Wangi\"."
    ],
    "parentScript": [
      "\"Cium aromanya: hhhhm, wangi!\"",
      "\"Ini aroma buah jeruk manis.\"",
      "\"Segar sekali ya baunya.\"",
      "\"Mau coba cicip rasanya?\""
    ],
    "skills": [
      "sensorik",
      "bahasa"
    ],
    "ifNotInterested": [
      "Gunakan buah pisang atau daun pandan wangi",
      "Usapkan sedikit aroma di punggung tangannya",
      "Coba saat menjelang makan buah"
    ],
    "variation": "Bandingkan wangi jeruk dengan wangi sabun mandi bayi yang lembut."
  },
  {
    "id": "tos-lima-jari",
    "title": "Tos Telapak Tangan Ceria",
    "ageBuckets": [
      "12-18",
      "18-24"
    ],
    "durationMin": 5,
    "energy": "chill",
    "location": "indoor",
    "materials": [],
    "prep": "none",
    "steps": [
      "Angkat telapak tanganmu setinggi dada si kecil sambil tersenyum.",
      "Katakan dengan riang: \"Tos dulu dong! Mana telapak tanganmu?\".",
      "Bantu ia mengayunkan telapak tangannya menepuk telapak tanganmu: \"Plak!\".",
      "Beri senyum lebar dan katakan \"Keren sekali kerja samanya!\"."
    ],
    "parentScript": [
      "\"Tos tangan: plak! Hore!\"",
      "\"Tos tinggi di atas kepala!\"",
      "\"Satu kali lagi pakai tangan kiri.\"",
      "\"Kompak sekali kita berdua!\""
    ],
    "skills": [
      "sosial-emosional",
      "motorik-kasar"
    ],
    "ifNotInterested": [
      "Dekatkan telapak tanganmu hingga menyentuh jarinya",
      "Lakukan sambil menyanyikan lagu riang",
      "Gunakan boneka untuk mengajak tos duluan"
    ],
    "variation": "Ubah menjadi tos dua tangan sekaligus secara bersamaan."
  },
  {
    "id": "raba-sisir-bulu",
    "title": "Sentuhan Sikat Bulu Lembut",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 5,
    "energy": "calm",
    "location": "indoor",
    "materials": [
      "sikat"
    ],
    "prep": "none",
    "steps": [
      "Siapkan sikat rambut bayi berbulu sangat halus.",
      "Sentuhkan pelan ke telapak tangan anak yang terbuka.",
      "Lanjutkan mengusap punggung kakinya secara perlahan.",
      "Sebutkan rasa geli yang dirasakan saat disentuh."
    ],
    "parentScript": [
      "\"Halus sekali sikatnya ya.\"",
      "\"Geli ya di telapak kaki?\"",
      "\"Usap-usap tangan Adik.\"",
      "\"Pintar sekali menikmatinya.\""
    ],
    "skills": [
      "sensorik",
      "sosial-emosional"
    ],
    "ifNotInterested": [
      "Usapkan di kain selimut dulu",
      "Biarkan anak menggenggam gagang sikat",
      "Lakukan setelah mandi"
    ],
    "variation": "Ganti sikat dengan kuas rias yang sangat lembut."
  },
  {
    "id": "tepuk-kasur-lantai",
    "title": "Tepuk Kasur Berguncang",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 5,
    "energy": "active",
    "location": "indoor",
    "materials": [
      "kasur busa"
    ],
    "prep": "none",
    "steps": [
      "Dudukkan anak di atas kasur busa atau matras empuk.",
      "Tepuk kasur di sampingnya membuat getaran kecil yang menyenangkan.",
      "Pegang kedua tangannya dan ajak menepuk kasur bersama-sama.",
      "Tertawa bersama saat tubuhnya bergoyang mengikuti getaran kasur."
    ],
    "parentScript": [
      "\"Tepuk kasurnya: plak plak plak!\"",
      "\"Goyang-goyang badannya seru!\"",
      "\"Ayo tepuk yang kencang!\"",
      "\"Kuat sekali tangan kecilmu!\""
    ],
    "skills": [
      "motorik-kasar",
      "sensorik"
    ],
    "ifNotInterested": [
      "Tepuk sangat perlahan",
      "Letakkan mainan di kasur agar ikut membal",
      "Dudukkan di pangkuanmu di atas kasur"
    ],
    "variation": "Tepuk kasur dengan irama cepat lalu irama lambat."
  },
  {
    "id": "kain-goyang-angin",
    "title": "Kipas Kain Sejuk",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 5,
    "energy": "calm",
    "location": "indoor",
    "materials": [
      "kain"
    ],
    "prep": "none",
    "steps": [
      "Kibaskan kain tipis atau selendang di atas tubuh anak yang sedang telentang.",
      "Hembuskan angin sepoi-sepoi lembut ke wajah dan dadanya.",
      "Biarkan kain sesekali menyentuh lembut ujung hidung atau jemarinya.",
      "Perhatikan tawa dan kedipan matanya saat merasakan hembusan angin sejuk."
    ],
    "parentScript": [
      "\"Wuuush... angin sejuk bertiup!\"",
      "\"Segar ya kena angin semilir.\"",
      "\"Kainnya melayang di udara.\"",
      "\"Tersenyum manis anak pintar.\""
    ],
    "skills": [
      "sensorik",
      "sosial-emosional"
    ],
    "ifNotInterested": [
      "Kibaskan lebih pelan dari jarak 50 cm",
      "Gunakan kain tipis bermotif cerah",
      "Bernyanyi pelan saat mengibaskan kain"
    ],
    "variation": "Turunkan kain perlahan menutupi badan lalu buka kembali seperti cilukba."
  },
  {
    "id": "tengkurap-di-dada-ayah",
    "title": "Tengkurap di Dada Ayah",
    "ageBuckets": [
      "6-9"
    ],
    "durationMin": 5,
    "energy": "calm",
    "location": "indoor",
    "materials": [],
    "prep": "none",
    "steps": [
      "Ayah atau Ibu berbaring santai setengah bersandar di sofa.",
      "Posisikan bayi tengkurap di atas dada menghadap ke wajah orang tua.",
      "Ajak bayi mengangkat kepala menatap wajahmu sambil berbicara lembut.",
      "Usap punggungnya memberikan rasa aman dan hangat."
    ],
    "parentScript": [
      "\"Halo sayang, lihat Ayah di sini.\"",
      "\"Angkat kepalanya sedikit, pintar!\"",
      "\"Sayang sekali sama Ayah ya.\"",
      "\"Detak jantung Ayah terdengar kan.\""
    ],
    "skills": [
      "motorik-kasar",
      "sosial-emosional"
    ],
    "ifNotInterested": [
      "Bantu sangga dadanya dengan tanganmu",
      "Tersenyum dan buat ekspresi lucu",
      "Bersenandung lagu lembut"
    ],
    "variation": "Kecup keningnya setiap kali ia berhasil mengangkat kepala tinggi."
  },
  {
    "id": "sentuh-es-batu-nampan",
    "title": "Sentuh Es Batu Licin",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 5,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "es batu",
      "nampan"
    ],
    "prep": "minimal",
    "steps": [
      "Letakkan satu bongkah es batu besar di atas nampan di depan anak.",
      "Bimbing jari kecilnya menyentuh permukaan es batu yang dingin dan basah.",
      "Biarkan es batu meluncur di atas nampan saat didorong jarinya.",
      "Seka tangannya dengan handuk hangat segera setelah bermain."
    ],
    "parentScript": [
      "\"Dingin sekali es batunya!\"",
      "\"Licin meluncur di nampan: sreeet!\"",
      "\"Basah dan sejuk di ujung jari.\"",
      "\"Hebat berani menyentuh es batu!\""
    ],
    "skills": [
      "sensorik",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Bungkus es batu dengan kain tipis basah",
      "Cukup sentuhkan es batu 1 detik ke jarinya",
      "Gunakan air es dingin tanpa es batu"
    ],
    "variation": "Beri tetesan pewarna pada es batu agar menghasilkan jejak warna di nampan."
  },
  {
    "id": "putar-roda-mainan",
    "title": "Putar Roda Mobil-Mobilan",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 5,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "mainan roda"
    ],
    "prep": "none",
    "steps": [
      "Posisikan mobil mainan terbalik dengan roda berada di atas.",
      "Sentil satu roda hingga berputar kencang di depan anak.",
      "Bimbing jari anak menyentuh roda yang sedang berputar.",
      "Biarkan anak menggunakan telapak tangannya memutar roda-roda lainnya."
    ],
    "parentScript": [
      "\"Lihat rodanya berputar kencang: ngeng!\"",
      "\"Putar rodanya pakai jarimu!\"",
      "\"Berhenti saat disentuh: stop!\"",
      "\"Pintar sekali jemari kecilmu!\""
    ],
    "skills": [
      "motorik-halus",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Gunakan mainan beroda besar yang warnanya kontras",
      "Putar lebih lambat",
      "Gulingkan mobil di lantai karpet"
    ],
    "variation": "Putar dua roda sekaligus dengan dua tangan secara bersamaan."
  },
  {
    "id": "menatap-bunga-taman",
    "title": "Menatap Bunga Warna Cerah",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 5,
    "energy": "calm",
    "location": "outdoor",
    "materials": [
      "bunga"
    ],
    "prep": "none",
    "steps": [
      "Gendong anak mendekati tanaman bunga merah atau kuning di pekarangan.",
      "Dekatkan kelopak bunga yang aman ke dekat tangannya.",
      "Biarkan ia meraba kelembutan kelopak bunga perlahan.",
      "Sebutkan warna bunga dengan intonasi ceria."
    ],
    "parentScript": [
      "\"Lihat bunga merah yang cantik!\"",
      "\"Kelopaknya halus sekali ya.\"",
      "\"Cium aromanya: harum semerbak.\"",
      "\"Ciptaan Tuhan yang indah.\""
    ],
    "skills": [
      "sensorik",
      "bahasa"
    ],
    "ifNotInterested": [
      "Gunakan daun yang lebar dan hijau segar",
      "Cukup amati dari jarak setengah meter",
      "Petik satu helai daun untuk digenggamnya"
    ],
    "variation": "Ajak anak menyentuh batang pohon yang berkulit kayu kasar."
  },
  {
    "id": "meremas-kapas-kering",
    "title": "Memetik Bola Kapas",
    "ageBuckets": [
      "6-9",
      "9-12",
      "12-18"
    ],
    "durationMin": 5,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "kapas"
    ],
    "prep": "none",
    "steps": [
      "Letakkan beberapa bola kapas bersih di dalam mangkuk plastik.",
      "Contohkan menjumput satu bola kapas dan meremasnya di tangan.",
      "Biarkan anak mengambil dan meremas bola kapas yang sangat ringan.",
      "Biarkan ia merasakan kapas yang empuk dan tidak mengeluarkan suara."
    ],
    "parentScript": [
      "\"Ambil kapas yang empuk seperti awan.\"",
      "\"Remas di tanganmu: hilang di dalam kepalan!\"",
      "\"Buka tanganmu: ada lagi kapasnya!\"",
      "\"Halus sekali ya sayang.\""
    ],
    "skills": [
      "motorik-halus",
      "sensorik"
    ],
    "ifNotInterested": [
      "Celupkan sedikit ujung kapas ke air",
      "Gunakan bola pompom warna-warni",
      "Tiup kapas agar terbang melayang"
    ],
    "variation": "Tempelkan bola kapas di atas kertas bergambar domba."
  },
  {
    "id": "goyang-botol-kacang",
    "title": "Marakas Botol Beras",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 5,
    "energy": "active",
    "location": "indoor",
    "materials": [
      "botol plastik",
      "beras"
    ],
    "prep": "minimal",
    "steps": [
      "Isi botol plastik kecil dengan satu sendok makan beras, tutup rapat aman.",
      "Goyangkan botol di depan anak membentuk irama: \"Crik crik crik!\".",
      "Berikan botol ke tangan si kecil untuk digenggam dan digoyang sendiri.",
      "Bernyanyi bersama mengikuti ketukan bunyi marakas buatan."
    ],
    "parentScript": [
      "\"Goyang marakasnya: crik crik crik!\"",
      "\"Bunyi musiknya seru sekali!\"",
      "\"Goyang ke atas, goyang ke bawah!\"",
      "\"Hebat musisi cilik kita!\""
    ],
    "skills": [
      "motorik-halus",
      "sensorik",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Gunakan botol yang lebih kecil dan ringan",
      "Pegang tangannya menggoyang botol bersama",
      "Ganti isi dengan kacang hijau untuk suara lebih mantap"
    ],
    "variation": "Gunakan dua botol di tangan kanan dan tangan kiri secara bersamaan."
  },
  {
    "id": "duduk-di-bantal-donat",
    "title": "Duduk Tegak di Bantal Melingkar",
    "ageBuckets": [
      "6-9"
    ],
    "durationMin": 5,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "bantal menyusui"
    ],
    "prep": "none",
    "steps": [
      "Posisikan bantal melingkar berbentuk donat di lantai karpet.",
      "Dudukkan anak di tengah lingkaran bantal dengan kedua kakinya terbuka.",
      "Letakkan mainan di depannya agar anak terdorong duduk tegak mandiri.",
      "Amati anak menjaga keseimbangan tubuhnya saat meraih mainan."
    ],
    "parentScript": [
      "\"Duduk tegak seperti anak pintar!\"",
      "\"Punggungnya lurus dan kuat.\"",
      "\"Raih mainan di depanmu ya.\"",
      "\"Hebat sekali bisa duduk mandiri!\""
    ],
    "skills": [
      "motorik-kasar",
      "keseimbangan"
    ],
    "ifNotInterested": [
      "Topang kedua pinggangnya dengan tanganmu",
      "Posisikan cermin tepat di hadapannya",
      "Gunakan mainan yang berbunyi ceria"
    ],
    "variation": "Ajak anak menoleh ke kiri dan ke kanan mengambil mainan di sisi bantal."
  },
  {
    "id": "merayap-lintas-tikar",
    "title": "Merayap Lintas Tekstur",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 10,
    "energy": "active",
    "location": "indoor",
    "materials": [
      "tikar",
      "selimut"
    ],
    "prep": "minimal",
    "steps": [
      "Gelar tikar anyam berdampingan dengan selimut bulu halus di lantai.",
      "Posisikan bayi tengkurap di atas tikar anyam yang agak kasar.",
      "Panggil namanya dari atas selimut bulu agar ia merangkak melintas.",
      "Amati saat kedua telapak tangan dan lututnya merasakan pergantian tekstur."
    ],
    "parentScript": [
      "\"Ayo merayap ke selimut empuk!\"",
      "\"Kasar di sini, halus di sana.\"",
      "\"Maju terus sedikit lagi!\"",
      "\"Sampai di selimut lembut! Hore!\""
    ],
    "skills": [
      "motorik-kasar",
      "sensorik"
    ],
    "ifNotInterested": [
      "Letakkan mainan di perbatasan kedua alas",
      "Merangkak bersama di sampingnya",
      "Dekatkan jaraknya"
    ],
    "variation": "Tambahkan jalur handuk basah di antara kedua alas."
  },
  {
    "id": "pegang-dua-benda-lepas-satu",
    "title": "Pegang Dua Lepas Satu",
    "ageBuckets": [
      "9-12",
      "12-18"
    ],
    "durationMin": 5,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "balok"
    ],
    "prep": "none",
    "steps": [
      "Berikan satu balok ke tangan kanan anak, dan satu balok ke tangan kirinya.",
      "Ulurkan balok ketiga ke hadapan anak sambil tersenyum.",
      "Amati saat ia berpikir bagaimana cara mengambil balok ketiga.",
      "Puji saat ia melepaskan salah satu balok untuk meraih balok baru."
    ],
    "parentScript": [
      "\"Dua tangan sudah penuh balok ya.\"",
      "\"Ini ada balok ketiga yang bagus!\"",
      "\"Lepas yang satu untuk ambil yang baru.\"",
      "\"Pintar sekali cara berpikirnya!\""
    ],
    "skills": [
      "kognitif",
      "motorik-halus"
    ],
    "ifNotInterested": [
      "Gunakan buah biskuit sebagai benda ketiga",
      "Gunakan mainan dengan bunyi kerincing",
      "Bantu arahkan tangannya"
    ],
    "variation": "Tantang anak menaruh salah satu balok ke keranjang sebelum mengambil yang baru."
  },
  {
    "id": "jatuhkan-sendok-ke-lantai",
    "title": "Jatuhkan Mainan ke Lantai",
    "ageBuckets": [
      "9-12",
      "12-18"
    ],
    "durationMin": 5,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "sendok"
    ],
    "prep": "none",
    "steps": [
      "Dudukkan anak di kursi makan atau pangkuan dekat meja.",
      "Biarkan anak menjatuhkan sendok plastik ke lantai: \"Plak!\".",
      "Ambilkan sendok dan letakkan kembali di mejanya dengan senyum ramah.",
      "Biarkan anak mengamati hukum gravitasi dan reaksi orang tua."
    ],
    "parentScript": [
      "\"Jatuh ke lantai: plak!\"",
      "\"Di mana sendoknya sekarang? Di bawah!\"",
      "\"Ibu ambilkan lagi ya.\"",
      "\"Anak pintar sedang belajar gravitasi!\""
    ],
    "skills": [
      "sebab-akibat",
      "sosial-emosional"
    ],
    "ifNotInterested": [
      "Gunakan bola yang membal saat jatuh",
      "Jatuhkan bersama-sama sambil berseru \"Jatuh!\"",
      "Gunakan mainan kain"
    ],
    "variation": "Ikat sendok dengan pita ke meja agar anak bisa menariknya kembali ke atas."
  },
  {
    "id": "meniru-gerakan-tepuk-perut",
    "title": "Tepuk Perut Gembira",
    "ageBuckets": [
      "9-12",
      "12-18"
    ],
    "durationMin": 5,
    "energy": "active",
    "location": "indoor",
    "materials": [],
    "prep": "none",
    "steps": [
      "Duduk berhadapan dengan si kecil di lantai karpet.",
      "Tepukkan kedua telapak tangan ke perutmu sendiri: \"Puk puk puk!\".",
      "Katakan \"Perut Ibu gendut, puk puk puk!\" dengan ekspresi lucu.",
      "Ajak anak menirukan gerakan menepuk perutnya sendiri."
    ],
    "parentScript": [
      "\"Tepuk perut: puk puk puk!\"",
      "\"Perut siapa yang kenyang?\"",
      "\"Coba tepuk perut Adik yuk!\"",
      "\"Geli ya perutnya ditepuk pelan-pelan!\""
    ],
    "skills": [
      "sosial-emosional",
      "motorik-kasar",
      "bahasa"
    ],
    "ifNotInterested": [
      "Tepuk perut boneka terlebih dahulu",
      "Kilik lembut perut anak setelah ditepuk",
      "Gunakan irama lagu riang"
    ],
    "variation": "Ganti dengan menepuk kedua pipi menggembung secara bergantian."
  },
  {
    "id": "mencium-pipi-boneka",
    "title": "Sayang dan Cium Boneka",
    "ageBuckets": [
      "12-18",
      "18-24"
    ],
    "durationMin": 5,
    "energy": "calm",
    "location": "indoor",
    "materials": [
      "boneka"
    ],
    "prep": "none",
    "steps": [
      "Gendong boneka kain di depan anak dan peluk dengan penuh kasih.",
      "Kecup pipi boneka sambil berkata \"Sayang boneka beruang\".",
      "Berikan boneka ke pelukan si kecil dan minta ia memeluknya.",
      "Ajak anak mencium pipi boneka menunjukkan rasa afeksi."
    ],
    "parentScript": [
      "\"Peluk bonekanya erat-erat.\"",
      "\"Sayang boneka ya.\"",
      "\"Coba cium pipi boneka: mmuah!\"",
      "\"Pintar berhati lembut dan penyayang!\""
    ],
    "skills": [
      "sosial-emosional",
      "bahasa"
    ],
    "ifNotInterested": [
      "Lakukan cium pipi Ibu atau Ayah terlebih dahulu",
      "Gunakan boneka hewan kesukaannya",
      "Usap kepala boneka bersama"
    ],
    "variation": "Pura-pura menidurkan boneka di atas bantal kecil sambil bersenandung."
  },
  {
    "id": "mengaduk-air-dengan-sendok",
    "title": "Mengaduk Pusaran Air Mangkuk",
    "ageBuckets": [
      "12-18",
      "18-24"
    ],
    "durationMin": 10,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "mangkuk",
      "air",
      "sendok"
    ],
    "prep": "minimal",
    "steps": [
      "Isi mangkuk plastik lebar dengan air sedikit saja di atas nampan.",
      "Berikan sendok makan ke tangan anak.",
      "Contohkan memutar sendok di dalam air membentuk pusaran kecil: \"Kecipak!\".",
      "Biarkan anak mengaduk air memutar melatih koordinasi pergelangan tangannya."
    ],
    "parentScript": [
      "\"Aduk airnya berputar-putar!\"",
      "\"Lihat ada pusaran air di tengah.\"",
      "\"Putar sendoknya cepat-cepat!\"",
      "\"Pintar sekali tanganmu mengaduk!\""
    ],
    "skills": [
      "motorik-halus",
      "sensorik"
    ],
    "ifNotInterested": [
      "Taruh daun kecil mengapung di air agar ikut berputar",
      "Gunakan sendok kayu besar",
      "Beri tetesan pewarna makanan"
    ],
    "variation": "Masukkan potongan spons kecil untuk ikut diaduk berputar."
  },
  {
    "id": "meniru-suara-kendaraan",
    "title": "Tirukan Suara Mobil dan Kereta",
    "ageBuckets": [
      "12-18",
      "18-24"
    ],
    "durationMin": 5,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "mainan mobil"
    ],
    "prep": "none",
    "steps": [
      "Jalankan mobil mainan di lantai sambil bersuara \"Brum brum brum!\".",
      "Bunyikan klakson tiruan sambil menekan bagian atas mobil: \"Tin tin!\".",
      "Berikan mobil ke anak dan ajak ia mendorong sambil menirukan suaranya.",
      "Puji setiap upaya vokalisasi suara yang ia hasilkan."
    ],
    "parentScript": [
      "\"Mobilnya jalan: brum brum brum!\"",
      "\"Awas ada orang: tin tin!\"",
      "\"Kereta apinya lewat: tuuut tuuut!\"",
      "\"Pintar sekali menirukan bunyi kendaraan!\""
    ],
    "skills": [
      "bahasa",
      "sosial-emosional"
    ],
    "ifNotInterested": [
      "Tirukan suara pesawat terbang sambil merentangkan tangan",
      "Tonton mobil nyata lewat di depan pagar rumah",
      "Gunakan buku bergambar transportasi"
    ],
    "variation": "Ubah menjadi suara ambulans atau motor lewat."
  },
  {
    "id": "memasukkan-koin-kardus-celengan",
    "title": "Celengan Koin Kardus",
    "ageBuckets": [
      "18-24"
    ],
    "durationMin": 15,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "kotak kardus",
      "kancing besar"
    ],
    "prep": "minimal",
    "steps": [
      "Buat celah lubang memanjang tipis di tutup kotak kardus bekas.",
      "Siapkan kancing plastik besar atau koin kardus tebal.",
      "Contohkan memasukkan kepingan tegak lurus ke dalam celah kotak: \"Cemplung!\".",
      "Biarkan anak melatih orientasi spasial dan jari tangan memasukkan koin."
    ],
    "parentScript": [
      "\"Masukkan koin ke dalam lubang celengan.\"",
      "\"Posisikan koinnya berdiri tegak.\"",
      "\"Pluk! Masuk ke dalam kotak.\"",
      "\"Hebat presisi sekali jemari telunjukmu!\""
    ],
    "skills": [
      "motorik-halus",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Perlebar sedikit celah lubangnya",
      "Gunakan kepingan yang berwarna sangat terang",
      "Kocok kotaknya agar terdengar bunyi kepingan di dalam"
    ],
    "variation": "Buka tutup kotak bersama-sama untuk menghitung kepingan yang terkumpul."
  },
  {
    "id": "mengelompokkan-benda-besar-kecil",
    "title": "Pisahkan Bola Besar dan Kecil",
    "ageBuckets": [
      "18-24"
    ],
    "durationMin": 15,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "bola",
      "keranjang"
    ],
    "prep": "minimal",
    "steps": [
      "Siapkan kumpulan bola atau balok dalam dua ukuran: besar dan kecil.",
      "Tunjukkan bola besar dan masukkan ke keranjang besar: \"Ini bola besar\".",
      "Tunjukkan bola kecil dan masukkan ke mangkuk kecil: \"Ini bola kecil\".",
      "Minta anak mengambil bola berikutnya dan memilih wadah yang tepat."
    ],
    "parentScript": [
      "\"Mana bola yang besar seperti semangka?\"",
      "\"Yang ini bola kecil mungil.\"",
      "\"Taruh bola besar di keranjang besar ya.\"",
      "\"Pintar sekali membedakan ukuran!\""
    ],
    "skills": [
      "kognitif",
      "bahasa"
    ],
    "ifNotInterested": [
      "Gunakan sendok makan besar dan sendok teh kecil",
      "Mulai dengan hanya memisahkan satu benda saja",
      "Bantu arahkan tangannya"
    ],
    "variation": "Gunakan boneka beruang besar dan boneka beruang kecil."
  },
  {
    "id": "berjalan-jinjit-di-atas-garis",
    "title": "Jinjit Meniti Garis Selotip",
    "ageBuckets": [
      "18-24"
    ],
    "durationMin": 10,
    "energy": "active",
    "location": "indoor",
    "materials": [
      "selotip kertas"
    ],
    "prep": "minimal",
    "steps": [
      "Tempelkan selotip lurus 2 meter di lantai karpet atau ubin.",
      "Ajak anak melepas alas kakinya agar telapak kaki menyentuh selotip.",
      "Contohkan berjalan jinjit di atas garis sambil merentangkan kedua tangan seimbang.",
      "Ajak anak menirukan berjalan jinjit meniti garis hingga ke ujung."
    ],
    "parentScript": [
      "\"Rentangkan tangan seperti sayap burung!\"",
      "\"Jinjit kakinya di atas garis lurus.\"",
      "\"Jaga keseimbangan jangan sampai jatuh ke laut!\"",
      "\"Hore, sampai di garis finish!\""
    ],
    "skills": [
      "motorik-kasar",
      "keseimbangan"
    ],
    "ifNotInterested": [
      "Pegang kedua tangannya mendampingi berjalan",
      "Buat garis selotip lebih lebar",
      "Letakkan mainan di ujung garis sebagai hadiah"
    ],
    "variation": "Buat garis meliuk zig-zag untuk tantangan belokan."
  },
  {
    "id": "membuka-bungkus-kertas-kado",
    "title": "Buka Bungkus Kertas Rahasia",
    "ageBuckets": [
      "12-18",
      "18-24"
    ],
    "durationMin": 10,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "kertas",
      "mainan"
    ],
    "prep": "minimal",
    "steps": [
      "Bungkus mainan favorit anak dengan kertas koran atau kertas kado tanpa selotip kencang.",
      "Berikan bungkusan ke tangan anak dan katakan \"Ada hadiah rahasia di dalam!\".",
      "Biarkan anak meremas, merobek, dan membuka lipatan kertas pembungkus.",
      "Sorakkan kegembiraan saat mainan di dalam bungkusan berhasil terlihat."
    ],
    "parentScript": [
      "\"Ada apa di dalam bungkusan kertas?\"",
      "\"Kupas dan robek kertasnya: sreeet!\"",
      "\"Tarik kertasnya keluar!\"",
      "\"Hore, mobil mainan kesayanganmu keluar!\""
    ],
    "skills": [
      "motorik-halus",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Buka separuh bungkusannya terlebih dahulu",
      "Gunakan kertas foil yang mengkilap dan bersuara",
      "Bantu sobek sedikit di bagian sudutnya"
    ],
    "variation": "Bungkus dengan handuk kecil yang dilipat-lipat."
  },
  {
    "id": "berjalan-membawa-mangkuk-isi",
    "title": "Pelayan Cilik Membawa Mangkuk",
    "ageBuckets": [
      "18-24"
    ],
    "durationMin": 10,
    "energy": "active",
    "location": "indoor",
    "materials": [
      "mangkuk plastik",
      "bola kain"
    ],
    "prep": "none",
    "steps": [
      "Berikan mangkuk plastik berisi dua bola kain ke kedua tangan anak.",
      "Ajak anak berjalan hati-hati sejauh 3 meter menuju meja makan.",
      "Minta anak menjaga agar bola kain di dalam mangkuk tidak terjatuh.",
      "Letakkan mangkuk bersama-sama di atas meja dengan rasa bangga."
    ],
    "parentScript": [
      "\"Pegang mangkuknya pakai dua tangan ya.\"",
      "\"Langkah pelan-pelan: satu, dua, tiga.\"",
      "\"Jangan sampai bolanya tumpah.\"",
      "\"Hebat pelayan cilik berhasil mengantar mangkuk!\""
    ],
    "skills": [
      "motorik-kasar",
      "keseimbangan"
    ],
    "ifNotInterested": [
      "Gunakan mangkuk kosong terlebih dahulu",
      "Pegang tangannya mendampingi berjalan",
      "Dekatkan jarak meja ke 1 meter saja"
    ],
    "variation": "Isi mangkuk dengan sedikit air untuk melatih ketelitian ekstra."
  },
  {
    "id": "bermain-cilukba-cermin-kain",
    "title": "Cilukba Cermin Berselubung",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 5,
    "energy": "calm",
    "location": "indoor",
    "materials": [
      "cermin",
      "kain"
    ],
    "prep": "none",
    "steps": [
      "Duduk bersama anak di depan cermin besar di kamar.",
      "Tutup cermin dengan kain selendang hingga bayangan hilang.",
      "Tarik kain perlahan sambil berseru \"Ciluk... baa! Ada siapa di cermin?\".",
      "Ajak anak menepuk cermin menyapa bayangan dirinya sendiri."
    ],
    "parentScript": [
      "\"Cerminnya sembunyi di balik kain.\"",
      "\"Tarik kainnya: ciluk... baa!\"",
      "\"Ada Adik tersenyum di cermin!\"",
      "\"Halo bayangan lucu!\""
    ],
    "skills": [
      "sosial-emosional",
      "kognitif"
    ],
    "ifNotInterested": [
      "Tutup wajahmu sendiri dengan kain di depan cermin",
      "Gunakan kain transparan tipis",
      "Sentuh pipi anak sambil melihat ke cermin"
    ],
    "variation": "Biarkan anak yang menarik kain penutup cermin secara mandiri."
  },
  {
    "id": "menendang-balon-gantung",
    "title": "Tendang Balon Melayang",
    "ageBuckets": [
      "6-9",
      "9-12",
      "12-18"
    ],
    "durationMin": 5,
    "energy": "active",
    "location": "indoor",
    "materials": [
      "balon",
      "tali"
    ],
    "prep": "minimal",
    "steps": [
      "Ikat balon empuk di tali rendah sekitar 15 cm di atas matras anak.",
      "Baringkan bayi telentang dengan posisi kaki tepat di bawah balon.",
      "Sentuhkan balon ke telapak kakinya agar ia menyadari keberadaan balon.",
      "Biarkan anak menendang-nendang balon yang membal melayang di udara."
    ],
    "parentScript": [
      "\"Tendang balonnya pakai kaki: duar!\"",
      "\"Balonnya bergoyang-goyang ke atas!\"",
      "\"Tendang lagi pakai kaki kiri!\"",
      "\"Hebat tendangan kakimu lincah sekali!\""
    ],
    "skills": [
      "motorik-kasar",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Dekatkan balon ke jangkauan tangannya untuk ditepuk",
      "Gunakan balon berwarna kontras terang",
      "Goyangkan balon di depan wajahnya"
    ],
    "variation": "Gantungkan balon sejajar dada untuk ditepuk saat posisi duduk."
  },
  {
    "id": "mengelus-bulu-boneka",
    "title": "Membelai Bulu Halus Boneka",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 5,
    "energy": "calm",
    "location": "indoor",
    "materials": [
      "boneka"
    ],
    "prep": "none",
    "steps": [
      "Dekatkan boneka beruang berbulu lembut ke pangkuan anak.",
      "Pegang tangan si kecil dan bimbing membelai bulu boneka searah: \"Halus ya...\".",
      "Biarkan jemarinya meraba perbedaan telinga kain dan bulu badan boneka.",
      "Sebutkan rasa kasih sayang dan kelembutan pada boneka."
    ],
    "parentScript": [
      "\"Elus-elus boneka beruang yang manis.\"",
      "\"Bulunya lembut sekali seperti kapas.\"",
      "\"Sayang bonekanya ya Adik.\"",
      "\"Nyaman sekali dipegang tanganmu.\""
    ],
    "skills": [
      "sensorik",
      "sosial-emosional"
    ],
    "ifNotInterested": [
      "Sentuhkan boneka ke pipi anak",
      "Gunakan selimut bulu miliknya",
      "Bermain sambil memangku anak"
    ],
    "variation": "Ajak anak menepuk pelan punggung boneka menidurkannya."
  },
  {
    "id": "meraba-sikat-gigi-bayi",
    "title": "Sentuhan Sikat Gigi Bayi Silikon",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 5,
    "energy": "calm",
    "location": "indoor",
    "materials": [
      "sikat gigi silikon"
    ],
    "prep": "none",
    "steps": [
      "Berikan sikat gigi silikon bersih atau gigitan bertekstur ke tangan anak.",
      "Biarkan anak meraba tonjolan halus bulu silikon dengan jari-jarinya.",
      "Bantu anak mengarahkan ke gusi jika ia sedang tumbuh gigi.",
      "Ajak anak tersenyum dan rasakan getaran suara saat Anda bersenandung."
    ],
    "parentScript": [
      "\"Gerigi silikonnya lembut ya.\"",
      "\"Sentuh ujungnya pakai jempolmu.\"",
      "\"Gigi Adik mau tumbuh ya, gatal ya gusi nya?\"",
      "\"Pintar sekali memegang sendiri.\""
    ],
    "skills": [
      "sensorik",
      "motorik-halus"
    ],
    "ifNotInterested": [
      "Celupkan sedikit ke air dingin sejuk",
      "Gunakan jari telunjuk Anda terlebih dahulu",
      "Ganti dengan teether kesukaannya"
    ],
    "variation": "Dinginkan sebentar di kulkas untuk sensasi sejuk pereda gusi gatal."
  },
  {
    "id": "pantulan-cahaya-dinding",
    "title": "Mengejar Bayangan Tangan di Dinding",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 5,
    "energy": "calm",
    "location": "indoor",
    "materials": [
      "senter"
    ],
    "prep": "minimal",
    "steps": [
      "Redupkan lampu ruangan sebentar.",
      "Sorotkan senter ke dinding membentuk lingkaran cahaya lembut.",
      "Bentuk bayangan tangan menyerupai burung atau kelinci yang bergerak.",
      "Ajak si kecil menatap dan mencoba menggapai bayangan di dinding."
    ],
    "parentScript": [
      "\"Lihat, ada burung terbang di dinding!\"",
      "\"Kepak kepak kepak sayapnya.\"",
      "\"Bisa tangkap bayangannya Adik?\"",
      "\"Hap! Wah, bayangannya terbang lagi.\""
    ],
    "skills": [
      "sensorik",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Nyalakan kembali lampu jika anak takut gelap",
      "Sorotkan cahaya ke lantai dekat kakinya",
      "Pegang tangan anak ikut membuat bayangan"
    ],
    "variation": "Tempelkan kertas berwarna di depan senter agar bayangannya berwarna."
  },
  {
    "id": "meremas-daun-pisang",
    "title": "Eksplorasi Daun Pisang Lembut",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 5,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "daun pisang bersih"
    ],
    "prep": "minimal",
    "steps": [
      "Cuci bersih selembar daun pisang segar dan lap kering.",
      "Letakkan di hadapan si kecil saat posisi tummy time atau duduk.",
      "Biarkan si kecil mengusap permukaan licin daun lalu meremasnya.",
      "Tunjukkan bagaimana daun bisa disobek menghasilkan bunyi berderit khas."
    ],
    "parentScript": [
      "\"Halus ya daunnya warna hijau.\"",
      "\"Coba cium aromanya, wangi segar.\"",
      "\"Krek! Daunnya disobek sedikit.\"",
      "\"Tangan Adik kuat sekali meremasnya.\""
    ],
    "skills": [
      "sensorik",
      "motorik-halus"
    ],
    "ifNotInterested": [
      "Usapkan daun lembut ke lengan anak",
      "Bunyikan robekan daun di depannya",
      "Ganti dengan daun pandan wangi"
    ],
    "variation": "Gunakan daun pandan untuk stimulasi indra penciuman aromatik yang menenangkan."
  },
  {
    "id": "merayap-melewati-bantal-guling",
    "title": "Merayap Melewati Bukit Guling",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 10,
    "energy": "active",
    "location": "indoor",
    "materials": [
      "guling",
      "matras"
    ],
    "prep": "minimal",
    "steps": [
      "Letakkan guling empuk melintang di atas matras bermain.",
      "Posisikan mainan berbunyi kesukaan si kecil di seberang guling.",
      "Beri semangat si kecil untuk merayap atau merangkak mendaki guling.",
      "Topang pinggulnya dengan lembut jika ia membutuhkan sedikit dorongan."
    ],
    "parentScript": [
      "\"Ayo daki bukit gulingnya, Nak!\"",
      "\"Satu, dua, angkat lututmu!\"",
      "\"Sedikit lagi sampai ke bebek kuning!\"",
      "\"Hore! Hebat sekali anak Ayah dan Bunda.\""
    ],
    "skills": [
      "motorik-kasar",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Gunakan guling yang lebih kecil atau bantal tipis",
      "Bunyikan mainan tepat di atas guling",
      "Tiaraplah di seberang guling memanggil namanya"
    ],
    "variation": "Susun dua bantal sejajar membuat jalur bukit mini yang lebih panjang."
  },
  {
    "id": "meraba-tepung-dalam-plastik",
    "title": "Squish Bag Tepung Lembut",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 10,
    "energy": "calm",
    "location": "indoor",
    "materials": [
      "kantong ziploc",
      "tepung terigu",
      "selotip"
    ],
    "prep": "minimal",
    "steps": [
      "Masukkan 5 sendok makan tepung dan sedikit air ke dalam kantong ziploc tebal.",
      "Rapatkan ziploc dan rekatkan tepi penutupnya dengan lakban kuat agar kedap.",
      "Tempelkan kantong tersebut di lantai matras bermain anak.",
      "Ajak si kecil menepuk, menekan, dan meremas adonan kenyal dari luar plastik."
    ],
    "parentScript": [
      "\"Wah kenyal-kenyal empuk sekali!\"",
      "\"Tekan pakai jemari mungilmu.\"",
      "\"Lihat jejak jarimu tercetak di sini.\"",
      "\"Bersih ya, tidak mengotori tangan sama sekali.\""
    ],
    "skills": [
      "sensorik",
      "motorik-halus"
    ],
    "ifNotInterested": [
      "Tepuk-tepuk kantong membuat bunyi berirama",
      "Tambahkan setetes pewarna makanan agar lebih menarik",
      "Letakkan tangan anak di atas tangan Anda"
    ],
    "variation": "Tambahkan beberapa kancing besar di dalam kantong untuk ditekan dan digeser anak."
  },
  {
    "id": "meniru-suara-hewan-cerita",
    "title": "Dongeng Suara Hewan Rimba",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 5,
    "energy": "calm",
    "location": "indoor",
    "materials": [
      "buku cerita"
    ],
    "prep": "none",
    "steps": [
      "Pangku si kecil dan buka buku cerita bergambar binatang.",
      "Tunjuk gambar kucing lalu tirukan suara: \"Meoong... kucing manis\".",
      "Tunjuk gambar sapi: \"Mooo... sapi besar\".",
      "Tatap mata si kecil dan tunggu ia merespons dengan ocehan atau senyuman."
    ],
    "parentScript": [
      "\"Kucingnya bilang meoong!\"",
      "\"Anjingnya guk guk guk!\"",
      "\"Bebek berenang kwek kwek kwek!\"",
      "\"Adik mau tirukan suara burung cuit-cuit?\""
    ],
    "skills": [
      "bahasa",
      "sosial-emosional"
    ],
    "ifNotInterested": [
      "Gunakan ekspresi wajah dramatis dan lucu",
      "Ganti buku dengan boneka hewan jika ada",
      "Ajak si kecil memegang bibir Anda saat bersuara"
    ],
    "variation": "Ulangi suku kata sederhana seperti \"pa-pa\", \"ba-ba\", \"ma-ma\" setelah suara hewan."
  },
  {
    "id": "tarik-pita-dari-lubang-wadah",
    "title": "Menarik Pita dari Wadah Plastik",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 10,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "wadah plastik bekas",
      "pita kain"
    ],
    "prep": "minimal",
    "steps": [
      "Lubangi tutup wadah plastik bekas (seperti wadah tisu basah) secara aman.",
      "Ikat simpul beberapa utas pita kain berwarna-warni di dalamnya.",
      "Keluarkan sedikit ujung pita agar menyembul keluar.",
      "Bimbing si kecil memegang ujung pita lalu menariknya hingga keluar seutuhnya."
    ],
    "parentScript": [
      "\"Tarik pitanya sreeet!\"",
      "\"Panjang sekali pitanya warna merah!\"",
      "\"Sekarang giliran yang biru, tarik lagi!\"",
      "\"Pintar sekali jempol dan telunjukmu.\""
    ],
    "skills": [
      "motorik-halus",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Tarik sebagian pita perlahan di depan matanya",
      "Gunakan kain flanel atau saputangan yang lebih tebal",
      "Pegang tangannya untuk menarik bersama"
    ],
    "variation": "Gunakan pita dengan aneka tekstur (pita satin halus dan tali kur bertekstur)."
  },
  {
    "id": "bermain-cilukba-cermin",
    "title": "Cilukba di Depan Kaca",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 5,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "cermin besar",
      "kain kecil"
    ],
    "prep": "none",
    "steps": [
      "Duduk bersama si kecil di depan cermin dinding yang kokoh dan aman.",
      "Tutup wajah Bunda dengan sehelai kain tipis di pantulan cermin.",
      "Buka kain sambil berseru gembira: \"Ciluuuk... Baa!\".",
      "Sekarang tutup sebagian pantulan wajah si kecil di cermin lalu singkapkan."
    ],
    "parentScript": [
      "\"Mana Bunda di dalam cermin?\"",
      "\"Ciluuuk... BAA! Ini dia Bunda!\"",
      "\"Mana bayi pintar yang lucu?\"",
      "\"Baa! Itu bayangan Adik yang manis!\""
    ],
    "skills": [
      "sosial-emosional",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Buat suara lucu sebelum membuka kain",
      "Biarkan anak yang menarik kain dari kepala Anda",
      "Gunakan boneka untuk cilukba"
    ],
    "variation": "Sentuhkan tangan anak ke permukaan cermin yang dingin sambil tersenyum bersamanya."
  },
  {
    "id": "menggoyangkan-gelang-gemerincing",
    "title": "Gemerincing Rattle Gelang Tangan",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 5,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "rattle pergelangan tangan"
    ],
    "prep": "none",
    "steps": [
      "Pasangkan gelang rattle kain berkerincing di salah satu pergelangan tangannya.",
      "Gerakkan tangan si kecil perlahan ke atas dan ke bawah agar terdengar bunyi lonceng.",
      "Lepaskan tangan Anda dan biarkan anak menyadari gerakannya sendiri yang memicu bunyi.",
      "Ganti pasangkan ke pergelangan kaki agar si kecil semangat menendang."
    ],
    "parentScript": [
      "\"Kring kring kring bunyinya!\"",
      "\"Setiap tanganmu bergerak, dia bernyanyi.\"",
      "\"Sekarang di kaki ya, tendang yang kuat!\"",
      "\"Hebat sekali koordinasi tangan dan matamu.\""
    ],
    "skills": [
      "sebab-akibat",
      "sensorik"
    ],
    "ifNotInterested": [
      "Pegang gelang dan goyangkan di depan matanya",
      "Pakaikan hanya di kaki sambil bernyanyi riang",
      "Tepukkan kedua tangannya perlahan"
    ],
    "variation": "Bernyanyilah mengikuti irama gerakan gelang si kecil."
  },
  {
    "id": "meraih-gelas-plastik-susun",
    "title": "Menjatuhkan Menara Gelas Plastik",
    "ageBuckets": [
      "6-9",
      "9-12"
    ],
    "durationMin": 5,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "gelas plastik"
    ],
    "prep": "minimal",
    "steps": [
      "Susun 3 gelas plastik warna-warni menjadi menara kecil di hadapan anak.",
      "Beri kesempatan anak memperhatikan struktur menara gelas tersebut.",
      "Dorong anak untuk mengulurkan tangan dan merubuhkan menara dengan tepukannya.",
      "Sambut jatuhnya gelas dengan sorakan riang gembira."
    ],
    "parentScript": [
      "\"Tinggi sekali menara gelasnya!\"",
      "\"Satu, dua, tiga... dorong Adik!\"",
      "\"BRUK! Roboh semua gelasnya!\"",
      "\"Senangnya! Ayo kita susun lagi bersama.\""
    ],
    "skills": [
      "sebab-akibat",
      "motorik-kasar"
    ],
    "ifNotInterested": [
      "Jatuhkan gelas secara dramatis di depannya",
      "Berikan satu gelas untuk dipegang dan digigit aman",
      "Gunakan gelas berwarna kontras mencolok"
    ],
    "variation": "Masukkan mainan kecil ke dalam gelas terbawah sebagai hadiah kejutan saat dirobohkan."
  },
  {
    "id": "tuang-beras-gelas",
    "title": "Menuang Beras",
    "ageBuckets": [
      "12-18",
      "18-24"
    ],
    "durationMin": 10,
    "energy": "chill",
    "location": "indoor",
    "materials": [
      "beras",
      "gelas plastik",
      "nampan"
    ],
    "prep": "minimal",
    "steps": [
      "Tuang segenggam beras ke gelas plastik di atas nampan, dampingi si kecil selalu.",
      "Contohkan menuang beras perlahan ke gelas kosong satunya.",
      "Minta si kecil mencoba menuang sendiri, tahan gelasnya bila perlu.",
      "Pungut bersama beras yang tumpah dan masukkan kembali ke gelas."
    ],
    "parentScript": [
      "\"Tuang pelan-pelan ya.\"",
      "\"Bunyi kresek-kreseknya seru!\"",
      "\"Tumpah sedikit tidak apa-apa.\"",
      "\"Jangan masuk mulut, untuk main saja.\""
    ],
    "skills": [
      "motorik-halus",
      "sensorik",
      "sebab-akibat"
    ],
    "ifNotInterested": [
      "Biarkan meraba dan meremas beras pakai tangan dulu",
      "Gunakan gelas yang lebih besar dan ringan",
      "Ganti isi dengan kacang merah atau kancing besar"
    ],
    "variation": "Tuang beras lewat corong atau botol leher kecil."
  },
  {
    "id": "raba-beras-nampan",
    "title": "Meraba Beras di Nampan",
    "ageBuckets": [
      "9-12",
      "12-18"
    ],
    "durationMin": 10,
    "energy": "calm",
    "location": "indoor",
    "materials": [
      "beras",
      "nampan"
    ],
    "prep": "minimal",
    "steps": [
      "Tebar selapis tipis beras di atas nampan besar, awasi si kecil setiap saat.",
      "Ajak si kecil menyentuh dan menggeser beras dengan telapak tangan.",
      "Sembunyikan mainan kecil favorit di balik beras untuk ditemukan.",
      "Akhiri dengan menuang beras kembali ke wadahnya bersama-sama."
    ],
    "parentScript": [
      "\"Pegang berasnya, halus ya.\"",
      "\"Geser ke kiri, geser ke kanan.\"",
      "\"Ada apa ya di balik beras ini?\"",
      "\"Jangan masuk mulut, untuk main saja.\""
    ],
    "skills": [
      "sensorik",
      "motorik-halus"
    ],
    "ifNotInterested": [
      "Biarkan menepuk-nepuk beras tanpa arahan dulu",
      "Campur sedikit air agar teksturnya berubah",
      "Pindah ke wadah yang lebih kecil seperti mangkuk"
    ],
    "variation": "Tambahkan tetes pewarna makanan ke beras untuk variasi warna."
  }
]

export const eligibleActivities = (bucket: Bucket): Activity[] => ACTIVITIES.filter((a) => a.ageBuckets.includes(bucket))

export const ENERGY_META: Record<Energy, { label: string }> = {
  "calm": {
    "label": "Tenang"
  },
  "chill": {
    "label": "Santai"
  },
  "active": {
    "label": "Aktif"
  }
}

export const SKILL_META: Record<string, { label: string }> = {
  "motorik-halus": {
    "label": "Motorik halus"
  },
  "motorik-kasar": {
    "label": "Motorik kasar"
  },
  "bahasa": {
    "label": "Bahasa"
  },
  "sebab-akibat": {
    "label": "Sebab-akibat"
  },
  "sosial-emosional": {
    "label": "Sosial-emosional"
  },
  "sensorik": {
    "label": "Sensorik"
  }
}

export const ACTIVITY_EMOJI: Record<string, string> = {
  "masuk-keluar": "🟠",
  "dorong-kardus": "📦",
  "cari-pasangan-kaos-kaki": "🧦",
  "cilukba-saputangan": "🙈",
  "menyusun-gelas": "🥛",
  "bola-masuk-keranjang": "🏀",
  "main-tepuk": "👏",
  "lihat-cermin": "🪞",
  "merobek-kertas": "📄",
  "celup-celup-air": "🪣",
  "dorong-bola-bolak-balik": "⚽",
  "tutup-buka-kotak": "🎁",
  "telepon-gelas": "🥫",
  "menyortir-benda": "🧺",
  "obstacle-tali-rendah": "🪢",
  "tarik-kereta-kain": "🚂",
  "mengisi-botol": "🍼",
  "tepuk-hujan": "🌧️",
  "gelang-bunyi": "🔔",
  "lihat-mainan-warna": "🌈",
  "merangkak-belajar": "🧸",
  "tarik-selotip-lantai": "🏷️",
  "rintangan-bantal": "⛰️",
  "posting-stik-botol": "🥢",
  "tunjuk-anggota-tubuh": "👃",
  "jalan-garis-lurus": "📏",
  "sendok-kacang-mangkuk": "🥄",
  "tirukan-suara-hewan": "🐱",
  "meremas-kertas-roti": "📜",
  "sentuh-spons-basah": "🧽",
  "goncang-botol-warna": "🍾",
  "meraba-kain-sutra-kapas": "☁️",
  "meremas-kantong-gel": "🧊",
  "tepuk-bantal-gendang": "🥁",
  "kaki-sentuh-rumput": "🌱",
  "meremas-daun-kering": "🍂",
  "pindah-air-spons": "🧽",
  "raba-sisir-sikat": "🪮",
  "tiup-gelembung-sabun": "🫧",
  "denting-mangkuk-bunyi": "🥣",
  "pantulkan-cahaya-dinding": "🪞",
  "tepuk-air-bak": "🛁",
  "tebak-bunyi-kotak-rahasia": "📦",
  "sensasi-kain-hangat-sejuk": "🧖",
  "raih-mainan-tengkurap": "🧸",
  "gelinding-handuk-tumpuan": "🛏️",
  "guling-bola-ke-kaki": "⚽",
  "dorong-kursi-jalan": "🚶",
  "merangkak-kolong-kursi": "⛺",
  "merangkak-kejar-bola": "🏀",
  "berdiri-topang-kursi": "🪑",
  "jalan-jinjit-tinggi": "🦒",
  "tangga-bantal-naik": "🪜",
  "lempar-bola-kertas-ember": "🗑️",
  "tendang-bola-gawang": "⚽",
  "lompat-kodok-dua-kaki": "🐸",
  "jalan-langkahi-bantal": "🛋️",
  "merayap-kura-kura": "🐢",
  "meniti-jembatan-kardus": "🌉",
  "langkah-mundur-kereta": "🚂",
  "lepas-stiker-tangan": "🏷️",
  "donat-kaos-kaki-keranjang": "🧦",
  "ketuk-dua-balok-kayu": "🪵",
  "jumput-biskuit-jari": "🍪",
  "menara-tiga-balok": "🧱",
  "goresan-krayon-pertama": "🖍️",
  "latihan-cangkir-gagang": "☕",
  "tarik-resleting-pouch": "👝",
  "tuang-air-antar-gelas": "🥛",
  "kupas-pisang-manis": "🍌",
  "meronce-cincin-kardus": "📿",
  "jepitkan-jemuran-baskom": "🧺",
  "susun-tutup-galon": "🟢",
  "sedotan-masuk-gelas": "🥤",
  "buka-toples-plastik": "🏺",
  "lambaian-tangan-dadah": "👋",
  "buka-halaman-buku-tebal": "📖",
  "tarik-mainan-bertali": "🧵",
  "susun-kotak-makanan-plastik": "🍱",
  "putar-tutup-panci": "🍳",
  "cilukba-balik-pintu": "🚪",
  "menyisir-rambut-boneka": "🧸",
  "pasang-tutup-wadah-cocok": "📦",
  "cari-boneka-bersembunyi": "🧸",
  "sortir-bola-dua-warna": "🔴",
  "koki-cilik-aduk-sup": "🍲",
  "lap-meja-bantu-ibu": "🧽",
  "bisik-kata-rahasia": "🤫",
  "piramida-enam-gelas": "🥛",
  "tebak-gambar-di-buku": "📚",
  "bicara-lewat-tabung-kardus": "📢",
  "cium-aroma-buah-segar": "🍊",
  "tos-lima-jari": "✋",
  "raba-sisir-bulu": "🪮",
  "tepuk-kasur-lantai": "🛏️",
  "kain-goyang-angin": "🌬️",
  "tengkurap-di-dada-ayah": "🫂",
  "sentuh-es-batu-nampan": "🧊",
  "putar-roda-mainan": "🚗",
  "menatap-bunga-taman": "🌺",
  "meremas-kapas-kering": "🐑",
  "goyang-botol-kacang": "🪇",
  "duduk-di-bantal-donat": "🍩",
  "merayap-lintas-tikar": "🏁",
  "pegang-dua-benda-lepas-satu": "🧩",
  "jatuhkan-sendok-ke-lantai": "🥄",
  "meniru-gerakan-tepuk-perut": "👶",
  "mencium-pipi-boneka": "🧸",
  "mengaduk-air-dengan-sendok": "🥣",
  "meniru-suara-kendaraan": "🚗",
  "memasukkan-koin-kardus-celengan": "🪙",
  "mengelompokkan-benda-besar-kecil": "⚽",
  "berjalan-jinjit-di-atas-garis": "📏",
  "membuka-bungkus-kertas-kado": "🎁",
  "berjalan-membawa-mangkuk-isi": "🥣",
  "bermain-cilukba-cermin-kain": "🪞",
  "menendang-balon-gantung": "🎈",
  "mengelus-bulu-boneka": "🧸",
  "meraba-sikat-gigi-bayi": "🪥",
  "pantulan-cahaya-dinding": "🔦",
  "meremas-daun-pisang": "🍃",
  "merayap-melewati-bantal-guling": "🏔️",
  "meraba-tepung-dalam-plastik": "🥟",
  "meniru-suara-hewan-cerita": "🐱",
  "tarik-pita-dari-lubang-wadah": "🎀",
  "bermain-cilukba-cermin": "🪞",
  "menggoyangkan-gelang-gemerincing": "🔔",
  "meraih-gelas-plastik-susun": "🥤",
  "tuang-beras-gelas": "🍚",
  "raba-beras-nampan": "🍚"
}
