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
          "Tepuk berirama sambil menyebut namanya riang",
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
          "Tirukan suara rintik hujan: tik tik tik",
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
          "Sambil menyebut nama anggota tubuh dengan riang",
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
          "\"Tepuk bantal yang empuk!\"",
          "\"Ayo tepuk dua tangan bersama!\"",
          "\"Hebat tenaga tanganmu!\""
      ],
      "skills": [
          "motorik-kasar",
          "sensorik"
      ],
      "ifNotInterested": [
          "Letakkan mainan di atas bantal agar membal saat ditepuk",
          "Gunakan tepukan tangan berirama gembira",
          "Ganti bantal dengan kardus tertutup"
      ],
      "variation": "Tepuk bantal secara bergantian: orang tua sekali, lalu anak sekali."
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
          "Buka alas kaki si kecil agar telapak kakinya langsung menyentuh rumput.",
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
          "Ucapkan kata-kata riang mengikuti irama ketukan"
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
          "Ajak bercakap-cakap dengan nada lembut"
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
      "title": "Guling Handuk Lembut",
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
      "title": "Jinjit Menggapai Langit",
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
          "Beri tepukan tangan bertempo riang"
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
          "Letakkan mainan bola kecil di ujung kardus untuk diambil"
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
          "Ketuk mengikuti hitungan ritmis ceria"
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
          "Ucapkan kalimat semangat: yuk rapikan mainan!"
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
          "Lakukan sambil menyebut ritme kata-kata riang",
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
          "Katakan kata berirama: wusss terbang tinggi!"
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
          "Ajak bicara dengan suara lembut penuh kasih"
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
          "Ucapkan kata berirama bersama mengikuti ketukan bunyi marakas buatan."
      ],
      "parentScript": [
          "\"Goyang marakasnya: crik crik crik!\"",
          "\"Bunyi ritmisnya seru sekali!\"",
          "\"Goyang ke atas, goyang ke bawah!\"",
          "\"Hebat anak pintar Bunda!\""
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
          "Gunakan tepuk tangan berirama riang"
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
      "variation": "Pura-pura menidurkan boneka di atas bantal kecil sambil berbisik lembut penuh kasih sayang."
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
          "Ajak anak tersenyum dan rasakan getaran suara saat Bunda berbicara lembut dekat dengannya."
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
          "\"Setiap tanganmu bergerak, dia berbunyi kerincing!\"",
          "\"Sekarang di kaki ya, tendang yang kuat!\"",
          "\"Hebat sekali koordinasi tangan dan matamu.\""
      ],
      "skills": [
          "sebab-akibat",
          "sensorik"
      ],
      "ifNotInterested": [
          "Pegang gelang dan goyangkan di depan matanya",
          "Pakaikan hanya di kaki sambil tersenyum riang",
          "Tepukkan kedua tangannya perlahan"
      ],
      "variation": "Tepuk tanganlah mengikuti irama gerakan gelang si kecil."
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
  },
  {
      "id": "gulingkan-bola-ke-jari-kaki",
      "title": "Gulingkan Bola ke Jari Kaki",
      "ageBuckets": [
          "6-9"
      ],
      "durationMin": 5,
      "energy": "calm",
      "location": "indoor",
      "materials": [
          "bola"
      ],
      "prep": "none",
      "steps": [
          "Baringkan si kecil di atas matras empuk dengan nyaman.",
          "Gulingkan bola karet atau bola kain lembut dari pangkal paha menuju ujung jari kakinya.",
          "Sentuhkan bola ke telapak kakinya sambil berucap ceria: \"Sentuh jemari!\"",
          "Biarkan si kecil mencoba menendang atau menghentakkan kakinya."
      ],
      "parentScript": [
          "\"Bolanya menggelinding turun: sreeet!\"",
          "\"Sentuh jari kaki adik, geli ya?\"",
          "\"Ayo tendang bolanya pelan-pelan!\"",
          "\"Wah, kaki adik kuat sekali!\""
      ],
      "skills": [
          "sensorik",
          "motorik-kasar",
          "sebab-akibat"
      ],
      "ifNotInterested": [
          "Ganti arah gelinding ke bagian lengan dan tangan",
          "Gunakan bola dengan tekstur berbeda yang lembut",
          "Ucapkan kata berirama saat bola digulingkan"
      ],
      "variation": "Gulingkan bola di atas punggung si kecil saat tummy time."
  },
  {
      "id": "intip-wajah-dari-kardus",
      "title": "Intip Wajah dari Balik Kardus",
      "ageBuckets": [
          "6-9",
          "9-12"
      ],
      "durationMin": 5,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "kardus"
      ],
      "prep": "minimal",
      "steps": [
          "Siapkan selembar karton atau sisi kardus bersih yang dipotong pipih.",
          "Duduk berhadapan dengan si kecil dalam posisi duduk atau tengkurap.",
          "Sembunyikan wajah Anda di balik kardus, lalu intip dari sisi samping sambil berucap \"Cilukba!\".",
          "Tersenyumlah lebar saat tatapan mata si kecil menemukan wajah Anda."
      ],
      "parentScript": [
          "\"Mana Bunda?\"",
          "\"Ciluk... baa! Ada Bunda di samping kardus!\"",
          "\"Adik tersenyum manis sekali.\"",
          "\"Kita main intip lagi ya!\""
      ],
      "skills": [
          "sosial-emosional",
          "bahasa",
          "kognitif"
      ],
      "ifNotInterested": [
          "Buat lubang bulat kecil di tengah kardus untuk mengintip",
          "Dekatkan jarak wajah Anda dengan kardus",
          "Tirukan suara burung ceria saat muncul"
      ],
      "variation": "Biarkan si kecil memegang tepi kardus dan menariknya ke samping."
  },
  {
      "id": "genggam-balok-dua-tangan",
      "title": "Genggam Balok Dua Tangan",
      "ageBuckets": [
          "6-9",
          "9-12"
      ],
      "durationMin": 5,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "balok"
      ],
      "prep": "none",
      "steps": [
          "Dudukkan si kecil dengan sandaran bantal yang stabil.",
          "Sodorkan satu balok kayu halus atau balok spons ke tangan kanannya.",
          "Setelah tergenggam, sodorkan balok kedua ke arah tangan kirinya.",
          "Amati usahanya mempertahankan genggaman di kedua tangannya secara bersamaan."
      ],
      "parentScript": [
          "\"Ini balok warna kuning untuk tangan kanan.\"",
          "\"Satu lagi balok merah untuk tangan kiri.\"",
          "\"Pegang erat dengan jari-jarimu ya.\"",
          "\"Hebat, dua tangan sudah memegang balok!\""
      ],
      "skills": [
          "motorik-halus",
          "sensorik"
      ],
      "ifNotInterested": [
          "Ketukkan kedua balok di depan anak agar bersuara dulu",
          "Mulai dengan satu balok yang berukuran lebih ramping",
          "Letakkan balok di telapak tangannya secara bergantian"
      ],
      "variation": "Ajak anak mempertemukan kedua balok hingga saling bersentuhan."
  },
  {
      "id": "sentuhan-gelas-air-sejuk",
      "title": "Sentuhan Gelas Air Sejuk",
      "ageBuckets": [
          "6-9"
      ],
      "durationMin": 5,
      "energy": "calm",
      "location": "indoor",
      "materials": [
          "gelas"
      ],
      "prep": "minimal",
      "steps": [
          "Isi gelas plastik bersih dengan air sejuk (bukan es dingin).",
          "Pastikan permukaan luar gelas bersih dan kering.",
          "Tempelkan perlahan dinding gelas yang sejuk ke telapak tangan atau pipi si kecil.",
          "Amati respons terkejut dan rasa penasarannya terhadap sensasi dingin."
      ],
      "parentScript": [
          "\"Wah, sejuk sekali permukaan gelasnya!\"",
          "\"Sentuh dengan telapak tanganmu sayang.\"",
          "\"Rasanya adem dan segar ya?\"",
          "\"Alhamdulillah, nikmat sejuk yang menyegarkan.\""
      ],
      "skills": [
          "sensorik",
          "bahasa"
      ],
      "ifNotInterested": [
          "Sentuhkan ke punggung tangan Anda terlebih dahulu",
          "Ganti dengan air suam-suam kuku yang hangat",
          "Biarkan anak memegang pegangan atau bibir gelas plastik"
      ],
      "variation": "Bandingkan dengan gelas plastik lain yang berisi air suam kuku."
  },
  {
      "id": "remas-kertas-roti-berbisik",
      "title": "Remas Kertas Bersuara Lembut",
      "ageBuckets": [
          "6-9"
      ],
      "durationMin": 5,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "kertas"
      ],
      "prep": "none",
      "steps": [
          "Siapkan selembar kertas roti atau kertas bersih yang aman dan bebas tinta tajam.",
          "Remas perlahan di dekat si kecil hingga menghasilkan bunyi gemerisik lembut.",
          "Berikan ujung kertas ke jemari si kecil dan biarkan ia meremasnya sendiri.",
          "Awasi selalu agar kertas tidak dimasukkan ke dalam mulut."
      ],
      "parentScript": [
          "\"Kres, kres, kres suara kertasnya!\"",
          "\"Remas dengan jemari mungilmu.\"",
          "\"Bunyinya gemerisik lucu ya.\"",
          "\"Hebat genggaman tangan adik!\""
      ],
      "skills": [
          "motorik-halus",
          "sensorik",
          "auditori"
      ],
      "ifNotInterested": [
          "Gerakkan kertas seperti kipas lembut berangin ke arah anak",
          "Remas kertas menjadi bola padat",
          "Sentuhkan permukaan halus kertas ke pipinya"
      ],
      "variation": "Sembunyikan mainan kecil di balik lipatan kertas lalu buka perlahan."
  },
  {
      "id": "usap-kain-lembut-ke-wajah",
      "title": "Usap Kain Lembut ke Wajah",
      "ageBuckets": [
          "6-9"
      ],
      "durationMin": 5,
      "energy": "calm",
      "location": "indoor",
      "materials": [
          "kain"
      ],
      "prep": "none",
      "steps": [
          "Pilih kain katun atau saputangan bayi yang sangat lembut dan bersih.",
          "Usapkan kain secara perlahan melintasi kening, pipi, dan hidung si kecil.",
          "Bicaralah dengan bisikan lembut yang menenangkan saat kain meluncur.",
          "Biarkan si kecil meraih dan memegang ujung kain."
      ],
      "parentScript": [
          "\"Kainnya halus menyentuh pipi adik.\"",
          "\"Usap lembut kening anak Bunda yang pintar.\"",
          "\"Rasanya nyaman dan tenang ya.\"",
          "\"Senyum adik manis sekali hari ini.\""
      ],
      "skills": [
          "sensorik",
          "sosial-emosional"
      ],
      "ifNotInterested": [
          "Usapkan kain ke bagian tangan atau telapak kaki",
          "Gunakan kain rajut yang bertekstur sedikit bergelombang",
          "Lakukan sambil memeluk si kecil di dada"
      ],
      "variation": "Tutup sebentar mata si kecil dengan kain tipis lalu angkat dengan lembut."
  },
  {
      "id": "ketuk-pantulan-wadah-plastik",
      "title": "Ketuk Pantulan Wadah Plastik",
      "ageBuckets": [
          "6-9",
          "9-12"
      ],
      "durationMin": 5,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "wadah"
      ],
      "prep": "none",
      "steps": [
          "Letakkan wadah atau baskom plastik terbalik di depan si kecil yang sedang duduk.",
          "Tepuk bagian dasar wadah dengan telapak tangan terbuka: \"Tuk tuk tuk!\".",
          "Bimbing tangan si kecil untuk ikut menepuk permukaan wadah yang membal.",
          "Dengarkan resonansi bunyi tabung plastik yang mengasyikkan."
      ],
      "parentScript": [
          "\"Tuk, tuk, tuk suara wadahnya!\"",
          "\"Ayo tepuk dengan telapak tanganmu.\"",
          "\"Bunyi ketukanmu riang sekali!\"",
          "\"Pintar, tepuk lagi bersama Bunda!\""
      ],
      "skills": [
          "motorik-kasar",
          "sensorik",
          "sebab-akibat"
      ],
      "ifNotInterested": [
          "Letakkan mainan kain di atas wadah agar terpental saat ditepuk",
          "Tepuk dengan tempo cepat lalu perlahan",
          "Balik wadah dan jadikan mangkuk penampung"
      ],
      "variation": "Gunakan dua wadah plastik dengan ukuran berbeda untuk variasi nada ketuk."
  },
  {
      "id": "guling-di-atas-bantal-panjang",
      "title": "Guling di Atas Bantal Panjang",
      "ageBuckets": [
          "6-9"
      ],
      "durationMin": 5,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "bantal"
      ],
      "prep": "minimal",
      "steps": [
          "Letakkan bantal guling empuk di atas karpet bersih.",
          "Baringkan tubuh si kecil melintang di atas guling dengan dada bertumpu lembut.",
          "Pegang pinggangnya dengan erat dan goyangkan tubuhnya maju-mundur perlahan.",
          "Ajak si kecil melatih kekuatan otot leher dan bahunya sambil tersenyum."
      ],
      "parentScript": [
          "\"Maju ke depan, mundur ke belakang!\"",
          "\"Angkat kepalamu tinggi-tinggi sayang!\"",
          "\"Bantalnya empuk menopang tubuhmu.\"",
          "\"Kuat sekali leher dan tangan adik!\""
      ],
      "skills": [
          "motorik-kasar",
          "keseimbangan"
      ],
      "ifNotInterested": [
          "Letakkan mainan warna kontras di lantai depan matras",
          "Goyang perlahan ke kanan dan kiri",
          "Cium pipinya setiap kali tubuhnya bergerak maju"
      ],
      "variation": "Bantu si kecil menumpukan kedua telapak tangannya di lantai."
  },
  {
      "id": "goyangkan-kantong-plastik-gelembung",
      "title": "Goyangkan Plastik Berisi Udara",
      "ageBuckets": [
          "6-9"
      ],
      "durationMin": 5,
      "energy": "calm",
      "location": "indoor",
      "materials": [
          "plastik"
      ],
      "prep": "minimal",
      "steps": [
          "Tiup sedikit udara ke dalam kantong plastik ziploc tebal lalu kunci sangat rapat.",
          "Pegang kantong plastik dan gerakkan perlahan di hadapan mata si kecil.",
          "Biarkan si kecil menyentuh kantong empuk yang membal seperti bantal angin.",
          "Dampingi ketat agar kantong tidak dibuka atau dimasukkan ke mulut."
      ],
      "parentScript": [
          "\"Ini kantong bantal angin empuk.\"",
          "\"Sentuh dengan jarimu: nyess membal!\"",
          "\"Ada udara di dalamnya.\"",
          "\"Pegang yang erat dengan tanganmu!\""
      ],
      "skills": [
          "sensorik",
          "motorik-halus"
      ],
      "ifNotInterested": [
          "Tekankan jari Anda membuat lekukan lucu di permukaan plastik",
          "Goyangkan plastik hingga berbunyi desir pelan",
          "Selipkan potongan kertas warna-warni di dalam kantong"
      ],
      "variation": "Letakkan di bawah telapak kaki anak saat posisi berbaring telentang."
  },
  {
      "id": "sentuhan-air-suam-kuku-hangat",
      "title": "Sentuhan Air Suam Kuku Hangat",
      "ageBuckets": [
          "6-9"
      ],
      "durationMin": 5,
      "energy": "calm",
      "location": "indoor",
      "materials": [
          "wadah"
      ],
      "prep": "minimal",
      "steps": [
          "Siapkan semangkuk kecil air suam-suam kuku yang nyaman dan aman bagi kulit bayi.",
          "Celupkan ujung jari-jemari tangan si kecil ke dalam air.",
          "Kecipak pelan permukaan air agar tercipta riak gelombang kecil.",
          "Keringkan dengan handuk lembut sambil memuji ketenangan si kecil."
      ],
      "parentScript": [
          "\"Airnya hangat dan nyaman di tangan.\"",
          "\"Kecipak air pelan-pelan: kecipak kecipuk!\"",
          "\"Segar sekali sentuhan air ini.\"",
          "\"Alhamdulillah, nikmat air yang bersih.\""
      ],
      "skills": [
          "sensorik",
          "sosial-emosional"
      ],
      "ifNotInterested": [
          "Gunakan spons mandi lembut yang sudah dibasahi air hangat",
          "Sentuhkan ke telapak kakinya terlebih dahulu",
          "Percikkan setetes air ke punggung tangannya"
      ],
      "variation": "Ajak anak menepuk air hingga memercik lembut di dalam mangkuk."
  },
  {
      "id": "bayangan-tangan-di-tembok",
      "title": "Bayangan Tangan di Dinding",
      "ageBuckets": [
          "6-9"
      ],
      "durationMin": 5,
      "energy": "calm",
      "location": "indoor",
      "materials": [],
      "prep": "none",
      "steps": [
          "Duduk di ruangan dengan penerangan lampu satu arah yang menghasilkan bayangan jelas di dinding.",
          "Gerakkan jemari tangan Anda membentuk bayangan burung mengepakkan sayap.",
          "Ajak pandangan mata si kecil mengikuti gerak bayangan di dinding.",
          "Bimbing tangan mungil si kecil ikut bergerak menciptakan bayangannya sendiri."
      ],
      "parentScript": [
          "\"Lihat di dinding, ada bayangan tangan melambai!\"",
          "\"Terbang tinggi seperti burung: kepak kepak!\"",
          "\"Sekarang tangan adik yang bergerak di dinding.\"",
          "\"Mata adik awas sekali memperhatikan!\""
      ],
      "skills": [
          "sensorik",
          "visual",
          "kognitif"
      ],
      "ifNotInterested": [
          "Dekatkan tangan ke lampu agar bayangannya membesar",
          "Tirukan suara kepakan angin yang lembut",
          "Gerakkan boneka kecil sebagai pengganti tangan"
      ],
      "variation": "Lakukan sambil bersandar santai di kasur sebelum tidur siang."
  },
  {
      "id": "cermin-senyum-gigi-pertama",
      "title": "Cermin Senyum Pertama",
      "ageBuckets": [
          "6-9"
      ],
      "durationMin": 5,
      "energy": "calm",
      "location": "indoor",
      "materials": [],
      "prep": "none",
      "steps": [
          "Gendong si kecil berdiri di depan cermin dinding besar.",
          "Tunjuk bayangan wajah si kecil di cermin lalu sebut namanya dengan gembira.",
          "Dekatkan wajah Anda berdampingan dengan wajah si kecil dan tersenyumlah bersama.",
          "Lambaikan tangan Anda ke arah pantulan cermin."
      ],
      "parentScript": [
          "\"Siapa anak pintar di dalam cermin?\"",
          "\"Ini adik manis bersama Bunda!\"",
          "\"Lihat senyumnya yang berseri-seri.\"",
          "\"Halo bayangan di cermin, dadah!\""
      ],
      "skills": [
          "sosial-emosional",
          "visual",
          "bahasa"
      ],
      "ifNotInterested": [
          "Tempelkan stiker cerah di pipi Anda untuk menarik perhatiannya ke cermin",
          "Kecup pipinya di depan cermin",
          "Pakaikan topi lucu pada si kecil saat bercermin"
      ],
      "variation": "Sentuhkan tangan si kecil langsung ke kaca cermin yang sejuk."
  },
  {
      "id": "petikan-jari-berirama",
      "title": "Petikan Jari Berirama",
      "ageBuckets": [
          "6-9"
      ],
      "durationMin": 5,
      "energy": "chill",
      "location": "indoor",
      "materials": [],
      "prep": "none",
      "steps": [
          "Duduk santai berhadapan dengan si kecil dalam jarak pandang yang dekat.",
          "Petikkan jari atau jentikkan lidah Anda berirama: \"Tik tik tik, klok klok klok!\".",
          "Gerakkan suara dari sisi telinga kanan si kecil, lalu berpindah ke sisi telinga kirinya.",
          "Amati bagaimana si kecil menolehkan kepalanya mencari sumber bunyi."
      ],
      "parentScript": [
          "\"Dengar bunyinya di telinga kanan: tik tik!\"",
          "\"Sekarang pindah ke telinga kiri: tik tik!\"",
          "\"Pintar menoleh mencari suara Bunda.\"",
          "\"Telinga mungil ciptaan Tuhan yang luar biasa!\""
      ],
      "skills": [
          "sensorik",
          "auditori",
          "kognitif"
      ],
      "ifNotInterested": [
          "Gunakan suara bisikan lembut memanggil namanya",
          "Kombinasikan dengan tepukan dua telapak tangan perlahan",
          "Kecup telinganya setelah anak menoleh"
      ],
      "variation": "Lakukan sambil melafalkan kata-kata berima yang lembut."
  },
  {
      "id": "susun-dua-balok-jatuh",
      "title": "Susun Dua Balok Lalu Runtuhkan",
      "ageBuckets": [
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
          "Duduk bersila di lantai bersama si kecil.",
          "Susun dua buah balok menjadi menara kecil di depan si kecil.",
          "Katakan dengan ekspresi antisipasi: \"Tinggi sekali menaranya...\".",
          "Ajak si kecil meruntuhkan menara balok dengan sentuhan tangannya: \"Bruuuk!\"."
      ],
      "parentScript": [
          "\"Satu balok di bawah, satu balok di atas.\"",
          "\"Ayo sentuh baloknya: bruuuk! Jatuh deh!\"",
          "\"Hahaha, baloknya roboh ke lantai!\"",
          "\"Kita susun lagi menaranya yuk!\""
      ],
      "skills": [
          "sebab-akibat",
          "motorik-kasar",
          "sosial-emosional"
      ],
      "ifNotInterested": [
          "Susun tiga balok spons yang lebih tinggi",
          "Runtuhkan balok menggunakan dorongan bola kecil",
          "Buat ekspresi kaget yang lucu saat balok jatuh"
      ],
      "variation": "Beri kesempatan anak mencoba menaruh balok kedua di atas balok pertama."
  },
  {
      "id": "dorong-mobil-kardus-tali",
      "title": "Tarik Mobil Kardus Mini",
      "ageBuckets": [
          "9-12",
          "12-18"
      ],
      "durationMin": 10,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "kardus"
      ],
      "prep": "minimal",
      "steps": [
          "Siapkan kotak kardus bekas kecil dan lubangi satu sisinya.",
          "Ikat seutas tali rafia atau kain pada lubang tersebut sebagai tuas penarik.",
          "Letakkan satu mainan boneka di dalam kardus.",
          "Tarik tali pelan-pelan di hadapan si kecil lalu berikan talinya ke tangannya."
      ],
      "parentScript": [
          "\"Kardusnya jalan seperti kereta tut tut tut!\"",
          "\"Tarik talinya sayang, bawa boneka jalan-jalan.\"",
          "\"Ayo maju ke depan!\"",
          "\"Hebat, mobil kardus adik melaju kencang!\""
      ],
      "skills": [
          "motorik-kasar",
          "sebab-akibat",
          "kognitif"
      ],
      "ifNotInterested": [
          "Dorong kardus langsung tanpa menggunakan tali",
          "Taruh mainan yang berbunyi kerincing di dalamnya",
          "Tarik kardus bersama-sama sambil bersorak riang"
      ],
      "variation": "Gunakan kardus lebih besar dan ajak anak mendorongnya saat belajar berdiri."
  },
  {
      "id": "tangkap-gelinding-bola-karpet",
      "title": "Tangkap Gelinding Bola di Karpet",
      "ageBuckets": [
          "9-12"
      ],
      "durationMin": 5,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "bola"
      ],
      "prep": "none",
      "steps": [
          "Duduk di lantai dengan kaki terbuka membentuk segitiga berhadapan dengan si kecil.",
          "Gulingkan bola berukuran sedang secara perlahan tepat ke arah pangkuannya.",
          "Tunggu si kecil menahan bola dengan kedua tangannya.",
          "Dorong anak untuk mendorong balik bola ke arah Anda."
      ],
      "parentScript": [
          "\"Bola meluncur ke arah adik: sreeet!\"",
          "\"Tangkap bolanya: hap!\"",
          "\"Dorong kembali ke Bunda yuk.\"",
          "\"Pintar sekali oper-operan bola berdua!\""
      ],
      "skills": [
          "motorik-kasar",
          "sosial-emosional",
          "sebab-akibat"
      ],
      "ifNotInterested": [
          "Perpendek jarak duduk hingga hanya berjarak satu jengkal",
          "Gunakan bola bertekstur kerut atau bunyi",
          "Pegang tangannya untuk bersama-sama mendorong bola"
      ],
      "variation": "Gulingkan bola melintasi lorong dua guling bantal."
  },
  {
      "id": "susun-tumpuk-tiga-gelas",
      "title": "Tumpuk Tiga Gelas Plastik",
      "ageBuckets": [
          "9-12",
          "12-18"
      ],
      "durationMin": 5,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "gelas"
      ],
      "prep": "none",
      "steps": [
          "Sediakan tiga gelas plastik yang ukurannya bisa saling masuk bersarang.",
          "Keluarkan gelas satu per satu di lantai.",
          "Tunjukkan cara memasukkan gelas kecil ke dalam gelas yang lebih besar.",
          "Biarkan anak membongkar susunan gelas dan mencoba memasukkannya kembali."
      ],
      "parentScript": [
          "\"Gelas kecil masuk ke gelas besar: plung!\"",
          "\"Muat di dalam ya?\"",
          "\"Sekarang adik coba tumpuk gelasnya.\"",
          "\"Teliti sekali jemari tangan anak Bunda!\""
      ],
      "skills": [
          "motorik-halus",
          "kognitif",
          "sebab-akibat"
      ],
      "ifNotInterested": [
          "Tumpuk gelas secara terbalik membentuk piramida",
          "Ketukkan dua gelas menghasilkan bunyi klotok",
          "Sembunyikan benda kecil di bawah gelas terbalik"
      ],
      "variation": "Beri warna gelas yang berbeda agar anak mengenali susunan warnanya."
  },
  {
      "id": "celup-sendok-ke-mangkuk-air",
      "title": "Celup Sendok ke Mangkuk Air",
      "ageBuckets": [
          "9-12"
      ],
      "durationMin": 5,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "sendok",
          "wadah"
      ],
      "prep": "minimal",
      "steps": [
          "Isi mangkuk plastik dengan sedikit air matang.",
          "Berikan sendok makan plastik kepada si kecil.",
          "Contohkan mencelupkan kepala sendok ke dalam air lalu mengangkatnya: \"Kecipak!\".",
          "Perhatikan tetesan air yang jatuh dari sendok kembali ke mangkuk."
      ],
      "parentScript": [
          "\"Celup sendoknya ke air: kecipak!\"",
          "\"Angkat sendoknya: ada tetesan air jatuh, tik tik tik.\"",
          "\"Ayo aduk airnya pelan-pelan.\"",
          "\"Hebat tangan adik memegang sendok tegak!\""
      ],
      "skills": [
          "motorik-halus",
          "sensorik",
          "sebab-akibat"
      ],
      "ifNotInterested": [
          "Taruh sebutir potongan apel atau wortel kukus di mangkuk untuk disendok",
          "Gunakan sendok kayu yang menghasilkan bunyi beda",
          "Ganti air dengan potongan spons basah"
      ],
      "variation": "Ajak anak mengetukkan sendok ke dasar mangkuk di dalam air."
  },
  {
      "id": "merobek-kertas-lembaran-panjang",
      "title": "Merobek Kertas Lembaran Bersih",
      "ageBuckets": [
          "9-12",
          "12-18"
      ],
      "durationMin": 5,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "kertas"
      ],
      "prep": "none",
      "steps": [
          "Beri sedikit sobekan awal pada selembar kertas bersih.",
          "Ajak si kecil memegang sisi kanan dan kiri sobekan dengan kedua tangannya.",
          "Bantu menggerakkan satu tangan ke depan dan satu tangan ke belakang: \"Sreeet!\".",
          "Dengarkan bunyi kertas terobek dan amati rasa bangganya."
      ],
      "parentScript": [
          "\"Tarik ke depan dan belakang: sreeet!\"",
          "\"Kertasnya terbelah dua!\"",
          "\"Hebat kekuatan jemari tangan adik.\"",
          "\"Kumpulkan robekan kertasnya jadi satu yuk!\""
      ],
      "skills": [
          "motorik-halus",
          "sensorik",
          "sebab-akibat"
      ],
      "ifNotInterested": [
          "Gunakan kertas tisu tebal yang lebih mudah disobek",
          "Remas robekan kertas menjadi bola-bola kecil",
          "Contohkan dengan ekspresi suara terkejut yang riang"
      ],
      "variation": "Masukkan robekan kertas ke dalam toples plastik transparan."
  },
  {
      "id": "goyang-botol-kancing-warna",
      "title": "Goyang Botol Kancing Pelangi",
      "ageBuckets": [
          "9-12"
      ],
      "durationMin": 5,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "botol"
      ],
      "prep": "minimal",
      "steps": [
          "Masukkan 3–4 kancing baju berukuran besar warna-warni ke dalam botol plastik bening.",
          "Kencangkan tutup botol dan rekatkan lakban agar aman.",
          "Goyangkan botol di hadapan si kecil lalu letakkan di lantai agar menggelinding.",
          "Biarkan si kecil merangkak mengejar botol dan mengamati kancing di dalamnya."
      ],
      "parentScript": [
          "\"Kancing warna-warni menari di dalam botol!\"",
          "\"Klotak klotak bunyinya seru.\"",
          "\"Ayo kejar botolnya yang menggelinding!\"",
          "\"Pintar sekali merangkak cepat!\""
      ],
      "skills": [
          "motorik-kasar",
          "visual",
          "kognitif"
      ],
      "ifNotInterested": [
          "Gulingkan langsung ke arah kedua tangannya",
          "Dekatkan botol agar ia bisa melihat warna kancing lebih jelas",
          "Kocok botol mengikuti hitungan ritmis satu dua tiga"
      ],
      "variation": "Tambahkan sedikit air ke dalam botol agar gerakan kancing melambat."
  },
  {
      "id": "sembunyikan-boneka-di-balik-bantal",
      "title": "Sembunyikan Boneka di Balik Bantal",
      "ageBuckets": [
          "9-12"
      ],
      "durationMin": 5,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "boneka",
          "bantal"
      ],
      "prep": "none",
      "steps": [
          "Dudukkan si kecil di atas karpet bersama boneka kesukaannya.",
          "Di depan matanya, selipkan boneka di bawah bantal hingga menyisakan sedikit kakinya.",
          "Tanyakan dengan nada penasaran: \"Di mana bonekanya ya?\".",
          "Beri semangat saat si kecil mengangkat bantal dan menemukan bonekanya."
      ],
      "parentScript": [
          "\"Lho, ke mana boneka beruang pergi?\"",
          "\"Ada kaki kecil mengintip di balik bantal!\"",
          "\"Angkat bantalnya: ketemu! Yeeay!\"",
          "\"Pintar sekali menemukan mainan yang sembunyi!\""
      ],
      "skills": [
          "kognitif",
          "sebab-akibat",
          "sosial-emosional"
      ],
      "ifNotInterested": [
          "Biarkan sebagian besar badan boneka terlihat",
          "Goyangkan boneka sedikit dari balik bantal",
          "Angkat bantal bersama-sama dengan tangan Anda"
      ],
      "variation": "Sembunyikan boneka di bawah selimut kain tipis."
  },
  {
      "id": "titik-sentuh-balon-di-pipi",
      "title": "Sentuhan Balon Lembut di Kulit",
      "ageBuckets": [
          "9-12"
      ],
      "durationMin": 5,
      "energy": "calm",
      "location": "indoor",
      "materials": [
          "balon"
      ],
      "prep": "minimal",
      "steps": [
          "Tiup balon karet hingga kenyal dan ikat rapat.",
          "Pegang balon dan sentuhkan permukaannya yang halus secara perlahan ke pipi si kecil.",
          "Geser sentuhan balon ke lengan dan telapak tangannya.",
          "Biarkan si kecil menepuk permukaan balon dengan kedua tangannya."
      ],
      "parentScript": [
          "\"Balonnya bulat dan licin halus.\"",
          "\"Sentuh pipi adik: kenyal-kenyal empuk!\"",
          "\"Tepuk pelan balonnya: tuk tuk tuk!\"",
          "\"Senyum adik ceria sekali bermain balon.\""
      ],
      "skills": [
          "sensorik",
          "motorik-halus"
      ],
      "ifNotInterested": [
          "Sentuhkan ke telapak kakinya",
          "Pantulkan balon pelan di lantai berkarpet",
          "Sebut warna balon dan hitung balon dengan riang"
      ],
      "variation": "Beri sedikit beras di dalam balon sebelum ditiup agar berbunyi gemerisik saat disentuh."
  },
  {
      "id": "merangkak-lintas-tiga-bantal",
      "title": "Mendaki Bukit Bantal Empuk",
      "ageBuckets": [
          "9-12"
      ],
      "durationMin": 10,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "bantal"
      ],
      "prep": "minimal",
      "steps": [
          "Tata 2–3 bantal lantai bertumpuk mendatar membentuk rintangan empuk.",
          "Letakkan mainan menarik di seberang tumpukan bantal.",
          "Ajak si kecil merangkak naik dan menuruni bukit bantal untuk meraih mainannya.",
          "Jaga dan dampingi di sampingnya agar si kecil merasa aman."
      ],
      "parentScript": [
          "\"Ayo daki bukit bantal yang empuk!\"",
          "\"Naik ke atas, merangkak perlahan-lahan.\"",
          "\"Hebat, kaki dan tangan adik kuat melangkah!\"",
          "\"Hore, berhasil dapat mainannya di seberang!\""
      ],
      "skills": [
          "motorik-kasar",
          "keseimbangan",
          "kognitif"
      ],
      "ifNotInterested": [
          "Gunakan hanya satu bantal tipis terlebih dahulu",
          "Pegang kedua ketiaknya memberi bantuan dorongan",
          "Duduk di seberang bantal dan rentangkan tangan menyambutnya"
      ],
      "variation": "Tambahkan selimut di atas bantal untuk menciptakan sensasi licin yang berbeda."
  },
  {
      "id": "tepuk-tangan-irama-bergantian",
      "title": "Tepuk Tangan Irama Ceria",
      "ageBuckets": [
          "9-12"
      ],
      "durationMin": 5,
      "energy": "chill",
      "location": "indoor",
      "materials": [],
      "prep": "none",
      "steps": [
          "Duduk berhadapan setinggi mata si kecil.",
          "Contohkan bertepuk tangan dengan irama ceria: \"Prok prok prok!\".",
          "Raih kedua telapak tangan si kecil dan bimbing menepuk bersama secara lembut.",
          "Lepaskan tangan dan biarkan si kecil bertepuk tangan sendiri."
      ],
      "parentScript": [
          "\"Tepuk tangan gembira: prok prok prok!\"",
          "\"Satu dua tiga, tepuk tangan bersama!\"",
          "\"Hebat, adik sudah bisa tepuk tangan sendiri!\"",
          "\"Pintar sekali anak Bunda yang ceria!\""
      ],
      "skills": [
          "motorik-kasar",
          "sosial-emosional",
          "bahasa"
      ],
      "ifNotInterested": [
          "Tepukkan tangan Anda ke paha si kecil dengan lembut",
          "Gunakan hitungan satu-dua-tiga berirama gembira",
          "Lakukan gerakan tos telapak tangan"
      ],
      "variation": "Kombinasikan dengan lambaian tangan 'dadah-dadah' setelah bertepuk tangan."
  },
  {
      "id": "berdiri-topang-sofa-raih-mainan",
      "title": "Berdiri Bertopang Raih Mainan",
      "ageBuckets": [
          "9-12"
      ],
      "durationMin": 5,
      "energy": "active",
      "location": "indoor",
      "materials": [],
      "prep": "none",
      "steps": [
          "Dudukkan si kecil di lantai dekat tepi sofa yang stabil.",
          "Letakkan mainan favorit di atas permukaan dudukan sofa.",
          "Beri semangat saat si kecil mengangkat badannya dan berdiri bertumpu pada sofa.",
          "Topang pinggulnya dengan tangan Anda untuk menjaga keseimbangan."
      ],
      "parentScript": [
          "\"Ayo berdiri, topang tanganmu di sofa empuk!\"",
          "\"Kaki kuat berdiri tegak, hap!\"",
          "\"Raih mainan kesukaanmu di atas sofa.\"",
          "\"Masya Allah, anak Bunda sudah pintar berdiri!\""
      ],
      "skills": [
          "motorik-kasar",
          "keseimbangan"
      ],
      "ifNotInterested": [
          "Bantu dorong pantatnya pelan ke atas",
          "Dekatkan mainan ke tepi depan sofa",
          "Duduk tepat di sampingnya sambil memeluk pinggangnya"
      ],
      "variation": "Geser mainan sedikit ke samping agar si kecil melangkah menyamping (cruising)."
  },
  {
      "id": "cium-wangi-daun-jeruk",
      "title": "Cium Aroma Daun Segar",
      "ageBuckets": [
          "9-12"
      ],
      "durationMin": 5,
      "energy": "calm",
      "location": "indoor",
      "materials": [],
      "prep": "minimal",
      "steps": [
          "Ambil selembar daun jeruk atau daun pandan bersih dari dapur.",
          "Remas sedikit daun tersebut hingga aromanya keluar harum segar.",
          "Dekatkan ke hidung Anda dan contohkan menghirup napas panjang: \"Hhhhm... harum!\".",
          "Dekatkan perlahan ke dekat hidung si kecil dan perhatikan reaksinya."
      ],
      "parentScript": [
          "\"Hirup aromanya sayang: hhhhm, harum sekali!\"",
          "\"Ini wangi segar daun alami ciptaan Tuhan.\"",
          "\"Segar ya baunya di hidung adik?\"",
          "\"Sentuh daun hijaunya yang halus.\""
      ],
      "skills": [
          "sensorik",
          "penciuman",
          "bahasa"
      ],
      "ifNotInterested": [
          "Kibas-kibaskan daun di depan wajahnya agar semilir wanginya terasa",
          "Ganti dengan irisan buah pisang matang yang manis",
          "Biarkan anak meraba daunnya terlebih dahulu"
      ],
      "variation": "Bandingkan aroma daun segar dengan aroma kulit buah jeruk."
  },
  {
      "id": "gelinding-bola-ke-gawang-kardus",
      "title": "Gulingkan Bola ke Gawang Kardus",
      "ageBuckets": [
          "12-18",
          "18-24"
      ],
      "durationMin": 10,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "kardus",
          "bola"
      ],
      "prep": "minimal",
      "steps": [
          "Gunting satu sisi kardus hingga membentuk lubang melengkung seperti gawang.",
          "Letakkan kardus di lantai berjarak 1 meter dari si kecil.",
          "Berikan bola dan contohkan menggelindingkannya masuk ke dalam gawang kardus: \"Gol!\".",
          "Ajak si kecil berlutut atau berdiri dan menggelindingkan bolanya sendiri."
      ],
      "parentScript": [
          "\"Lihat gawang kardus di depan!\"",
          "\"Ayo gulingkan bolanya lurus ke depan: sreeet!\"",
          "\"Masuk ke gawang, goool! Hebat sekali!\"",
          "\"Ambil bolanya lagi dan coba sekali lagi!\""
      ],
      "skills": [
          "motorik-kasar",
          "koordinasi-mata-tangan",
          "kognitif"
      ],
      "ifNotInterested": [
          "Dekatkan posisi gawang hanya berjarak 30 cm",
          "Gunakan bola yang lebih besar",
          "Duduk di samping kardus dan panggil namanya ceria"
      ],
      "variation": "Tantang anak menendang bola pelan menggunakan kaki ke arah gawang."
  },
  {
      "id": "menara-tiga-balok-kayu",
      "title": "Menara Tiga Balok Kayu",
      "ageBuckets": [
          "12-18"
      ],
      "durationMin": 10,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "balok"
      ],
      "prep": "none",
      "steps": [
          "Sediakan 3 buah balok kayu berukuran kubus yang sama.",
          "Letakkan balok pertama di lantai, lalu tumpuk balok kedua di atasnya.",
          "Berikan balok ketiga ke tangan anak dan arahkan meletakkannya di puncak menara.",
          "Tepuk tangan saat ketiga balok berdiri seimbang."
      ],
      "parentScript": [
          "\"Satu balok di bawah, dua di tengah...\"",
          "\"Taruh yang ketiga di paling atas: hap!\"",
          "\"Seimbang menara tingginya!\"",
          "\"Pintar sekali konsentrasi tangan adik!\""
      ],
      "skills": [
          "motorik-halus",
          "kognitif",
          "kesabaran"
      ],
      "ifNotInterested": [
          "Mulai dengan menara dua balok dulu",
          "Biarkan anak merobohkan menara yang Anda buat terlebih dahulu",
          "Gunakan balok dengan warna favoritnya"
      ],
      "variation": "Ajak anak menyusun balok secara mendatar membentuk barisan kereta api."
  },
  {
      "id": "baca-buku-tunjuk-gambar-kucing",
      "title": "Tunjuk Gambar Hewan di Buku",
      "ageBuckets": [
          "12-18"
      ],
      "durationMin": 10,
      "energy": "calm",
      "location": "indoor",
      "materials": [
          "buku"
      ],
      "prep": "none",
      "steps": [
          "Pangku si kecil dan buka buku tebal (board book) bergambar hewan.",
          "Tunjuk gambar kucing dengan telunjuk Anda: \"Mana kucing meong?\".",
          "Bimbing jari telunjuk si kecil menyentuh gambar kucing tersebut.",
          "Ucapkan suara kucing dengan riang bersama-sama: \"Meoong!\"."
      ],
      "parentScript": [
          "\"Lihat, ada kucing berbulu belang!\"",
          "\"Tunjuk dengan jarimu: di sini kucingnya!\"",
          "\"Kucingnya bersuara meoong manis sekali.\"",
          "\"Pintar anak Bunda mengenali gambar!\""
      ],
      "skills": [
          "bahasa",
          "kognitif",
          "sosial-emosional"
      ],
      "ifNotInterested": [
          "Tirukan suara hewan yang lucu dan mengejutkan",
          "Biarkan anak bebas membalik halaman buku sesukanya",
          "Tunjuk gambar benda sehari-hari seperti bola atau gelas"
      ],
      "variation": "Tanyakan: \"Mana sapi yang bunyinya mooo?\" dan biarkan anak mencari gambarnya."
  },
  {
      "id": "pindah-kancing-pakai-sendok",
      "title": "Pindah Kancing Besar dengan Sendok",
      "ageBuckets": [
          "12-18",
          "18-24"
      ],
      "durationMin": 10,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "sendok",
          "wadah"
      ],
      "prep": "minimal",
      "steps": [
          "Siapkan dua mangkuk plastik: satu berisi 4–5 kancing besar atau bola kapas, satu kosong.",
          "Berikan sendok makan plastik kepada si kecil.",
          "Contohkan menyendok satu kancing dan membawanya hati-hati ke mangkuk kosong.",
          "Beri waktu si kecil mencoba berkonsentrasi memindahkan benda tersebut."
      ],
      "parentScript": [
          "\"Sendok kancingnya perlahan: hap!\"",
          "\"Bawa terbang ke mangkuk sebelah: cemplung!\"",
          "\"Ayo jaga jangan sampai jatuh di jalan.\"",
          "\"Luar biasa fokus dan sabarnya anak Bunda!\""
      ],
      "skills": [
          "motorik-halus",
          "koordinasi-mata-tangan",
          "kemandirian"
      ],
      "ifNotInterested": [
          "Gunakan sendok sup yang lebih cekung dan lebar",
          "Ganti kancing dengan potongan biskuit bulat",
          "Bantu memegang pergelangan tangannya"
      ],
      "variation": "Gunakan sendok untuk memindahkan air sedikit demi sedikit."
  },
  {
      "id": "susun-piramida-tiga-gelas-terbalik",
      "title": "Susun Piramida Tiga Gelas",
      "ageBuckets": [
          "12-18"
      ],
      "durationMin": 5,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "gelas"
      ],
      "prep": "none",
      "steps": [
          "Letakkan dua gelas plastik terbalik berdampingan di lantai.",
          "Ambil gelas ketiga dan letakkan terbalik di atas kedua gelas tersebut membentuk piramida segitiga.",
          "Biarkan anak mengamati bentuk piramida sebelum merobohkannya.",
          "Ajak si kecil mencoba meletakkan gelas puncak sendiri."
      ],
      "parentScript": [
          "\"Dua gelas di bawah, satu gelas di atas.\"",
          "\"Bentuk piramida seperti bukit kecil!\"",
          "\"Ayo adik coba taruh gelasnya di atas.\"",
          "\"Hore, berhasil seimbang tidak jatuh!\""
      ],
      "skills": [
          "kognitif",
          "motorik-halus",
          "sebab-akibat"
      ],
      "ifNotInterested": [
          "Runtuhkan piramida dengan menggelindingkan bola kecil",
          "Gunakan gelas dengan gambar karakter yang ceria",
          "Mulai dengan menyusun dua gelas bertingkat tegak"
      ],
      "variation": "Sembunyikan mainan kecil di bawah salah satu gelas dasar piramida."
  },
  {
      "id": "genggam-dan-lempar-kaos-kaki",
      "title": "Lempar Bola Kaus Kaki ke Ember",
      "ageBuckets": [
          "12-18"
      ],
      "durationMin": 10,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "wadah"
      ],
      "prep": "minimal",
      "steps": [
          "Gulung sepasang kaus kaki bersih hingga menjadi bola empuk yang aman.",
          "Letakkan ember atau keranjang cucian di lantai dekat si kecil.",
          "Contohkan melempar bola kaus kaki ke dalam ember: \"Pluk!\".",
          "Beri bola kaus kaki ke tangan anak dan semangati untuk melemparnya."
      ],
      "parentScript": [
          "\"Pegang bola kaus kaki yang empuk.\"",
          "\"Ayunkan tanganmu ke depan: lempar!\"",
          "\"Pluk! Masuk tepat ke dalam keranjang!\"",
          "\"Hebat lemparan tangan adik!\""
      ],
      "skills": [
          "motorik-kasar",
          "koordinasi-mata-tangan",
          "sosial-emosional"
      ],
      "ifNotInterested": [
          "Dekatkan keranjang hingga menempel ke kaki anak",
          "Jatuhkan bersama-sama dari atas keranjang",
          "Gunakan ember dengan warna mencolok"
      ],
      "variation": "Mundur satu langkah ke belakang untuk melatih jarak lemparan."
  },
  {
      "id": "meremas-adonan-tepung-hangat",
      "title": "Meremas Adonan Tepung Lembut",
      "ageBuckets": [
          "12-18"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "plastik"
      ],
      "prep": "minimal",
      "steps": [
          "Campur sedikit tepung terigu, air suam kuku, dan tetes minyak kelapa hingga menjadi gumpalan lembut.",
          "Masukkan adonan ke dalam kantong ziploc tebal dan tutup rapat.",
          "Berikan ke tangan si kecil untuk diremas, ditekan, dan dipijat-pijat.",
          "Rasakan perubahan bentuk adonan yang elastis dan kenyal di dalam plastik."
      ],
      "parentScript": [
          "\"Remas adonan lembut dengan jemarimu!\"",
          "\"Pipihkan ke lantai: peyeeet!\"",
          "\"Teksturnya empuk dan kenyal sekali ya.\"",
          "\"Kuat sekali remasan jemari tangan adik!\""
      ],
      "skills": [
          "sensorik",
          "motorik-halus"
      ],
      "ifNotInterested": [
          "Bantu tekan adonan menggunakan telapak tangan Anda bersama anak",
          "Beri tetes pewarna makanan alami kuning atau hijau",
          "Gunakan cetakan wadah plastik untuk membuat cap bentuk"
      ],
      "variation": "Biarkan anak meremas langsung tanpa kantong plastik di atas nampan dengan pengawasan ketat."
  },
  {
      "id": "tiup-balon-lepas-terbang",
      "title": "Lihat Balon Terbang Meluncur",
      "ageBuckets": [
          "12-18"
      ],
      "durationMin": 5,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "balon"
      ],
      "prep": "minimal",
      "steps": [
          "Tiup balon karet hingga penuh tanpa diikat ujungnya.",
          "Pegang erat corong balon di depan si kecil sambil berhitung: \"Satu, dua, tiga...\".",
          "Lepaskan balon dan biarkan udara mendorongnya terbang meliuk-liuk di ruangan: \"Fuuush!\".",
          "Ajak si kecil tertawa gembira dan merangkak atau melangkah mengambil balon yang mendarat."
      ],
      "parentScript": [
          "\"Lihat balonnya mengembang besar!\"",
          "\"Satu, dua, tiga... lepaaas!\"",
          "\"Wuuush, balonnya terbang melayang tinggi!\"",
          "\"Ayo ambil balonnya di lantai, kita tiup lagi!\""
      ],
      "skills": [
          "visual",
          "motorik-kasar",
          "sebab-akibat"
      ],
      "ifNotInterested": [
          "Lepaskan sedikit angin balon ke arah punggung tangannya agar merasakan semilirnya",
          "Ikat balon dan gantung di ketinggian sedang",
          "Gunakan balon berwarna terang ceria"
      ],
      "variation": "Ajak anak menepuk balon saat melayang turun perlahan."
  },
  {
      "id": "bermain-cilukba-balik-pintu-kamar",
      "title": "Cilukba di Balik Pintu Kamar",
      "ageBuckets": [
          "12-18"
      ],
      "durationMin": 5,
      "energy": "active",
      "location": "indoor",
      "materials": [],
      "prep": "none",
      "steps": [
          "Pastikan pintu kamar dalam posisi terkunci ganjal agar tidak terjepit.",
          "Berdirilah di balik kusen pintu dan sembunyikan badan Anda.",
          "Munculkan kepala sambil tersenyum lebar: \"Ciluk... baa!\".",
          "Sembunyi kembali dan tunggu si kecil melangkah mendekat mencari Anda."
      ],
      "parentScript": [
          "\"Di mana Bunda bersembunyi ya?\"",
          "\"Ciluk... baa! Ada Bunda di balik pintu!\"",
          "\"Adik melangkah ke sini mencari Bunda.\"",
          "\"Peluk erat Bunda, anak pintar yang berani!\""
      ],
      "skills": [
          "sosial-emosional",
          "motorik-kasar",
          "kognitif"
      ],
      "ifNotInterested": [
          "Munculkan tangan Anda terlebih dahulu sambil melambai",
          "Panggil namanya dengan suara berbisik lucu",
          "Ajak boneka ikut mengintip dari balik pintu"
      ],
      "variation": "Tukar peran: biarkan si kecil bersembunyi dan Anda yang mencarinya."
  },
  {
      "id": "jalan-membawa-botol-air-kecil",
      "title": "Jalan Membawa Botol Berisi Air",
      "ageBuckets": [
          "12-18"
      ],
      "durationMin": 5,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "botol"
      ],
      "prep": "minimal",
      "steps": [
          "Isi sebotol kecil plastik dengan sedikit air agar memiliki bobot mantap.",
          "Tutup botol dengan sangat kencang dan keringkan.",
          "Minta si kecil memegang botol dengan kedua tangannya dan berjalan membawanya ke arah Anda.",
          "Latih keseimbangan tubuhnya saat berjalan membawa beban ringan."
      ],
      "parentScript": [
          "\"Pegang botolnya dengan dua tanganmu erat-erat.\"",
          "\"Ayo melangkah ke depan: satu, dua, satu, dua!\"",
          "\"Botol airnya diantar sampai ke pelukan Bunda.\"",
          "\"Hebat, langkah kaki adik mantap dan seimbang!\""
      ],
      "skills": [
          "motorik-kasar",
          "keseimbangan",
          "kemandirian"
      ],
      "ifNotInterested": [
          "Ganti air dengan potongan kertas warna di dalam botol agar lebih ringan",
          "Jalan beriringan sambil memegang satu tangannya",
          "Tepuk tangan menyemangati setiap langkahnya"
      ],
      "variation": "Minta si kecil meletakkan botol ke atas wadah plastik di ujung jalan."
  },
  {
      "id": "berbagi-biskuit-patah-dua",
      "title": "Berbagi Biskuit Patah Dua",
      "ageBuckets": [
          "12-18"
      ],
      "durationMin": 5,
      "energy": "chill",
      "location": "indoor",
      "materials": [],
      "prep": "none",
      "steps": [
          "Patahkan sekeping biskuit bayi menjadi dua bagian sama besar.",
          "Berikan satu bagian kepada si kecil dan pegang satu bagian di tangan Anda.",
          "Ucapkan terima kasih dan contohkan memakan bagian biskuit Anda: \"Nyam nyam, sedap!\".",
          "Ajak si kecil menikmati biskuitnya dan melatih konsep berbagi dengan hangat."
      ],
      "parentScript": [
          "\"Satu untuk adik, satu untuk Bunda.\"",
          "\"Kita makan bersama yuk: Bismillah, nyam nyam!\"",
          "\"Terima kasih sudah berbagi makanan manis ini.\"",
          "\"Alhamdulillah, nikmat camilan sehat kita!\""
      ],
      "skills": [
          "sosial-emosional",
          "motorik-halus",
          "bahasa"
      ],
      "ifNotInterested": [
          "Ganti biskuit dengan potongan buah pisang lembut",
          "Suapi anak terlebih dahulu satu suapan kecil",
          "Tunjukkan ekspresi menikmati makanan dengan riang"
      ],
      "variation": "Minta si kecil memberikan belahan biskuit kedua langsung ke telapak tangan Anda."
  },
  {
      "id": "sapu-lantai-kain-lap-bersama",
      "title": "Lap Meja Bersama Bunda",
      "ageBuckets": [
          "12-18"
      ],
      "durationMin": 5,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "kain"
      ],
      "prep": "none",
      "steps": [
          "Siapkan dua lap kain kecil yang bersih dan kering.",
          "Berikan satu kain lap ke tangan anak dan pegang satu lagi untuk Anda.",
          "Contohkan mengusap permukaan meja rendah atau lantai bersih: \"Gosok, gosok!\".",
          "Ajak anak menirukan gerakan mengelap meja dengan penuh semangat."
      ],
      "parentScript": [
          "\"Ayo bantu Bunda lap mejanya bersih-bersih!\"",
          "\"Gosok ke kiri, gosok ke kanan: sreeet sreeet!\"",
          "\"Mejanya jadi bersih dan berkilau.\"",
          "\"Pintar sekali anak Bunda suka membantu!\""
      ],
      "skills": [
          "motorik-kasar",
          "sosial-emosional",
          "peniruan"
      ],
      "ifNotInterested": [
          "Beri sedikit percikan air agar kain lap bergerak licin",
          "Lap kursi atau mainan kesukaannya",
          "Ucapkan kalimat ceria: beres-beres mainan yuk!"
      ],
      "variation": "Gunakan kain lap untuk mengelap tumpahan air buatan di nampan."
  },
  {
      "id": "menendang-bola-lintas-kardus",
      "title": "Tendang Bola Melintasi Rintangan",
      "ageBuckets": [
          "18-24"
      ],
      "durationMin": 10,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "bola",
          "kardus"
      ],
      "prep": "minimal",
      "steps": [
          "Letakkan kardus pipih di lantai sebagai garis batas.",
          "Tempatkan bola plastik di depan kaki si kecil.",
          "Contohkan mengayunkan kaki dan menendang bola melewati garis kardus: \"Tendang, duar!\".",
          "Beri semangat saat si kecil mengangkat satu kaki dan menendang bola dengan mantap."
      ],
      "parentScript": [
          "\"Ayunkan kakimu ke depan sayang!\"",
          "\"Tendang bolanya: duar!\"",
          "\"Bolanya meluncur jauh melewati kardus!\"",
          "\"Hebat, keseimbangan kaki adik semakin kuat!\""
      ],
      "skills": [
          "motorik-kasar",
          "keseimbangan",
          "koordinasi"
      ],
      "ifNotInterested": [
          "Gunakan bola ukuran besar yang mudah dikenai kaki",
          "Pegang satu tangannya saat menendang",
          "Mulai dengan menggelindingkan bola pakai tangan dulu"
      ],
      "variation": "Letakkan keranjang di ujung sebagai target sasaran bola."
  },
  {
      "id": "menara-enam-balok-susun",
      "title": "Menara Enam Balok Susun",
      "ageBuckets": [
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
          "Keluarkan 6 buah balok kayu berukuran sama di lantai.",
          "Tantang si kecil menumpuk balok satu per satu ke atas setinggi mungkin.",
          "Hitung bersama setiap kali balok baru diletakkan: \"Satu, dua, tiga, empat, lima, enam!\".",
          "Rayakan keberhasilan menara tinggi yang berhasil berdiri tegak."
      ],
      "parentScript": [
          "\"Ayo susun baloknya tinggi ke langit!\"",
          "\"Satu... dua... tiga... empat... lima... enam!\"",
          "\"Tinggi sekali menara buatan adik!\"",
          "\"Hati-hati ya, jangan sampai goyang! Hebat!\""
      ],
      "skills": [
          "motorik-halus",
          "kognitif",
          "kesabaran"
      ],
      "ifNotInterested": [
          "Bantu tahan balok bawah agar lebih stabil",
          "Susun secara horizontal membentuk jalan panjang",
          "Beri apresiasi ceria saat ia berhasil menumpuk 3 atau 4 balok"
      ],
      "variation": "Gunakan balok dengan bentuk segitiga di paling puncak menara."
  },
  {
      "id": "baca-buku-ceritakan-gambar",
      "title": "Menceritakan Gambar di Buku Cerita",
      "ageBuckets": [
          "18-24"
      ],
      "durationMin": 10,
      "energy": "calm",
      "location": "indoor",
      "materials": [
          "buku"
      ],
      "prep": "none",
      "steps": [
          "Duduk bersama si kecil dan buka buku cerita bergambar yang menarik.",
          "Tunjuk salah satu gambar lalu tanyakan: \"Lagi ngapain anak ini ya?\".",
          "Dengarkan ocehan atau kata-kata yang diucapkan si kecil dengan penuh perhatian.",
          "Ulangi dan perkaya kalimatnya dengan tata bahasa sederhana yang baik."
      ],
      "parentScript": [
          "\"Lihat, anak di gambar sedang bermain bola!\"",
          "\"Adik suka main bola juga kan?\"",
          "\"Apa warna bolanya sayang?\"",
          "\"Pintar sekali adik bercerita sama Bunda!\""
      ],
      "skills": [
          "bahasa",
          "kognitif",
          "sosial-emosional"
      ],
      "ifNotInterested": [
          "Ajak anak menirukan suara kendaraan di buku seperti mobil atau kereta",
          "Biarkan anak memilih halaman buku yang ingin dibaca",
          "Gunakan intonasi suara ekspresif seperti berbisik dan bersorak riang"
      ],
      "variation": "Minta anak membalik halaman buku saat cerita di halaman tersebut selesai."
  },
  {
      "id": "tuang-air-antar-dua-gelas",
      "title": "Tuang Air Mandiri Antar Gelas",
      "ageBuckets": [
          "18-24"
      ],
      "durationMin": 10,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "gelas",
          "wadah"
      ],
      "prep": "minimal",
      "steps": [
          "Letakkan nampan plastik besar di lantai.",
          "Sediakan dua gelas plastik tebal: satu berisi sedikit air, satu kosong.",
          "Tunjukkan cara memegang gagang atau badan gelas dengan dua tangan dan menuang air ke gelas kosong: \"Kucur kucur!\".",
          "Biarkan si kecil menuang air bolak-balik antar kedua gelas."
      ],
      "parentScript": [
          "\"Pegang gelasnya erat dengan kedua tanganmu.\"",
          "\"Miringkan perlahan: kucur kucur airnya mengalir!\"",
          "\"Masuk semua ke gelas sebelah, tidak tumpah!\"",
          "\"Hebat sekali kemandirian tangan adik!\""
      ],
      "skills": [
          "motorik-halus",
          "kemandirian",
          "koordinasi-mata-tangan"
      ],
      "ifNotInterested": [
          "Ganti air dengan biji jagung atau beras kering",
          "Beri tetes pewarna makanan cerah ke dalam air",
          "Gunakan cangkir plastik bergagang dua"
      ],
      "variation": "Tantang menuang air tepat sampai garis tanda di dinding gelas."
  },
  {
      "id": "aduk-sup-sendok-dalam-panci",
      "title": "Aduk Sup Mainan dengan Sendok",
      "ageBuckets": [
          "18-24"
      ],
      "durationMin": 10,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "sendok",
          "wadah"
      ],
      "prep": "none",
      "steps": [
          "Siapkan panci kecil atau mangkuk besar kosong beserta sendok sayur plastik.",
          "Masukkan beberapa balok kayu atau daun bersih sebagai 'sayuran'.",
          "Ajak si kecil memegang sendok dan memutar adukan di dalam panci: \"Aduk, aduk, aduk sup hangat!\".",
          "Tirukan mencicipi kuah sup dengan ekspresi lezat."
      ],
      "parentScript": [
          "\"Koki cilik sedang masak sup sayur enak!\"",
          "\"Putar sendoknya di dalam panci: aduk aduk aduk!\"",
          "\"Kita tiup kuahnya sebelum dicicip: hhhhuuuh!\"",
          "\"Nyam nyam, sedap sekali masakan adik!\""
      ],
      "skills": [
          "pretend-play",
          "motorik-halus",
          "bahasa"
      ],
      "ifNotInterested": [
          "Tambahkan sedikit air sungguhan di dalam wadah",
          "Gunakan sendok kayu yang menghasilkan bunyi klotok di panci",
          "Ajak boneka ikut duduk menunggu sup matang"
      ],
      "variation": "Sendokkan 'sup' ke dalam mangkuk kecil untuk disajikan kepada orang tua."
  },
  {
      "id": "gambar-lingkaran-besar-di-kertas",
      "title": "Goresan Lingkaran Bebas di Kertas",
      "ageBuckets": [
          "18-24"
      ],
      "durationMin": 10,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "kertas"
      ],
      "prep": "minimal",
      "steps": [
          "Rekatkan selembar kertas besar (kertas koran atau kertas kado terbalik) di lantai dengan selotip.",
          "Berikan krayon bulat tebal yang aman dan mudah digenggam batita.",
          "Contohkan membuat coretan garis berputar melingkar bebas di atas kertas.",
          "Biarkan si kecil menggerakkan seluruh lengan dan bahunya membuat goresan warna-warni."
      ],
      "parentScript": [
          "\"Pegang krayonnya kuat-kuat sayang!\"",
          "\"Putar tanganmu di atas kertas: sreeet sreeet lingkaran besar!\"",
          "\"Bagus sekali warna birunya menyala!\"",
          "\"Karya gambar adik indah sekali, Masya Allah!\""
      ],
      "skills": [
          "motorik-halus",
          "kreativitas",
          "koordinasi"
      ],
      "ifNotInterested": [
          "Pegang tangannya untuk bersama-sama membuat coretan pertama",
          "Ganti warna krayon dengan warna yang lebih kontras",
          "Buat gambar wajah tersenyum di kertas lalu minta anak mewarnainya"
      ],
      "variation": "Ajak anak menempelkan telapak tangannya di atas kertas lalu jiplak bentuk jarinya."
  },
  {
      "id": "susun-deret-tutup-botol-panjang",
      "title": "Susun Kereta Tutup Botol",
      "ageBuckets": [
          "18-24"
      ],
      "durationMin": 10,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "botol"
      ],
      "prep": "minimal",
      "steps": [
          "Kumpulkan 5–6 tutup botol plastik besar yang bersih.",
          "Ajak si kecil menyusun tutup botol berjajar lurus di atas garis lantai.",
          "Tirukan suara kereta api yang berjalan melintasi deretan tutup botol: \"Tut tut gujes gujes!\".",
          "Beri kesempatan anak menambahkan tutup botol lain di gerbong paling belakang."
      ],
      "parentScript": [
          "\"Satu tutup botol, dua, tiga... berjajar rapi!\"",
          "\"Kereta api tutup botol panjang meluncur: tut tut!\"",
          "\"Ayo sambung lagi gerbong di belakangnya.\"",
          "\"Rapi sekali susunan tangan anak Bunda!\""
      ],
      "skills": [
          "motorik-halus",
          "kognitif",
          "daya-fokus"
      ],
      "ifNotInterested": [
          "Susun tutup botol bertingkat ke atas",
          "Geser tutup botol di lantai seperti mobil mini",
          "Gunakan tutup botol dengan warna berselang-seling"
      ],
      "variation": "Tantang anak memisahkan tutup botol berdasarkan warnanya ke dua wadah."
  },
  {
      "id": "lompat-dua-kaki-di-kasur-lantai",
      "title": "Lompat Katak di Kasur Lantai",
      "ageBuckets": [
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
          "Gelar kasur busa atau tumpukan matras empuk di lantai.",
          "Pegang kedua tangan si kecil untuk menopang keseimbangannya.",
          "Ajak menekuk lutut lalu meloncat kecil dengan kedua kaki: \"Hooop!\".",
          "Biarkan anak merasakan daya pantul kasur yang empuk dan aman."
      ],
      "parentScript": [
          "\"Tekuk lututnya: satu, dua, tiga... looompat!\"",
          "\"Hooop! Mendarat empuk di atas kasur!\"",
          "\"Seperti katak melompat riang di daun: teot teblung!\"",
          "\"Kaki adik kuat sekali melompat tinggi!\""
      ],
      "skills": [
          "motorik-kasar",
          "keseimbangan",
          "kekuatan-otot"
      ],
      "ifNotInterested": [
          "Mulai dengan menghentakkan kaki bergantian di kasur",
          "Lompat sambil berpelukan dengan Anda",
          "Letakkan bantal kecil untuk dilangkahi"
      ],
      "variation": "Kurangi pegangan tangan secara bertahap saat anak sudah percaya diri melompat sendiri."
  },
  {
      "id": "berjalan-jinjit-ikuti-garis-ubin",
      "title": "Berjalan Jinjit Ikuti Garis",
      "ageBuckets": [
          "18-24"
      ],
      "durationMin": 5,
      "energy": "active",
      "location": "indoor",
      "materials": [],
      "prep": "none",
      "steps": [
          "Tunjukkan garis nat ubin atau selotip di lantai.",
          "Contohkan mengangkat tumit dan berjalan jinjit di atas garis lurus: \"Ting-ting-ting tinggi!\".",
          "Pegang satu tangan si kecil dan ajak berjalan jinjit di sepanjang garis ubin.",
          "Amati tawa gembiranya saat berusaha menjaga keseimbangan tubuhnya."
      ],
      "parentScript": [
          "\"Angkat tumit kakimu tinggi ke atas!\"",
          "\"Jalan jinjit seperti jerapah tinggi: tap tap tap!\"",
          "\"Ikuti garis lurusnya jangan sampai keluar jalur ya.\"",
          "\"Hebat, seimbang sekali langkah kaki adik!\""
      ],
      "skills": [
          "motorik-kasar",
          "keseimbangan",
          "proprioseptif"
      ],
      "ifNotInterested": [
          "Jalan jinjit menghampiri mainan favorit di ujung ruangan",
          "Tirukan jalan berjinjit seperti kucing mengendap-endap pelan",
          "Gunakan alas kaki anti selip"
      ],
      "variation": "Latih berjalan dengan tumit (kaki terangkat ke atas) sebagai variasi tantangan."
  },
  {
      "id": "bantu-merapikan-mainan-ke-kotak",
      "title": "Merapikan Mainan ke Kotak",
      "ageBuckets": [
          "18-24"
      ],
      "durationMin": 5,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "wadah"
      ],
      "prep": "none",
      "steps": [
          "Siapkan kotak keranjang mainan di tengah ruangan setelah selesai bermain.",
          "Ambil satu mainan dan masukkan ke kotak sambil berseru riang: \"Beres-beres, simpan mainan!\".",
          "Ajak si kecil mengambil mainan yang berserakan satu per satu dan memasukkannya ke kotak.",
          "Tutup kotaknya bersama-sama dan ucapkan rasa syukur atas waktu bermain yang seru."
      ],
      "parentScript": [
          "\"Waktunya mainan istirahat di dalam rumahnya!\"",
          "\"Ambil bolanya, masukkan ke kotak: cemplung!\"",
          "\"Satu lagi bonekanya: masuk!\"",
          "\"Alhamdulillah, ruangan kita jadi rapi dan bersih!\""
      ],
      "skills": [
          "kemandirian",
          "tanggung-jawab",
          "motorik-kasar"
      ],
      "ifNotInterested": [
          "Lomba cepat: Bunda masukkan satu, adik masukkan satu",
          "Jadikan kegiatan melempar bola empuk ke dalam kotak dari jarak dekat",
          "Beri pelukan hangat setiap kali 2 mainan berhasil dimasukkan"
      ],
      "variation": "Ajak anak mengelompokkan mainan buku ke rak dan bola ke keranjang."
  },
  {
      "id": "bermain-dokter-sayangi-boneka",
      "title": "Pura-Pura Merawat Boneka Sakit",
      "ageBuckets": [
          "18-24"
      ],
      "durationMin": 10,
      "energy": "calm",
      "location": "indoor",
      "materials": [
          "boneka",
          "kain"
      ],
      "prep": "none",
      "steps": [
          "Baringkan boneka di atas bantal empuk.",
          "Katakan pada si kecil dengan ekspresi empati: \"Bonekanya kedinginan dan butuh diselimuti\".",
          "Berikan kain kecil kepada anak untuk menyelimuti tubuh boneka.",
          "Bimbing anak menepuk dada boneka dengan lembut agar bisa tidur nyenyak."
      ],
      "parentScript": [
          "\"Kasihan bonekanya kedinginan ya.\"",
          "\"Tolong selimuti dengan kain lembut ini sayang.\"",
          "\"Usap kepalanya pelan-pelan: cepat sembuh ya boneka manis.\"",
          "\"Hati adik lembut sekali penuh kasih sayang.\""
      ],
      "skills": [
          "sosial-emosional",
          "empati",
          "pretend-play"
      ],
      "ifNotInterested": [
          "Pura-pura beri minum sendok hangat ke boneka",
          "Pakaikan perban kain tipis di tangan boneka",
          "Tirukan boneka berterima kasih riang"
      ],
      "variation": "Ajak anak menepuk-nepuk lembut dan berbisik sayang untuk menidurkan boneka."
  },
  {
      "id": "bisikkan-kata-rahasia-ke-telinga",
      "title": "Bisikkan Kata Rahasia Lembut",
      "ageBuckets": [
          "18-24"
      ],
      "durationMin": 5,
      "energy": "calm",
      "location": "indoor",
      "materials": [],
      "prep": "none",
      "steps": [
          "Dekatkan bibir Anda ke telinga si kecil dengan senyum hangat.",
          "Bisikkan kata sederhana dengan suara mendesis lembut: \"Bunda sayang adik!\".",
          "Perhatikan tawa gelinya saat merasakan hembusan napas dan suara bisikan Anda.",
          "Ajak si kecil mendekatkan mulutnya ke telinga Anda untuk membalas membisikkan sesuatu."
      ],
      "parentScript": [
          "\"Ada rahasia di telinga adik... (bisik) Bunda sayang adik!\"",
          "\"Geli ya dengar bisikan Bunda? Hehe.\"",
          "\"Sekarang adik mau bisik apa ke telinga Bunda?\"",
          "\"Bunda dengarkan dengan senang hati sayang.\""
      ],
      "skills": [
          "bahasa",
          "sosial-emosional",
          "auditori"
      ],
      "ifNotInterested": [
          "Gunakan suara binatang berbisik: \"(bisik) meoong...\"",
          "Kecup pipinya setelah berbisik",
          "Bisikkan nama buah atau makanan kesukaannya"
      ],
      "variation": "Gunakan tabung kardus bekas gulungan tisu sebagai telepon corong bisik."
  },
  {
      "id": "mengepakkan-sayap-kupu-kupu",
      "title": "Mengepakkan Sayap Kupu-Kupu",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "kain"
      ],
      "prep": "none",
      "steps": [
          "Pegang selembar selendang atau kain panjang di punggung si kecil.",
          "Ajak si kecil merentangkan kedua tangannya memegang ujung kain.",
          "Contohkan berlari pelan sambil mengepakkan kain ke atas dan ke bawah: \"Flap flap!\".",
          "Ajak anak terbang berputar mengelilingi ruangan dengan gembira."
      ],
      "parentScript": [
          "\"Rentangkan kedua tanganmu seperti sayap indah!\"",
          "\"Kepakkan sayapnya: flap flap flap!\"",
          "\"Kupu-kupu ciptaan Tuhan yang cantik terbang ke sana kemari!\"",
          "\"Hinggap pelan di atas bunga sofa: hap!\""
      ],
      "skills": [
          "motorik-kasar",
          "kreativitas",
          "keseimbangan"
      ],
      "ifNotInterested": [
          "Ikat kain longgar di leher atau pergelangan tangannya",
          "Gunakan tepukan tangan Bunda yang bersemangat",
          "Ikut mengepakkan kain bersama anak"
      ],
      "variation": "Ganti peran menjadi burung elang yang terbang cepat menukik ke bawah."
  },
  {
      "id": "meronce-cincin-kardus-ke-tali",
      "title": "Meronce Cincin Kardus ke Tali",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "kardus"
      ],
      "prep": "minimal",
      "steps": [
          "Potong kardus bekas menjadi 5 kepingan lingkaran dengan lubang besar di tengahnya.",
          "Siapkan seutas tali rafia atau tali sepatu bersih yang ujungnya dililit selotip kaku.",
          "Tunjukkan cara memasukkan ujung tali menembus lubang cincin kardus.",
          "Beri kesempatan si kecil meronce semua cincin kardus hingga menjadi kalung panjang."
      ],
      "parentScript": [
          "\"Pegang ujung talinya dengan jemarimu.\"",
          "\"Tembus lubang cincin kardus: sreeet!\"",
          "\"Tarik ke bawah sampai ujung tali.\"",
          "\"Hebat sekali ketelitian jemari tangan adik!\""
      ],
      "skills": [
          "motorik-halus",
          "konsentrasi",
          "koordinasi-mata-tangan"
      ],
      "ifNotInterested": [
          "Buat lubang cincin lebih lebar",
          "Warnai cincin kardus dengan krayon warna cerah",
          "Ganti tali dengan stik sumpit tumpul"
      ],
      "variation": "Hitung bersama setiap cincin yang berhasil dimasukkan ke dalam tali."
  },
  {
      "id": "bermain-pasar-buah-di-rumah",
      "title": "Bermain Pasar Buah di Rumah",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "wadah",
          "kardus"
      ],
      "prep": "minimal",
      "steps": [
          "Tata beberapa buah asli dari dapur (jeruk, pisang, apel) di atas kardus ceper.",
          "Berikan keranjang atau tas kain kecil kepada anak sebagai pembeli cilik.",
          "Tanyakan dengan ramah: \"Halo adik, mau beli buah apa hari ini?\".",
          "Ajak anak memilih buah, memasukkannya ke keranjang, dan mengucapkan terima kasih."
      ],
      "parentScript": [
          "\"Selamat pagi penjual cilik! Ada buah pisang manis?\"",
          "\"Bunda mau beli dua buah pisang ya.\"",
          "\"Masukkan ke dalam keranjang: satu, dua!\"",
          "\"Alhamdulillah, terima kasih sudah melayani dengan senyum ramah!\""
      ],
      "skills": [
          "bahasa",
          "pretend-play",
          "sosial-emosional"
      ],
      "ifNotInterested": [
          "Ganti buah dengan mainan bola aneka warna",
          "Tukar peran: Anda pembeli dan si kecil kasir penjual",
          "Gunakan kertas bekas sebagai uang mainan"
      ],
      "variation": "Ajak anak menimbang buah menggunakan gantungan baju."
  },
  {
      "id": "jepitkan-kaos-kaki-ke-baskom",
      "title": "Jepitkan Kaus Kaki ke Tepi Baskom",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "wadah"
      ],
      "prep": "minimal",
      "steps": [
          "Siapkan baskom plastik dan beberapa jepitan jemuran plastik yang mudah dipencet.",
          "Tunjukkan cara menekan ujung jepitan dengan jempol dan telunjuk hingga capitnya membuka.",
          "Jepitkan sehelai kaus kaki ke bibir baskom.",
          "Ajak si kecil mencoba memencet jepitan dan memasangnya sendiri di sekeliling baskom."
      ],
      "parentScript": [
          "\"Tekan capitnya dengan dua jari: bukaaa!\"",
          "\"Jepitkan ke pinggir baskom: klip!\"",
          "\"Kuat sekali jari-jari tangan adik memencet jepitan.\"",
          "\"Ayo pasang semua jepitan sampai baskomnya penuh!\""
      ],
      "skills": [
          "motorik-halus",
          "kekuatan-jari",
          "kemandirian"
      ],
      "ifNotInterested": [
          "Gunakan jepitan yang pegasnya sangat ringan",
          "Ajak anak melepas jepitan yang sudah terpasang terlebih dahulu",
          "Jepitkan ke baju boneka kesayangannya"
      ],
      "variation": "Kelompokkan jepitan berdasarkan warnanya saat dipasang di baskom."
  },
  {
      "id": "lintasan-mobil-kardus-berkelok",
      "title": "Lintasan Mobil Kardus Berkelok",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 15,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "kardus"
      ],
      "prep": "minimal",
      "steps": [
          "Buka lembaran kardus lebar dan letakkan mendatar di lantai.",
          "Gambar garis jalan raya berkelok menggunakan spidol atau krayon tebal.",
          "Berikan mainan mobil kecil atau kotak sabun mini sebagai kendaraannya.",
          "Ajak si kecil menggeser mobil mengikuti liukan garis jalan sambil bersuara: \"Brum brum!\"."
      ],
      "parentScript": [
          "\"Mobilnya melaju di jalan raya: brum brum!\"",
          "\"Awas ada tikungan tajam ke kanan: ciiit belok!\"",
          "\"Jalankan mobilmu tetap di dalam jalurnya ya sayang.\"",
          "\"Pintar sekali supir cilik Bunda mengemudi dengan hati-hati!\""
      ],
      "skills": [
          "motorik-halus",
          "visual",
          "koordinasi-mata-tangan"
      ],
      "ifNotInterested": [
          "Buat jembatan kardus kecil di tengah jalanan",
          "Tambahkan gambar pohon atau rumah di tepi jalan",
          "Gunakan bola kecil yang digelindingkan di atas garis"
      ],
      "variation": "Buat garis halte berhenti di mana mobil harus berhenti menjemput boneka."
  },
  {
      "id": "jalan-mundur-langkah-kereta",
      "title": "Langkah Mundur Kereta Api",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "active",
      "location": "indoor",
      "materials": [],
      "prep": "none",
      "steps": [
          "Pegang kedua tangan si kecil sambil berdiri berhadapan.",
          "Ajak si kecil melangkah mundur perlahan satu demi satu: \"Mundur... satu, dua, tiga!\".",
          "Tirukan bunyi peluit kereta api saat bergerak mundur: \"Tuuut tuuut!\".",
          "Lepaskan pegangan tangan perlahan saat si kecil sudah percaya diri melangkah mundur sendiri."
      ],
      "parentScript": [
          "\"Kereta apinya mau mundur ke stasiun!\"",
          "\"Lihat ke belakang sedikit dan langkahkan kaki: mundur, mundur!\"",
          "\"Hati-hati langkah kakimu sayang.\"",
          "\"Hebat, keseimbangan tubuh adik luar biasa mantap!\""
      ],
      "skills": [
          "motorik-kasar",
          "keseimbangan",
          "proprioseptif"
      ],
      "ifNotInterested": [
          "Tarik mainan beroda ke belakang bersama-sama",
          "Gunakan garis lurus di ubin lantai sebagai panduan",
          "Pegang erat pinggangnya memberi rasa aman"
      ],
      "variation": "Lakukan langkah mundur melewati deretan bantal tipis di lantai."
  },
  {
      "id": "cuci-piring-gelas-plastik-busa",
      "title": "Cuci Gelas Plastik Berbusa",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "gelas",
          "wadah"
      ],
      "prep": "minimal",
      "steps": [
          "Siapkan baskom berisi sedikit air dan beberapa tetes sabun cuci piring lembut hingga berbusa.",
          "Sediakan spons cuci bersih dan dua gelas plastik.",
          "Contohkan mengusap dinding dalam dan luar gelas dengan spons berbusa: \"Gosok gosok!\".",
          "Ajak anak membilas gelas di baskom air bersih kedua dan mengelapnya dengan lap kain."
      ],
      "parentScript": [
          "\"Ayo bantu Bunda cuci gelas plastik bersih-bersih!\"",
          "\"Usap busanya dengan spons: busa putih lembut melimpah!\"",
          "\"Celup ke air bersih: bilas sampai bening!\"",
          "\"Alhamdulillah, gelasnya jadi wangi dan bersih sekali!\""
      ],
      "skills": [
          "kemandirian",
          "tanggung-jawab",
          "motorik-halus"
      ],
      "ifNotInterested": [
          "Biarkan anak meremas-remas busa sabun dengan tangannya dulu",
          "Cuci sendok plastik atau mangkuk mainan",
          "Tiup gelembung sabun kecil dari tangan Anda"
      ],
      "variation": "Tata gelas yang sudah kering bertingkat di atas rak mainan."
  },
  {
      "id": "tebak-benda-dalam-tas-kain",
      "title": "Tebak Benda Misteri di Dalam Tas",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "kain",
          "bola",
          "sendok"
      ],
      "prep": "minimal",
      "steps": [
          "Masukkan 3 benda yang bentuknya sangat berbeda ke dalam tas kain tertutup (misal: bola, sendok, buku kecil).",
          "Minta si kecil memasukkan satu tangannya ke dalam tas tanpa melihat.",
          "Ajak si kecil meraba salah satu benda dan menebak namanya: \"Benda apa yang kamu pegang?\".",
          "Tarik benda keluar tas bersama-sama untuk membuktikan tebakannya."
      ],
      "parentScript": [
          "\"Masukkan tanganmu ke dalam tas rahasia!\"",
          "\"Raba pelan-pelan: apakah bulat, panjang, atau kotak?\"",
          "\"Apa tebakan adik? Bola? Coba kita tarik keluar!\"",
          "\"Betul sekali, hebat tebakan tangan pintarmu!\""
      ],
      "skills": [
          "sensorik-taktil",
          "kognitif",
          "bahasa"
      ],
      "ifNotInterested": [
          "Biarkan anak melihat benda-benda tersebut sebelum dimasukkan ke tas",
          "Beri petunjuk suara atau fungsi dari benda itu",
          "Gunakan sarung bantal sebagai wadah yang lebih longgar"
      ],
      "variation": "Tantang anak mencari benda tertentu hanya dengan meraba (misal: \"Cari benda yang bulat\")."
  },
  {
      "id": "jemur-kaos-kaki-di-tali-jemuran",
      "title": "Gantung Kaus Kaki di Tali Jemuran",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "kain"
      ],
      "prep": "minimal",
      "steps": [
          "Bentangkan seutas tali setinggi dada si kecil di antara dua kursi.",
          "Siapkan 3 pasang kaus kaki bersih di dalam ember kecil.",
          "Contohkan mengambil satu kaus kaki dan menyampirkannya ke atas tali.",
          "Ajak si kecil menggantung semua kaus kaki hingga berjajar rapi."
      ],
      "parentScript": [
          "\"Kaus kakinya basah, ayo kita jemur di tali!\"",
          "\"Angkat tanganmu tinggi: gantungkan di tali, sreeet!\"",
          "\"Rapi sekali kaus kakinya berjejer tertiup angin.\"",
          "\"Anak pintar Bunda rajin sekali membantu pekerjaan rumah!\""
      ],
      "skills": [
          "motorik-kasar",
          "kemandirian",
          "koordinasi"
      ],
      "ifNotInterested": [
          "Gantung kain lap atau saputangan berukuran lebih besar",
          "Gunakan jepitan pakaian warna-warni untuk mengunci kain di tali",
          "Lakukan sambil berceloteh kata-kata riang"
      ],
      "variation": "Kelompokkan kaus kaki yang memiliki warna atau motif yang sama secara berdampingan."
  },
  {
      "id": "merobek-daun-pisang-suwir",
      "title": "Menyuwir Daun Pisang Bersih",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "chill",
      "location": "indoor",
      "materials": [],
      "prep": "minimal",
      "steps": [
          "Sediakan selembar daun pisang bersih yang sudah dipotong pendek.",
          "Tunjukkan cara merobek helai daun mengikuti garis serat lurus alaminya: \"Sreeet!\".",
          "Ajak si kecil mencubit tepi daun dengan jempol dan telunjuk lalu menariknya ke bawah.",
          "Kumpulkan suwiran daun pisang hijau menjadi gundukan rapi."
      ],
      "parentScript": [
          "\"Pegang helai daun hijaunya: tarik ke bawah, sreeet!\"",
          "\"Daunnya terbelah lurus mengikuti seratnya.\"",
          "\"Aromanya segar sekali wangi daun pisang alami.\"",
          "\"Hebat kekuatan dan kelembutan jemari tangan adik!\""
      ],
      "skills": [
          "motorik-halus",
          "sensorik",
          "pincer-grasp"
      ],
      "ifNotInterested": [
          "Ganti dengan merobek kertas origami warna-warni",
          "Jadikan suwiran daun sebagai 'sayur mie' untuk boneka",
          "Gulung daun pisang menjadi pipa teropong"
      ],
      "variation": "Ajak anak menata suwiran daun membentuk pola sarang burung di atas piring plastik."
  },
  {
      "id": "bermain-telepon-kaleng-tali",
      "title": "Bicara Lewat Telepon Gelas Tali",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "gelas"
      ],
      "prep": "minimal",
      "steps": [
          "Hubungkan dasar dua gelas plastik dengan seutas benang kasur sepanjang 2 meter.",
          "Rentangkan benang hingga tegang lurus di antara Anda dan si kecil.",
          "Dekatkan gelas ke telinga si kecil dan bicaralah perlahan ke gelas Anda: \"Halo sayang, dengar Bunda?\".",
          "Ajak anak bergantian berbicara ke dalam gelasnya."
      ],
      "parentScript": [
          "\"Kring kring kring, ada telepon masuk!\"",
          "\"Tempelkan gelas ke telingamu: dengar suara bisikan Bunda?\"",
          "\"Sekarang adik yang bicara ke dalam gelas: halo halo!\"",
          "\"Masya Allah, hebat sekali suaranya bisa merambat lewat tali ya!\""
      ],
      "skills": [
          "bahasa",
          "auditori",
          "kognitif",
          "sosial-emosional"
      ],
      "ifNotInterested": [
          "Perpendek jarak tali menjadi hanya 1 meter",
          "Keluarkan suara binatang lucu dari ujung telepon",
          "Gunakan gelas dengan stiker warna kesukaannya"
      ],
      "variation": "Bisikkan kata sandi rahasia yang harus ditebak anak."
  },
  {
      "id": "kelompokkan-sendok-dan-garpu",
      "title": "Sortir Sendok dan Garpu Plastik",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "sendok",
          "wadah"
      ],
      "prep": "none",
      "steps": [
          "Campurkan 4 sendok plastik dan 4 garpu plastik tumpul di atas baki.",
          "Sediakan dua wadah mangkuk kosong berdampingan.",
          "Tunjukkan ciri kepala sendok yang bulat cekung dan garpu yang bergerigi tiga.",
          "Ajak si kecil memilah dan memasukkan sendok ke mangkuk kiri dan garpu ke mangkuk kanan."
      ],
      "parentScript": [
          "\"Ini sendok bulat untuk sup, ini garpu untuk menusuk buah.\"",
          "\"Kumpulkan semua sendok di mangkuk merah.\"",
          "\"Semua garpu di mangkuk biru.\"",
          "\"Pintar sekali mata dan tangan adik membedakan bentuknya!\""
      ],
      "skills": [
          "kognitif",
          "klasifikasi",
          "motorik-halus"
      ],
      "ifNotInterested": [
          "Mulai dengan 2 sendok dan 2 garpu saja",
          "Gunakan warna sendok dan garpu yang sangat kontras",
          "Ajak anak menyuapi dua boneka berbeda alat makan"
      ],
      "variation": "Tantang anak menghitung berapa jumlah sendok yang berhasil disortir."
  },
  {
      "id": "menyelamatkan-mainan-dari-selotip",
      "title": "Selamatkan Mainan dari Jeratan Selotip",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "kardus"
      ],
      "prep": "minimal",
      "steps": [
          "Rekatkan 2–3 mainan kecil ke atas nampan atau kardus menggunakan selotip kertas (masking tape).",
          "Pastikan ujung selotip sedikit terangkat agar bisa dicubit anak.",
          "Tantang si kecil: \"Wah, mainannya terperangkap! Ayo kita selamatkan bersama!\".",
          "Bimbing anak mencungkil ujung selotip dan menariknya hingga mainan terbebas."
      ],
      "parentScript": [
          "\"Lihat, mobil dan baloknya menempel kuat di selotip!\"",
          "\"Cubit ujung selotipnya dengan kuku jemarimu.\"",
          "\"Tarik sekuat tenaga: sreeet! Lepas deh!\"",
          "\"Hore, mainannya berhasil diselamatkan pahlawan cilik Bunda!\""
      ],
      "skills": [
          "motorik-halus",
          "pemecahan-masalah",
          "kesabaran"
      ],
      "ifNotInterested": [
          "Bantu kelupas sebagian selotip terlebih dahulu",
          "Gunakan selotip bermotif gambar lucu",
          "Tempelkan boneka hewan favorit anak"
      ],
      "variation": "Tempelkan selotip menyilang membentuk jaring laba-laba di atas baskom."
  },
  {
      "id": "bermain-dokter-periksa-detak-jantung",
      "title": "Dokter Cilik Periksa Boneka",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "boneka",
          "sendok"
      ],
      "prep": "none",
      "steps": [
          "Baringkan boneka beruang di atas bantal kecil seperti di ranjang periksa.",
          "Berikan sendok plastik sebagai stetoskop pura-pura.",
          "Contohkan menempelkan punggung sendok ke dada boneka sambil mendengarkan: \"Dug dug dug, sehat!\".",
          "Ajak anak bergantian memeriksa detak jantung boneka dan menyelimutinya dengan kain."
      ],
      "parentScript": [
          "\"Halo dokter cilik, boneka beruang mau periksa kesehatan!\"",
          "\"Tempelkan sendoknya ke dada boneka: dug dug dug!\"",
          "\"Wah, jantungnya berdetak kuat dan sehat!\"",
          "\"Beri usapan lembut di kepalanya ya dokter: cepat pulih boneka sayang.\""
      ],
      "skills": [
          "pretend-play",
          "empati",
          "bahasa"
      ],
      "ifNotInterested": [
          "Pura-pura periksa tangan Bunda atau tangan anak",
          "Pakaikan perban kain di kaki boneka",
          "Gunakan senter kecil untuk memeriksa telinga boneka"
      ],
      "variation": "Tuliskan 'resep' coretan krayon di kertas untuk boneka."
  },
  {
      "id": "menyelenggarakan-pesta-teh-boneka",
      "title": "Pesta Teh Bersama Boneka",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "boneka",
          "gelas",
          "sendok"
      ],
      "prep": "none",
      "steps": [
          "Tata 2–3 boneka melingkar di atas tikar karpet.",
          "Bagikan satu gelas plastik dan satu sendok kepada masing-masing boneka.",
          "Ajak si kecil berpura-pura menuangkan 'teh hangat' dari wadah ke setiap gelas: \"Kucur kucur!\".",
          "Ajak si kecil mencicipi bersama boneka sambil bercakap-cakap sopan."
      ],
      "parentScript": [
          "\"Selamat datang di pesta teh boneka!\"",
          "\"Tuang teh hangatnya ke cangkir beruang: kucur kucur!\"",
          "\"Jangan lupa tawarkan biskuitnya: 'Silakan diminum ya boneka manis'.\"",
          "\"Sopan dan ramah sekali tuan rumah cilik kita!\""
      ],
      "skills": [
          "pretend-play",
          "sosial-emosional",
          "bahasa"
      ],
      "ifNotInterested": [
          "Beri sedikit air sungguhan di dalam teko mainan",
          "Sajikan potongan buah pisang asli",
          "Ajak ayah atau saudara ikut duduk di pesta teh"
      ],
      "variation": "Latih anak membiasakan adab santun: 'tolong', 'terima kasih', dan 'sama-sama'."
  },
  {
      "id": "berjalan-membawa-sendok-bola-kelereng",
      "title": "Jalan Keseimbangan Sendok Bola",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "sendok",
          "bola"
      ],
      "prep": "minimal",
      "steps": [
          "Letakkan bola kecil (atau bola kertas remas) di atas kepala sendok makan plastik.",
          "Minta si kecil memegang gagang sendok dengan satu tangan setinggi dada.",
          "Ajak melangkah perlahan dari satu sisi ruangan ke sisi lainnya tanpa menjatuhkan bola.",
          "Sorakkan kegembiraan saat bola berhasil sampai ke garis akhir dengan selamat."
      ],
      "parentScript": [
          "\"Pegang sendoknya tetap mendatar sayang.\"",
          "\"Jaga bolanya jangan sampai jatuh menggelinding!\"",
          "\"Langkah pelan-pelan: satu, dua, satu, dua...\"",
          "\"Luar biasa fokus dan keseimbangan tubuh adik!\""
      ],
      "skills": [
          "keseimbangan",
          "motorik-kasar",
          "konsentrasi"
      ],
      "ifNotInterested": [
          "Gunakan sendok sayur yang lebih lebar dan cekung",
          "Ganti bola dengan buah jeruk kecil",
          "Pegang bahunya saat mulai melangkah"
      ],
      "variation": "Buat rintangan zigzag sederhana yang harus dilewati saat berjalan."
  },
  {
      "id": "putar-buka-tutup-toples-rahasia",
      "title": "Putar Buka Tutup Toples Berulir",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "wadah"
      ],
      "prep": "minimal",
      "steps": [
          "Siapkan toples plastik selai atau wadah bumbu plastik yang bersih dengan tutup berulir.",
          "Masukkan potongan biskuit atau mainan favorit di dalamnya lalu tutup tidak terlalu kencang.",
          "Tunjukkan gerakan memutar pergelangan tangan berlawanan arah jarum jam untuk membuka.",
          "Beri kesempatan anak memutar tutup toples dengan sekuat tenaga hingga terbuka."
      ],
      "parentScript": [
          "\"Ada hadiah rahasia di dalam toples tertutup!\"",
          "\"Genggam tutupnya erat: putar ke kiri, krek krek!\"",
          "\"Putar lagi sampai lepas tutupnya!\"",
          "\"Berhasil terbuka! Hebat tenaga tangan anak pintar Bunda!\""
      ],
      "skills": [
          "motorik-halus",
          "kekuatan-tangan",
          "kemandirian"
      ],
      "ifNotInterested": [
          "Buka tutupnya setengah jalan agar lebih mudah diputar",
          "Gunakan toples transparan sehingga isinya terlihat menggoda",
          "Ajak anak menutup kembali toples dengan memutar ke kanan"
      ],
      "variation": "Sediakan 3 toples dengan ukuran berbeda untuk dicocokkan tutupnya."
  },
  {
      "id": "membuat-topeng-kertas-ekspresi",
      "title": "Topeng Wajah Ceria dari Kertas",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "kertas"
      ],
      "prep": "minimal",
      "steps": [
          "Ambil piring kertas atau selembar karton bekas yang digunting bulat.",
          "Gunting dua lubang kecil untuk mata.",
          "Ajak si kecil mencoretkan senyum lebar warna-warni menggunakan krayon.",
          "Pegang topeng di depan wajah Anda lalu di depan wajah si kecil sambil tertawa bersama."
      ],
      "parentScript": [
          "\"Ayo kita gambar senyum manis di wajah kertas ini!\"",
          "\"Pegang krayonnya: tarik garis melengkung senyum lebar!\"",
          "\"Pasang topengnya di wajah adik: cilukba anak ceria!\"",
          "\"Hahaha, lucu sekali ekspresi gembira adik!\""
      ],
      "skills": [
          "kreativitas",
          "motorik-halus",
          "sosial-emosional"
      ],
      "ifNotInterested": [
          "Tempelkan stiker mata bulat yang lucu",
          "Gambar kumis kucing lucu di topeng",
          "Tirukan suara hewan saat memakai topeng"
      ],
      "variation": "Buat dua topeng: satu ekspresi tersenyum riang, satu ekspresi terkejut."
  },
  {
      "id": "menata-jejak-kaki-kardus",
      "title": "Lompati Jejak Kaki Kardus",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 15,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "kardus"
      ],
      "prep": "minimal",
      "steps": [
          "Gunting 4–5 keping kardus bekas membentuk telapak kaki atau lingkaran sederhana.",
          "Tata kepingan kardus di lantai dengan jarak satu langkah pendek anak.",
          "Contohkan melangkah atau melompat hanya di atas kepingan kardus: \"Hop hop hop!\".",
          "Ajak si kecil melintasi 'sungai' lantai dengan berpijak pada pulau kardus."
      ],
      "parentScript": [
          "\"Lantai ini sungai yang luas, injak batu kardusnya ya!\"",
          "\"Langkah ke depan: hop! Seimbang di atas kardus!\"",
          "\"Satu lagi melangkah maju: hop!\"",
          "\"Hore, berhasil menyeberang sungai sampai ke daratan!\""
      ],
      "skills": [
          "motorik-kasar",
          "keseimbangan",
          "perencanaan-gerak"
      ],
      "ifNotInterested": [
          "Rapatkan jarak kardus agar anak cukup melangkah biasa",
          "Pegang satu tangannya saat menyeberang",
          "Letakkan mainan di ujung pulau terakhir sebagai tujuan"
      ],
      "variation": "Lakukan dengan melompat dua kaki bersamaan dari satu kardus ke kardus berikutnya."
  },
  {
      "id": "meniup-bola-kapas-lintas-meja",
      "title": "Tiup Bola Kapas Meluncur di Meja",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "bola"
      ],
      "prep": "none",
      "steps": [
          "Duduk sejajar dengan permukaan meja makan atau meja rendah bersama anak.",
          "Letakkan sebutir bola kapas atau gumpalan tisu ringan di depan si kecil.",
          "Contohkan memonyongkan bibir dan meniup kencang: \"Fuuuh!\".",
          "Ajak si kecil meniup bola kapas hingga menggelinding melintasi meja ke arah Anda."
      ],
      "parentScript": [
          "\"Tarik napas lewat hidung... monyongkan bibirmu!\"",
          "\"Tiup sekuat tenaga: fuuuh!\"",
          "\"Lihat bola kapasnya meluncur cepat seperti awan!\"",
          "\"Hebat sekali tiupan angin dari mulut adik!\""
      ],
      "skills": [
          "motorik-oral",
          "koordinasi-napas",
          "bahasa"
      ],
      "ifNotInterested": [
          "Gunakan sedotan minuman untuk mengarahkan tiupan angin",
          "Tiup bersama-sama ke arah bola kapas yang sama",
          "Ganti kapas dengan sobekan kertas krep warna cerah"
      ],
      "variation": "Buat garis gawang di ujung meja menggunakan dua gelas plastik terbalik."
  },
  {
      "id": "mengelompokkan-tutup-botol-warna",
      "title": "Sortir Warna Tutup Botol",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "botol",
          "wadah"
      ],
      "prep": "minimal",
      "steps": [
          "Kumpulkan beberapa tutup botol dalam dua warna berbeda (misal: merah dan biru).",
          "Sediakan dua piring atau wadah kecil.",
          "Tunjukkan: \"Ini tempat tutup botol merah, dan ini tempat tutup botol biru\".",
          "Beri kesempatan si kecil memilah tutup botol satu per satu ke wadah yang sesuai."
      ],
      "parentScript": [
          "\"Tutup botol warna merah masuk ke piring merah: kluk!\"",
          "\"Tutup botol warna biru masuk ke piring biru: kluk!\"",
          "\"Mana lagi yang warna merah sayang?\"",
          "\"Cermat sekali mata adik mencocokkan warnanya!\""
      ],
      "skills": [
          "kognitif",
          "pemilahan-warna",
          "motorik-halus"
      ],
      "ifNotInterested": [
          "Mulai dengan hanya 3 tutup botol untuk tiap warna",
          "Susun tutup botol membentuk menara koin sesuai warnanya",
          "Puji setiap keberhasilan anak dengan tos ceria"
      ],
      "variation": "Tingkatkan tantangan menjadi 3 warna berbeda setelah anak mahir."
  },
  {
      "id": "bermain-lintang-rintangan-kursi",
      "title": "Merayap di Bawah Kolong Kursi",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 15,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "kain"
      ],
      "prep": "minimal",
      "steps": [
          "Sampirkan kain panjang atau seprai di atas 2 buah kursi membentuk tenda gua.",
          "Duduklah di sisi seberang gua kursi dan lambaikan tangan.",
          "Ajak si kecil merayap atau merangkak rendah menembus kolong kursi.",
          "Peluk hangat saat anak berhasil keluar dari ujung tenda."
      ],
      "parentScript": [
          "\"Ada terowongan rahasia di bawah kursi!\"",
          "\"Merunduk rendah dan merayap pelan-pelan sayang.\"",
          "\"Maju terus sedikit lagi, Bunda tunggu di sini!\"",
          "\"Hore, berhasil keluar dari gua! Peluk erat anak pemberani Bunda!\""
      ],
      "skills": [
          "motorik-kasar",
          "spasial",
          "keberanian"
      ],
      "ifNotInterested": [
          "Buka kain penutup lebih tinggi agar terang",
          "Bawa senter kecil saat merayap di dalam",
          "Gulingkan bola favorit melintasi kolong terlebih dahulu"
      ],
      "variation": "Letakkan bantal empuk di dasar kolong kursi sebagai rintangan bergelombang."
  },
  {
      "id": "bermain-ketukan-panci-dapur",
      "title": "Perkusi Nada Panci dan Sendok",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "sendok",
          "wadah"
      ],
      "prep": "none",
      "steps": [
          "Letakkan panci kecil, wajan tebal, dan mangkuk melamin secara terbalik di lantai.",
          "Berikan sendok kayu atau sendok silikon kepada si kecil.",
          "Ketukkan sendok ke masing-masing wadah dan dengarkan perbedaan nadanya: \"Ting, tong, dung!\".",
          "Ajak anak mengetuk berirama mengikuti hitungan satu-dua-tiga."
      ],
      "parentScript": [
          "\"Dengar nada panci ini: ting ting nyaring!\"",
          "\"Sekarang ketuk mangkuk ini: tong tong bulat!\"",
          "\"Ayo kita main ketukan bersama: satu dua tiga, ketuk!\"",
          "\"Seru sekali ketukan irama perkusi dapur adik!\""
      ],
      "skills": [
          "auditori",
          "ritme",
          "sebab-akibat"
      ],
      "ifNotInterested": [
          "Ketuk pelan dengan irama berbisik",
          "Gunakan ketukan hitungan berirama satu-dua-tiga gembira",
          "Ganti sendok dengan telapak tangan langsung"
      ],
      "variation": "Ajak anak bergantian: Bunda ketuk 2 kali, lalu adik tirukan ketuk 2 kali."
  },
  {
      "id": "sensasi-menginjak-jejak-kain-basah-kering",
      "title": "Jalan Sensorik Kain Basah dan Kering",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "calm",
      "location": "indoor",
      "materials": [
          "kain"
      ],
      "prep": "minimal",
      "steps": [
          "Bentangkan satu handuk kering dan satu handuk lembap suam kuku di atas lantai anti selip.",
          "Bimbing anak berjalan tanpa alas kaki melintasi handuk kering, lalu berpindah ke handuk lembap.",
          "Tanyakan sensasi yang dirasakan telapak kakinya: \"Mana yang dingin basah? Mana yang hangat kering?\".",
          "Keringkan kakinya dengan handuk lembut setelah selesai."
      ],
      "parentScript": [
          "\"Langkahkan kakimu ke handuk ini: empuk dan kering.\"",
          "\"Sekarang melangkah ke sebelah: wah, ada rasa sejuk lembap!\"",
          "\"Geli-geli segar di telapak kaki ya?\"",
          "\"Alhamdulillah, nikmat indra peraba kaki yang peka!\""
      ],
      "skills": [
          "sensorik-taktil",
          "diskriminasi-sensorik",
          "bahasa"
      ],
      "ifNotInterested": [
          "Sentuhkan dengan telapak tangan terlebih dahulu",
          "Pegang kedua tangannya sambil berjalan beriringan",
          "Lakukan setelah waktu mandi sore"
      ],
      "variation": "Tambahkan keset berbulu tebal sebagai stasiun tekstur ketiga."
  },
  {
      "id": "bermain-bayangan-hewan-tangan",
      "title": "Tebak Bayangan Hewan di Dinding",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "calm",
      "location": "indoor",
      "materials": [],
      "prep": "minimal",
      "steps": [
          "Redupkan lampu kamar dan nyalakan lampu senter mengarah ke dinding polos.",
          "Bentuk jemari tangan Anda menyerupai bayangan moncong anjing atau kelinci bertelinga panjang.",
          "Gerakkan jemari sambil menirukan suaranya: \"Cuit cuit, ini kelinci melompat!\".",
          "Ajak anak mencoba menggerakkan kedua tangannya di depan sorotan cahaya senter."
      ],
      "parentScript": [
          "\"Lihat di dinding, ada bayangan telinga panjang kelinci!\"",
          "\"Hop hop hop, kelincinya melompat di dinding!\"",
          "\"Sekarang adik coba rentangkan jarimu di depan cahaya senter.\"",
          "\"Wah, bayangan tangan adik membesar tinggi sekali!\""
      ],
      "skills": [
          "visual",
          "imajinasi",
          "motorik-halus"
      ],
      "ifNotInterested": [
          "Gunakan boneka kecil untuk membentuk bayangan jelas di dinding",
          "Tepuk bayangan di dinding bersama-sama",
          "Dekatkan senter ke tangan agar bayangan mengecil"
      ],
      "variation": "Ajak anak mengejar bayangan tangan Anda yang bergerak di dinding."
  },
  {
      "id": "menyelenggarakan-lomba-mobil-meluncur-kardus",
      "title": "Luncurkan Mobil di Papan Kardus Miring",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 15,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "kardus"
      ],
      "prep": "minimal",
      "steps": [
          "Sandarkan selembar kardus tebal ke sofa membentuk bidang seluncuran miring.",
          "Siapkan dua mainan mobil atau dua botol bulat kecil.",
          "Pegang mobil di puncak seluncuran bersama anak sambil berhitung: \"Satu, dua, tiga... lepaaas!\".",
          "Perhatikan mobil yang meluncur kencang menuruni papan kardus ke lantai."
      ],
      "parentScript": [
          "\"Mobil merah dan mobil biru siap di garis start!\"",
          "\"Satu... dua... tiga... meluncur kencaaang!\"",
          "\"Wuuush! Mobilnya melaju kencang sekali di seluncuran!\"",
          "\"Mobil siapa yang meluncur paling jauh ya?\""
      ],
      "skills": [
          "sebab-akibat",
          "gravitasi",
          "kognitif"
      ],
      "ifNotInterested": [
          "Luncurkan bola plastik warna-warni menuruni kardus",
          "Tinggikan kemiringan kardus agar luncuran lebih cepat",
          "Letakkan bantal di bawah sebagai penghalang empuk"
      ],
      "variation": "Bandingkan luncuran benda bulat (bola) dengan benda datar (kotak balok)."
  },
  {
      "id": "meronce-sedotan-ke-benang-wol",
      "title": "Meronce Potongan Sedotan Warna-Warni",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "wadah"
      ],
      "prep": "minimal",
      "steps": [
          "Gunting sedotan kertas atau sedotan plastik besar menjadi potongan-potongan kecil 3 cm.",
          "Sediakan tali sepatu atau benang tebal dengan ujung yang kaku.",
          "Tunjukkan cara memasukkan ujung tali ke lubang sedotan dan menariknya keluar.",
          "Bimbing anak meronce hingga terbentuk rantai gelang atau kalung warna-warni."
      ],
      "parentScript": [
          "\"Pegang potongan sedotan dengan tangan kiri, tali dengan tangan kanan.\"",
          "\"Tusukkan talinya menembus lubang sedotan: cling!\"",
          "\"Tarik dari ujung satunya: masuk satu gelang cantik!\"",
          "\"Tekun sekali tangan adik merangkai sedotannya!\""
      ],
      "skills": [
          "motorik-halus",
          "koordinasi-bilateral",
          "fokus"
      ],
      "ifNotInterested": [
          "Gunakan sedotan dengan diameter sangat besar",
          "Pakaikan kalung hasil ronce ke leher boneka",
          "Ganti tali dengan stik kawat berbulu (pipe cleaner)"
      ],
      "variation": "Pola selang-seling warna (misal: merah, kuning, merah, kuning)."
  },
  {
      "id": "menghitung-tiga-bantal-susun",
      "title": "Menghitung Tiga Bantal Susun",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "bantal"
      ],
      "prep": "none",
      "steps": [
          "Ambil tiga buah bantal sofa yang bersih.",
          "Tumpuk bantal satu per satu bersama anak sambil menghitung lantang: \"Satu... dua... tiga!\".",
          "Tepuk bantal teratas dan rasakan keempukannya.",
          "Ajak anak duduk di atas tumpukan bantal seperti di kursi singgasana raja kecil."
      ],
      "parentScript": [
          "\"Ayo kita tumpuk bantalnya: satu bantal merah...\"",
          "\"Dua bantal biru... tiga bantal hijau!\"",
          "\"Ada tiga bantal empuk tersusun tinggi!\"",
          "\"Duduk di atas bantal seperti pangeran kecil Bunda!\""
      ],
      "skills": [
          "konsep-angka",
          "bahasa",
          "kognitif"
      ],
      "ifNotInterested": [
          "Runtuhkan tumpukan bantal sambil tertawa bersama",
          "Lompat dari tumpukan bantal rendah ke karpet",
          "Peluk ketiga bantal sekaligus di dada"
      ],
      "variation": "Minta anak mengambilkan bantal satu per satu saat Anda menyebutkan angkanya."
  },
  {
      "id": "bermain-membungkus-kado-kejutan",
      "title": "Bungkus dan Buka Hadiah Mainan",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "kain",
          "kertas"
      ],
      "prep": "minimal",
      "steps": [
          "Bungkus mainan favorit anak dengan selembar kain atau kertas bekas tanpa selotip.",
          "Berikan bungkusan ke tangan anak: \"Ada hadiah kejutan untuk anak hebat!\".",
          "Ajak si kecil membuka lipatan pembungkus dengan kedua tangannya: \"Buka buka buka!\".",
          "Rayakan kebahagiaan saat mainan di dalamnya berhasil terlihat."
      ],
      "parentScript": [
          "\"Wah, ada kado istimewa untuk adik!\"",
          "\"Buka lipatan kainnya perlahan: apa ya isinya?\"",
          "\"Tadaaa! Mobil kesayangan adik ada di dalam!\"",
          "\"Senang sekali melihat senyum bahagia anak Bunda!\""
      ],
      "skills": [
          "motorik-halus",
          "keingintahuan",
          "sosial-emosional"
      ],
      "ifNotInterested": [
          "Biarkan sebagian mainan menyembul dari pembungkus",
          "Bungkus bersama-sama lalu berikan ke boneka",
          "Gunakan kertas yang berbunyi gemerisik lucu"
      ],
      "variation": "Tantang anak membungkus mainannya sendiri menggunakan saputangan."
  },
  {
      "id": "melipat-kain-handuk-dua-kali",
      "title": "Melipat Handuk Kecil Bersama",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "kain"
      ],
      "prep": "none",
      "steps": [
          "Bentangkan handuk kecil atau saputangan di atas meja datar.",
          "Tunjukkan cara memegang dua sudut bawah dan melipatnya ke atas mempertemukan dua sudut lainnya.",
          "Ratakan lipatan dengan telapak tangan: \"Sreeet, lurus dan rapi!\".",
          "Beri kesempatan si kecil mencoba melipat saputangannya sendiri."
      ],
      "parentScript": [
          "\"Pegang dua sudut di bawah: angkat ke atas, lipat dua!\"",
          "\"Usap permukaannya dengan telapak tanganmu: sreeet rapi!\"",
          "\"Hebat, saputangannya jadi kecil dan rapi tersimpan.\"",
          "\"Pintar sekali anak Bunda belajar mandiri melipat kain!\""
      ],
      "skills": [
          "motorik-halus",
          "kemandirian",
          "koordinasi-mata-tangan"
      ],
      "ifNotInterested": [
          "Gunakan kain yang bergambar kartun ceria",
          "Jadikan kain lipat sebagai kasur tidur boneka",
          "Lipat bersama-sama dengan tangan Anda menuntun tangannya"
      ],
      "variation": "Lakukan lipatan kedua dari kiri ke kanan sehingga membentuk persegi kecil."
  },
  {
      "id": "berjalan-mengikuti-tali-lurus",
      "title": "Berjalan Titian Tali di Lantai",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "active",
      "location": "indoor",
      "materials": [],
      "prep": "minimal",
      "steps": [
          "Rentangkan tali rafia atau selotip kertas lurus sepanjang 2–3 meter di lantai.",
          "Rentangkan kedua tangan ke samping seperti sayap burung untuk menjaga keseimbangan.",
          "Contohkan melangkah perlahan dengan kaki menapak tepat di atas garis tali.",
          "Ajak si kecil meniti garis tali dari ujung ke ujung tanpa keluar jalur."
      ],
      "parentScript": [
          "\"Rentangkan kedua tanganmu ke samping: seimbang seperti pesawat!\"",
          "\"Injak garis talinya pelan-pelan: satu langkah, dua langkah...\"",
          "\"Jaga badanmu tetap tegak di atas garis ya sayang.\"",
          "\"Hore, berhasil meniti jembatan tali sampai ke ujung!\""
      ],
      "skills": [
          "motorik-kasar",
          "keseimbangan",
          "daya-fokus"
      ],
      "ifNotInterested": [
          "Pegang satu tangannya saat meniti",
          "Letakkan mainan di ujung tali yang harus diambil",
          "Buat garis lebih tebal menggunakan handuk gulung"
      ],
      "variation": "Buat garis tali berliku-liku (zigzag) untuk melatih kelincahan belok."
  },
  {
      "id": "bermain-koki-membuat-pancake-adonan",
      "title": "Koki Cilik Menepuk Adonan Kue",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "plastik",
          "wadah"
      ],
      "prep": "minimal",
      "steps": [
          "Buat gumpalan adonan lembut dari tepung dan air suam kuku, masukkan ke kantong ziploc tebal.",
          "Letakkan kantong di atas meja atau nampan.",
          "Ajak si kecil menekan dan menepuk-nepuk adonan dengan telapak tangannya hingga pipih bulat seperti kue pancake.",
          "Pura-pura memanggang kue pancake dan menyajikannya di piring plastik."
      ],
      "parentScript": [
          "\"Ayo koki cilik kita buat pancake lezat!\"",
          "\"Tepuk adonannya sampai pipih bulat: pluk pluk pluk!\"",
          "\"Wah, kuenya mengembang bulat sempurna!\"",
          "\"Pancake hangat siap disajikan untuk sarapan bersama Bunda!\""
      ],
      "skills": [
          "pretend-play",
          "sensorik",
          "motorik-halus"
      ],
      "ifNotInterested": [
          "Gunakan cetakan wadah plastik untuk mencetak bentuk",
          "Beri aroma vanila lembut pada adonan",
          "Biarkan anak meremas bebas tanpa harus membentuk bulat"
      ],
      "variation": "Gunakan sendok plastik untuk memotong 'kue pancake' menjadi beberapa bagian."
  },
  {
      "id": "mencocokkan-kaos-kaki-sesuai-pasangan",
      "title": "Mencocokkan Pasangan Kaus Kaki",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "chill",
      "location": "indoor",
      "materials": [],
      "prep": "minimal",
      "steps": [
          "Ambil 3 pasang kaus kaki yang motif atau warnanya berbeda jelas.",
          "Pisahkan pasangannya dan acak di atas lantai karpet.",
          "Pegang satu kaus kaki dan tanyakan: \"Mana kaus kaki yang kembar sama seperti ini?\".",
          "Beri waktu si kecil mencari dan menyatukan kedua kaus kaki yang sama pasangannya."
      ],
      "parentScript": [
          "\"Ini kaus kaki bergaris biru.\"",
          "\"Cari pasangannya yang sama persis: mana ya temannya?\"",
          "\"Ketemu! Ini dia pasangan yang cocok!\"",
          "\"Teliti sekali mata anak Bunda menemukan pasangannya!\""
      ],
      "skills": [
          "kognitif",
          "visual-matching",
          "daya-ingat"
      ],
      "ifNotInterested": [
          "Mulai dengan 2 pasang yang warnanya sangat mencolok (misal merah dan kuning)",
          "Bantu tunjukkan salah satu fiturnya: \"Lihat, ini ada gambar kucingnya\"",
          "Pakaikan kaus kaki yang cocok ke kaki anak"
      ],
      "variation": "Gulung kedua kaus kaki bersama-sama menjadi bola bundar."
  },
  {
      "id": "membantu-menyiram-tanaman-air-gelas",
      "title": "Menyiram Tanaman Pot dengan Gelas",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "active",
      "location": "outdoor",
      "materials": [
          "gelas"
      ],
      "prep": "minimal",
      "steps": [
          "Bawa si kecil ke halaman atau teras rumah dekat pot tanaman.",
          "Isi gelas plastik dengan sedikit air.",
          "Tunjukkan cara memegang gelas dengan hati-hati dan menuang air ke tanah di sekitar akar tanaman.",
          "Amati tanah yang basah dan daun hijau yang segar tersiram air."
      ],
      "parentScript": [
          "\"Tanamannya haus, ayo kita beri minum air segar!\"",
          "\"Tuang airnya perlahan ke tanah: kucur kucur!\"",
          "\"Tanaman ciptaan Tuhan jadi hijau segar dan senang tersiram air.\"",
          "\"Pintar dan penyayang sekali anak Bunda merawat tanaman di rumah!\""
      ],
      "skills": [
          "kemandirian",
          "peduli-lingkungan",
          "motorik-kasar"
      ],
      "ifNotInterested": [
          "Gunakan spons basah yang diperas ke atas pot tanaman",
          "Perhatikan cacing atau semut kecil di tanah",
          "Elus daun tanaman bersama-sama"
      ],
      "variation": "Gunakan semprotan air genggam (spray bottle) kecil untuk melatih kekuatan jari tangan."
  },
  {
      "id": "bermain-lintasan-bola-pipa-kardus",
      "title": "Meluncurkan Bola Lewat Tabung Kardus",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 15,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "kardus",
          "bola"
      ],
      "prep": "minimal",
      "steps": [
          "Tempelkan tabung kardus bekas tisu gulung atau gulungan kalender miring di dinding menggunakan selotip.",
          "Letakkan mangkuk plastik di dasar bawah tabung sebagai penampung.",
          "Berikan bola pingpong atau kelereng kayu kepada si kecil untuk dijatuhkan ke lubang atas tabung.",
          "Perhatikan bola meluncur deras keluar dari bawah dan mendarat di mangkuk: \"Cemplung!\"."
      ],
      "parentScript": [
          "\"Masukkan bolanya ke lubang atas tabung: satu, dua, tiga!\"",
          "\"Sreeet! Bolanya meluncur cepat di dalam pipa!\"",
          "\"Plung! Mendarat tepat di mangkuk bawah!\"",
          "\"Hore, kita luncurkan lagi bolanya yuk!\""
      ],
      "skills": [
          "sebab-akibat",
          "koordinasi-mata-tangan",
          "gravitasi"
      ],
      "ifNotInterested": [
          "Gunakan tabung yang lebih pendek dan lebar",
          "Jatuhkan kancing baju warna-warni yang bersuara klotak",
          "Pegang tabung di tangan Anda dan biarkan anak mengintip dari ujungnya"
      ],
      "variation": "Sambung dua tabung kardus menjadi seluncuran yang lebih panjang dan berkelok."
  },
  {
      "id": "membuat-rumah-rumahan-kardus-boneka",
      "title": "Membangun Rumah Kardus Boneka",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "kardus",
          "boneka",
          "kain"
      ],
      "prep": "minimal",
      "steps": [
          "Gunakan kardus bekas terbuka sebagai ruangan rumah boneka.",
          "Letakkan kain lap bersih sebagai karpet dan sepotong spons sebagai tempat tidur.",
          "Ajak si kecil menata boneka kesayangannya masuk ke dalam rumah barunya.",
          "Bercakap-cakap bersama anak mengenai aktivitas boneka di dalam rumahnya."
      ],
      "parentScript": [
          "\"Ini rumah baru yang nyaman untuk boneka beruang!\"",
          "\"Gelar karpet kainnya di lantai kardus sayang.\"",
          "\"Tidurkan boneka di kasur empuknya: selamat istirahat boneka manis.\"",
          "\"Kreatif sekali tangan arsitek cilik Bunda!\""
      ],
      "skills": [
          "pretend-play",
          "kreativitas",
          "spasial"
      ],
      "ifNotInterested": [
          "Gambar pintu dan jendela di dinding kardus menggunakan krayon",
          "Masukkan mainan mobil-mobilan ke dalam garasi kardus",
          "Gunakan boneka berukuran kecil agar leluasa di dalam kotak"
      ],
      "variation": "Pasang atap segitiga dari lipatan kardus di atas kotak rumah boneka."
  },
  {
      "id": "bermain-tebak-suara-hewan-cerita",
      "title": "Tirukan Suara Hewan dan Gerakannya",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "active",
      "location": "indoor",
      "materials": [],
      "prep": "none",
      "steps": [
          "Duduk berhadapan di atas karpet bersama si kecil.",
          "Sebutkan satu nama hewan dan tirukan gerakannya (misal: kelinci melompat-lompat).",
          "Tanyakan pada si kecil: \"Bagaimana suara kambing mengembik?\".",
          "Ajak anak bersuara \"Mbeee...\" sambil bergoyang riang bersama."
      ],
      "parentScript": [
          "\"Kambing makannya rumput hijau: mbee mbee!\"",
          "\"Kalau bebek jalannya bergoyang-goyang: kwek kwek kwek!\"",
          "\"Adik bisa tirukan cara melompat katak?\"",
          "\"Lincah dan lucu sekali gerakan anak Bunda!\""
      ],
      "skills": [
          "bahasa",
          "motorik-kasar",
          "peniruan"
      ],
      "ifNotInterested": [
          "Gunakan gambar hewan di buku cerita sebagai panduan visual",
          "Mulai dengan suara kucing manis yang paling akrab",
          "Gunakan boneka hewan tangan"
      ],
      "variation": "Bunda buat suaranya, lalu biarkan si kecil menebak nama hewannya."
  },
  {
      "id": "bermain-menyusun-puzzle-tiga-bagian",
      "title": "Puzzle Gambar Karton Dua Bagian",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "kertas",
          "kardus"
      ],
      "prep": "minimal",
      "steps": [
          "Gunting gambar hewan atau buah dari majalah bekas, tempelkan pada karton, lalu potong menjadi dua bagian lurus.",
          "Pisahkan kedua potongan gambar di atas meja.",
          "Tunjukkan potongan kepala hewan dan minta anak mencari potongan badannya.",
          "Bimbing anak mempertemukan kedua tepi potongan hingga gambarnya utuh kembali."
      ],
      "parentScript": [
          "\"Ini gambar kepala kucing belang yang manis.\"",
          "\"Mana potongan badan dan ekornya ya?\"",
          "\"Satukan kedua sisinya: klik! Gambarnya jadi utuh!\"",
          "\"Pintar sekali daya analisis mata anak Bunda!\""
      ],
      "skills": [
          "kognitif",
          "visual-spatial",
          "pemecahan-masalah"
      ],
      "ifNotInterested": [
          "Mulai dengan gambar buah apel bulat yang sangat sederhana",
          "Bantu dorong satu bagian mendekati bagian lainnya",
          "Gunakan gambar foto keluarga sendiri"
      ],
      "variation": "Tingkatkan menjadi potongan 3 bagian berbentuk segitiga atau zigzag."
  },
  {
      "id": "bermain-menangkap-gelembung-sabun-udara",
      "title": "Tangkap Gelembung Terbang di Udara",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 15,
      "energy": "active",
      "location": "outdoor",
      "materials": [],
      "prep": "minimal",
      "steps": [
          "Bawa si kecil ke teras atau halaman terbuka.",
          "Tiup beberapa gelembung sabun beterbangan melayang di udara.",
          "Ajak anak mendongak memperhatikan gelembung pelangi yang melayang tertiup angin.",
          "Beri semangat saat si kecil berlari kecil dan menepuk gelembung dengan kedua tangannya: \"Plop!\"."
      ],
      "parentScript": [
          "\"Lihat gelembung bulat melayang tinggi ditiup angin!\"",
          "\"Ada warna pelangi berkilau di gelembungnya!\"",
          "\"Kejar gelembungnya sayang: tepuk dengan tanganmu, plop!\"",
          "\"Tertawa riang sekali anak Bunda mengejar gelembung!\""
      ],
      "skills": [
          "motorik-kasar",
          "visual-tracking",
          "koordinasi-mata-tangan"
      ],
      "ifNotInterested": [
          "Tiup gelembung rendah mendekati telapak tangannya",
          "Biarkan gelembung mendarat di rumput tanpa pecah",
          "Ajak anak memegang stik peniup gelembung"
      ],
      "variation": "Tantang anak menangkap gelembung menggunakan permukaan piring plastik basah."
  },
  {
      "id": "mengurutkan-balok-besar-ke-kecil",
      "title": "Urutkan Balok dari Terbesar ke Terkecil",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "balok"
      ],
      "prep": "none",
      "steps": [
          "Sediakan 3 buah balok atau kotak dengan ukuran yang jelas berbeda (besar, sedang, kecil).",
          "Tunjukkan balok yang paling besar dan letakkan di sisi paling kiri.",
          "Ajak si kecil membandingkan ukuran balok yang tersisa.",
          "Bimbing anak menata balok sedang di tengah dan balok kecil di sisi paling kanan."
      ],
      "parentScript": [
          "\"Ini balok paling besar, seperti gajah!\"",
          "\"Yang ini balok sedang, dan yang ini balok paling kecil mungil.\"",
          "\"Ayo kita jejerkan dari yang paling besar ke yang paling kecil.\"",
          "\"Hebat, susunan ukuran balok adik rapi sekali!\""
      ],
      "skills": [
          "konsep-ukuran",
          "kognitif",
          "perbandingan"
      ],
      "ifNotInterested": [
          "Tumpuk balok membentuk menara piramida bertingkat",
          "Gunakan mangkuk plastik bersusun",
          "Sentuhkan permukaan balok besar dan kecil ke tangannya"
      ],
      "variation": "Minta anak menutup mata dan meraba untuk menebak balok yang paling besar."
  },
  {
      "id": "gerak-tubuh-kepala-pundak-lutut-kaki",
      "title": "Sentuh Kepala, Pundak, Lutut, Kaki",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "active",
      "location": "indoor",
      "materials": [],
      "prep": "none",
      "steps": [
          "Berdiri berhadapan dengan si kecil di depan cermin atau di karpet terbuka.",
          "Sebutkan nama bagian tubuh secara berurutan: \"Kepala, pundak, lutut, kaki!\".",
          "Contohkan menyentuh kepala dengan kedua tangan, lalu pundak, lalu membungkuk menyentuh lutut dan jari kaki.",
          "Ajak anak menirukan gerakan anggota tubuh tersebut dengan tempo perlahan lalu semakin cepat."
      ],
      "parentScript": [
          "\"Pegang kepalamu dengan dua tangan!\"",
          "\"Turun ke pundak... bungkuk sentuh lutut dan kaki!\"",
          "\"Sekarang kita percepat gerakannya yuk!\"",
          "\"Lincah dan tepat sekali gerakan tubuh anak pintar Bunda!\""
      ],
      "skills": [
          "kesadaran-tubuh",
          "motorik-kasar",
          "koordinasi"
      ],
      "ifNotInterested": [
          "Lakukan sambil duduk santai di kasur",
          "Sentuh bagian wajah seperti hidung dan telinga terlebih dahulu",
          "Kecup keningnya setiap kali menyentuh kepala"
      ],
      "variation": "Ubah permainan menjadi 'Bunda Berkata': hanya sentuh anggota tubuh jika ada kata 'Bunda berkata'."
  },
  {
      "id": "merobek-dan-menempel-kertas-kolase",
      "title": "Kolase Kertas Sobek di Piring Plastik",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "kertas",
          "wadah"
      ],
      "prep": "minimal",
      "steps": [
          "Sediakan kertas origami warna-warni dan sedikit air atau lem kanji aman pada piring plastik.",
          "Ajak si kecil merobek kertas menjadi serpihan-serpihan kecil menggunakan jempol dan telunjuk.",
          "Oleskan sedikit perekat pada permukaan piring kertas atau kardus.",
          "Ajak anak menempelkan serpihan kertas warna-warni memenuhi permukaan piring."
      ],
      "parentScript": [
          "\"Robek kertas merahnya jadi kecil-kecil: sret sret!\"",
          "\"Tempelkan di atas piring: tepuk pelan sampai menempel!\"",
          "\"Tambah lagi warna kuning di sebelahnya.\"",
          "\"Masya Allah, lukisan mosaik warna-warni adik cantik sekali!\""
      ],
      "skills": [
          "motorik-halus",
          "kreativitas",
          "koordinasi-mata-tangan"
      ],
      "ifNotInterested": [
          "Gunakan kertas yang sudah digunting bentuk lingkaran",
          "Gunakan perekat stiker yang tinggal dilepas tempel",
          "Bantu memegang kertas saat ia merobek"
      ],
      "variation": "Buat bentuk lingkaran wajah tersenyum dari susunan kertas sobek tersebut."
  },
  {
      "id": "mengelap-tumpahan-air-di-nampan",
      "title": "Mengelap Tumpahan Air dengan Spons",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "wadah"
      ],
      "prep": "minimal",
      "steps": [
          "Tuang 3 sendok air ke atas nampan plastik datar.",
          "Berikan spons cuci kecil kering ke tangan anak.",
          "Tunjukkan cara menempelkan spons ke genangan air hingga air terserap habis: \"Hap, airnya masuk ke dalam spons!\".",
          "Bimbing anak memeras spons ke dalam mangkuk kecil hingga airnya menetes keluar."
      ],
      "parentScript": [
          "\"Ada tumpahan air di nampan, ayo kita serap pakai spons!\"",
          "\"Tekan sponsnya ke air: nyesss, airnya terserap semua!\"",
          "\"Sekarang peras sponsnya di atas mangkuk: kucur kucur airnya keluar!\"",
          "\"Nampannya jadi kering dan bersih kembali, hebat!\""
      ],
      "skills": [
          "kemandirian",
          "kekuatan-jari",
          "sebab-akibat"
      ],
      "ifNotInterested": [
          "Beri tetes pewarna makanan biru pada air",
          "Gunakan lap kain serat microfiber",
          "Ajak anak mengelap meja makannya sendiri"
      ],
      "variation": "Lomba memindahkan air dari satu piring ke piring lain menggunakan spons peras."
  },
  {
      "id": "bermain-sembunyi-benda-di-tangan",
      "title": "Tebak Kancing di Tangan Mana",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 5,
      "energy": "chill",
      "location": "indoor",
      "materials": [],
      "prep": "none",
      "steps": [
          "Tunjukkan kancing baju besar atau tutup botol di telapak tangan Anda.",
          "Di depan mata anak, sembunyikan kancing ke salah satu kepalan tangan di belakang punggung.",
          "Sodorkan kedua kepalan tangan ke depan si kecil: \"Ada di tangan kanan atau tangan kiri?\".",
          "Buka kepalan tangan yang ditunjuk si kecil dengan ekspresi terkejut riang."
      ],
      "parentScript": [
          "\"Lihat tutup botolnya ada di telapak tangan Bunda.\"",
          "\"Simpan di balik punggung... tebak di tangan mana sembunyinya?\"",
          "\"Tunjuk satu tangan adik: buka kepalannya!\"",
          "\"Ketemu! Yeeay, tepat sekali pilihan tangan adik!\""
      ],
      "skills": [
          "kognitif",
          "daya-ingat",
          "fokus"
      ],
      "ifNotInterested": [
          "Biarkan sebagian benda menyembul dari sela jemari kepalan",
          "Gunakan mainan kesukaannya yang berukuran pas dalam genggaman",
          "Tukar peran: biarkan anak yang menyembunyikan benda di tangannya"
      ],
      "variation": "Sembunyikan di bawah salah satu dari dua mangkuk plastik terbalik."
  },
  {
      "id": "berjalan-jinjit-seperti-jerapah-tinggi",
      "title": "Langkah Jinjit Menatap Langit",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "active",
      "location": "indoor",
      "materials": [],
      "prep": "none",
      "steps": [
          "Ajak si kecil berdiri tegak di tengah ruangan.",
          "Rentangkan kedua tangan lurus ke atas setinggi mungkin sambil mengangkat kedua tumit kaki berjinjit.",
          "Ajak berjalan jinjit melintasi karpet perlahan: \"Tinggi sekali seperti jerapah meraih daun!\".",
          "Turunkan tumit perlahan dan rilekskan tubuh sambil tersenyum bangga."
      ],
      "parentScript": [
          "\"Angkat tanganmu tinggi ke atas, jinjitkan kedua kakimu!\"",
          "\"Tinggi sekali jerapah kecil Bunda melangkah!\"",
          "\"Tap tap tap, seimbang dan tegak langkah kakimu sayang.\"",
          "\"Kaki adik semakin kokoh dan lincah melangkah!\""
      ],
      "skills": [
          "motorik-kasar",
          "keseimbangan",
          "kekuatan-kaki"
      ],
      "ifNotInterested": [
          "Pegang kedua tangannya yang terangkat ke atas",
          "Tempelkan stiker cerah di dinding agak tinggi untuk disentuh saat jinjit",
          "Beri tepukan tangan ritmis berderap ceria"
      ],
      "variation": "Kombinasikan dengan berjalan mengendap-endap pelan seperti kucing."
  },
  {
      "id": "bermain-meniup-balon-lepas-gembira",
      "title": "Mengejar Balon Meluncur Ceria",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "balon"
      ],
      "prep": "minimal",
      "steps": [
          "Tiup balon karet besar bersama anak tanpa mengikat ujungnya.",
          "Ajak anak menghitung mundur: \"Tiga... dua... satu... terbang!\".",
          "Lepaskan balon dan biarkan meluncur meliuk-liuk di udara sambil berdesis lucu.",
          "Ajak si kecil berlari mengejar tempat jatuhnya balon dan membawanya kembali ke Anda."
      ],
      "parentScript": [
          "\"Balonnya menggelembung besar terisi udara!\"",
          "\"Tiga, dua, satu... lepas! Wuuush terbang tinggi!\"",
          "\"Kejar balonnya sayang! Di mana balonnya mendarat?\"",
          "\"Cepat sekali lari adik menangkap balonnya!\""
      ],
      "skills": [
          "motorik-kasar",
          "visual-tracking",
          "sebab-akibat"
      ],
      "ifNotInterested": [
          "Ikat balon dan mainkan tepuk bola voli di udara",
          "Biarkan angin balon berhembus lembut ke rambutnya",
          "Gunakan balon berwarna cerah kesukaannya"
      ],
      "variation": "Tantang anak menangkap balon sebelum menyentuh lantai."
  },
  {
      "id": "menyelenggarakan-pawai-boneka-keliling-rumah",
      "title": "Pawai Boneka Cilik Keliling Rumah",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 15,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "boneka",
          "wadah"
      ],
      "prep": "none",
      "steps": [
          "Berikan wadah kaleng atau mangkuk plastik dan sendok kepada si kecil sebagai drum pawai.",
          "Gendong boneka kesayangan di pundak anak atau letakkan di dalam tas ransel kecilnya.",
          "Ajak si kecil berbaris berkeliling ruangan sambil memukul kaleng dan bersorak riang.",
          "Ajak seluruh anggota keluarga yang ada di rumah ikut bertepuk tangan menyemangati pawai."
      ],
      "parentScript": [
          "\"Pawai boneka dimulai: prok prok dung dung!\"",
          "\"Angkat kakimu berbaris tegak: satu, dua, satu, dua!\"",
          "\"Boneka senang sekali ikut pawai keliling rumah bersama adik.\"",
          "\"Gagah dan riang sekali komandan pawai cilik Bunda!\""
      ],
      "skills": [
          "motorik-kasar",
          "ritme",
          "sosial-emosional"
      ],
      "ifNotInterested": [
          "Tarik kardus yang berisi kumpulan boneka",
          "Pawai dengan berbisik pelan seperti mengendap-endap",
          "Pakaikan topi kertas di kepala anak"
      ],
      "variation": "Berhenti diam di tempat saat Bunda bilang 'Stop!' dan jalan lagi saat Bunda bilang 'Maju!'."
  },
  {
      "id": "memilah-kancing-besar-dua-warna",
      "title": "Kancing Pelangi Dua Warna",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "wadah"
      ],
      "prep": "minimal",
      "steps": [
          "Sediakan 5 kancing besar merah dan 5 kancing besar kuning di atas piring.",
          "Siapkan dua mangkuk kecil dengan alas kain merah dan kuning.",
          "Minta anak mengambil kancing satu per satu menggunakan jempol dan telunjuk.",
          "Masukkan kancing ke mangkuk yang warnanya serasi sambil menyebutkan nama warnanya."
      ],
      "parentScript": [
          "\"Ambil kancing kuning dengan jari mungilmu.\"",
          "\"Masukkan ke mangkuk kuning: kluk!\"",
          "\"Sekarang kancing merah masuk ke mangkuk merah.\"",
          "\"Rapi sekali pengelompokan warna buatan adik!\""
      ],
      "skills": [
          "pincer-grasp",
          "klasifikasi-warna",
          "kognitif"
      ],
      "ifNotInterested": [
          "Gunakan kancing untuk menyusun mata dan hidung boneka",
          "Jatuhkan kancing dari ketinggian ke mangkuk logam agar berbunyi nyaring",
          "Mulai dengan 3 kancing saja"
      ],
      "variation": "Gunakan pinset plastik besar untuk melatih kekuatan mencengkeram tangan."
  },
  {
      "id": "bermain-petak-umpet-suara-bel",
      "title": "Petak Umpet Sumber Bunyi Kerincing",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 15,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "botol"
      ],
      "prep": "minimal",
      "steps": [
          "Goyangkan botol berisi kerincing atau kelereng di balik pintu atau balik sofa.",
          "Tanyakan pada si kecil: \"Dengar suara gemerincing? Di mana ya bunyinya?\".",
          "Ajak anak berjalan mencari sumber bunyi tersebut hanya dengan mengandalkan telinganya.",
          "Sambut anak dengan pelukan gembira saat ia berhasil menemukan tempat Anda bersembunyi."
      ],
      "parentScript": [
          "\"Kling kling kling... di mana ya suara kerincing ini?\"",
          "\"Pasang telinga adik baik-baik: cari ke arah suara yuk!\"",
          "\"Mendekat ke balik pintu... ketemu!\"",
          "\"Pintar sekali telinga anak Bunda melacak sumber bunyi!\""
      ],
      "skills": [
          "auditori-spasial",
          "pemecahan-masalah",
          "motorik-kasar"
      ],
      "ifNotInterested": [
          "Perlihatkan diri Anda sedikit dari tempat sembunyi",
          "Goyangkan botol lebih keras dan berirama",
          "Gunakan suara panggilan lembut nama anak"
      ],
      "variation": "Tukar peran: biarkan anak membunyikan botol dan Anda yang mencarinya."
  },
  {
      "id": "membuat-teropong-mata-kardus-tisu",
      "title": "Teropong Pengamat Langit Kardus",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "kardus"
      ],
      "prep": "none",
      "steps": [
          "Gunakan tabung kardus bekas gulungan tisu bersih sebagai teropong satu mata.",
          "Dekatkan tabung ke mata anak dan arahkan pandangannya ke jendela atau benda tertentu di ruangan.",
          "Tanyakan: \"Apa yang adik lihat lewat teropong unik ini?\".",
          "Ajak anak mencari 3 benda berbeda di dalam rumah menggunakan teropongnya."
      ],
      "parentScript": [
          "\"Pasang teropong di matamu: intip dunia lewat lubang kecil!\"",
          "\"Coba cari jam dinding di atas sana: ketemu?\"",
          "\"Sekarang teropong boneka beruang di sudut sofa.\"",
          "\"Fokus sekali mata kapten cilik Bunda mengamati sekeliling!\""
      ],
      "skills": [
          "visual-fokus",
          "bahasa",
          "imajinasi"
      ],
      "ifNotInterested": [
          "Hias tabung kardus dengan selotip warna atau stiker",
          "Satukan dua tabung kardus dengan selotip membentuk teropong dua mata (binokular)",
          "Intip wajah Bunda lewat tabung"
      ],
      "variation": "Gunakan teropong untuk melihat daun dan awan di langit sore lewat jendela."
  },
  {
      "id": "bermain-koki-menggulung-kain-sushi",
      "title": "Menggulung Bolu Kain Pelangi",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "kain"
      ],
      "prep": "none",
      "steps": [
          "Bentangkan kain lap atau handuk kecil memanjang di atas meja.",
          "Letakkan dua balok kayu atau sendok di salah satu ujung kain sebagai 'isian kue'.",
          "Tunjukkan cara menggulung kain perlahan menggunakan kedua tangan dari bawah ke atas.",
          "Pura-pura memotong bolu gulung kain dan menyajikannya kepada anggota keluarga."
      ],
      "parentScript": [
          "\"Ayo koki cilik kita gulung bolu manis yang lezat!\"",
          "\"Pegang ujung kainnya: putar ke depan, gulung gulung gulung!\"",
          "\"Gulungannya padat dan rapi sekali!\"",
          "\"Nyam nyam, sedap sekali kue buatan anak pintar Bunda!\""
      ],
      "skills": [
          "motorik-halus",
          "koordinasi-bilateral",
          "pretend-play"
      ],
      "ifNotInterested": [
          "Gunakan kain yang bermotif warna-warni ceria",
          "Bantu memutar gulungan pertama",
          "Gunakan gulungan kain untuk menyelimuti boneka kecil"
      ],
      "variation": "Tantang anak membuka gulungan kain kembali tanpa menjatuhkan isian balok di dalamnya."
  },
  {
      "id": "bermain-melompati-alur-sungai-kertas",
      "title": "Melompati Sungai Garis Kertas",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 15,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "kertas"
      ],
      "prep": "minimal",
      "steps": [
          "Letakkan dua lembar kertas koran berjajar di lantai dengan jarak selebar 30 cm membentuk 'sungai'.",
          "Ajak anak berdiri di tepi sungai kertas.",
          "Tekuk kedua lutut, ayunkan tangan ke belakang, lalu melompat melompati sungai ke seberang: \"Hooop!\".",
          "Beri apresiasi ceria saat anak mendarat dengan kedua kaki tanpa menginjak sungai kertas."
      ],
      "parentScript": [
          "\"Ada sungai mengalir di depan kita!\"",
          "\"Tekuk lututmu kuat-kuat: satu, dua, tiga... lompaaat!\"",
          "\"Hooop! Mendarat mulus di daratan seberang!\"",
          "\"Luar biasa kekuatan tolakan kaki anak hebat Bunda!\""
      ],
      "skills": [
          "motorik-kasar",
          "kekuatan-kaki",
          "perencanaan-gerak"
      ],
      "ifNotInterested": [
          "Persempit lebar sungai menjadi hanya 15 cm",
          "Pegang kedua tangannya saat melompat",
          "Ganti kertas dengan seutas pita tipis di lantai"
      ],
      "variation": "Lebarkan jarak sungai secara bertahap setiap kali anak berhasil melompat."
  },
  {
      "id": "mengupas-kulit-telur-rebus-matang",
      "title": "Mengupas Telur Rebus Bersama Bunda",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "wadah"
      ],
      "prep": "minimal",
      "steps": [
          "Rebus telur ayam hingga matang sempurna dan rendam air dingin agar tidak panas.",
          "Ketukkan cangkang telur perlahan di meja hingga retak halus di seluruh permukaannya.",
          "Tunjukkan cara mencubit kepingan cangkang retak dan mengelupasnya perlahan dari permukaan putih telur.",
          "Biarkan anak mengupas cangkang telur dengan sabar dan meletakkannya di mangkuk sampah."
      ],
      "parentScript": [
          "\"Cubit cangkang telurnya yang retak: kelupas pelan-pelan sreeet!\"",
          "\"Lihat, putih telurnya yang mulus mulai terlihat!\"",
          "\"Kumpulkan cangkangnya di mangkuk sampah ya sayang.\"",
          "\"Alhamdulillah, telurnya bersih siap dimakan untuk lauk sehat adik!\""
      ],
      "skills": [
          "kemandirian",
          "pincer-grasp",
          "kesabaran"
      ],
      "ifNotInterested": [
          "Kupas separuh cangkangnya terlebih dahulu",
          "Ganti dengan mengupas buah pisang atau jeruk matang",
          "Beri pujian pada setiap keping cangkang yang berhasil dilepas"
      ],
      "variation": "Potong telur yang sudah dikupas menjadi dua bagian dan amati kuning telur di tengahnya."
  },
  {
      "id": "bermain-kereta-kardus-menjemput-boneka",
      "title": "Kereta Kardus Menjemput Penumpang",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 15,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "kardus",
          "boneka"
      ],
      "prep": "minimal",
      "steps": [
          "Ikat tali penarik pada kardus berukuran sedang sebagai gerbong kereta.",
          "Sebar 3 boneka di sudut-sudut ruangan yang berbeda sebagai 'penumpang di stasiun'.",
          "Ajak anak menarik gerbong kereta berjalan ke stasiun pertama, menaikkan boneka ke kardus, lalu melaju ke stasiun berikutnya.",
          "Turunkan semua boneka di stasiun akhir sofa."
      ],
      "parentScript": [
          "\"Kereta api tut tut berangkat menjemput penumpang!\"",
          "\"Stasiun pertama: halo boneka beruang, silakan naik ke kereta!\"",
          "\"Tarik keretanya maju ke stasiun berikutnya: jalan terus masinis cilik!\"",
          "\"Semua penumpang sudah sampai di tujuan dengan selamat! Hebat!\""
      ],
      "skills": [
          "motorik-kasar",
          "pretend-play",
          "spasial"
      ],
      "ifNotInterested": [
          "Dorong kardus dari belakang bersama-sama",
          "Naikkan mainan mobil-mobilan ke dalam kereta",
          "Bunyikan peluit kereta buatan dari mulut: \"Tuuut tuuut!\""
      ],
      "variation": "Tantang anak memundurkan kereta saat hendak parkir di stasiun."
  },
  {
      "id": "bermain-meniup-baling-baling-kertas",
      "title": "Tiup Kincir Angin Kertas Berputar",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "kertas"
      ],
      "prep": "minimal",
      "steps": [
          "Gunakan kincir angin kertas sederhana yang ditusukkan longgar pada gagang sedotan.",
          "Tunjukkan cara meniup salah satu bilah kincir hingga kincir berputar kencang: \"Wuuush!\".",
          "Ajak si kecil memegang tangkai kincir setinggi mulutnya dan meniupnya kuat-kuat.",
          "Ajak anak berlari ke depan agar kincir berputar tertiup angin ruangan."
      ],
      "parentScript": [
          "\"Tarik napas panjang... tiup kincirnya: fuuuh!\"",
          "\"Lihat baling-baling warnanya berputar cepat sekali!\"",
          "\"Sekarang bawa lari ke depan: wuuush makin kencang putarannya!\"",
          "\"Hebat sekali tiupan tenaga angin dari napas adik!\""
      ],
      "skills": [
          "motorik-oral",
          "sebab-akibat",
          "motorik-kasar"
      ],
      "ifNotInterested": [
          "Kipas kincir menggunakan buku tipis agar berputar di depannya",
          "Bawa kincir ke dekat kipas angin berkecepatan rendah",
          "Tiup bersama-sama ke arah kincir"
      ],
      "variation": "Bawa kincir berjalan cepat di halaman luar saat ada hembusan angin sepoi-sepoi."
  },
  {
      "id": "mencelup-dan-memeras-kain-lap-mandi",
      "title": "Peras Kain Lap Mandi Hangat",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "kain",
          "wadah"
      ],
      "prep": "minimal",
      "steps": [
          "Siapkan baskom berisi air suam kuku dan sehelai waslap atau saputangan katun.",
          "Celupkan kain ke dalam air hingga basah kuyup.",
          "Tunjukkan cara memegang kedua ujung kain dengan kedua tangan lalu memutarnya ke arah berlawanan untuk memeras air.",
          "Biarkan anak mengerahkan tenaga kedua tangannya memeras kain hingga airnya tuntas."
      ],
      "parentScript": [
          "\"Celup kainnya ke air hangat: basah kuyup!\"",
          "\"Pegang dua ujungnya: putar dan peras sekuat tenagamu!\"",
          "\"Kucur kucur, airnya menetes kembali ke baskom!\"",
          "\"Hebat sekali kekuatan otot telapak tangan dan jemari adik!\""
      ],
      "skills": [
          "kekuatan-tangan",
          "motorik-halus",
          "kemandirian"
      ],
      "ifNotInterested": [
          "Gunakan spons mandi kecil yang lebih empuk untuk diperas",
          "Gunakan kain lap basah untuk membersihkan mainan kesukaannya",
          "Rasakan sensasi kain basah sejuk di telapak tangan"
      ],
      "variation": "Gunakan kain yang sudah diperas untuk mengelap lengan boneka saat mandi pura-pura."
  },
  {
      "id": "berjalan-membawa-mangkuk-isi-air-tanpa-tumpah",
      "title": "Membawa Mangkuk Air Tanpa Tumpah",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "wadah"
      ],
      "prep": "minimal",
      "steps": [
          "Isi mangkuk plastik dengan air setinggi satu jari saja.",
          "Minta si kecil memegang kedua tepi mangkuk dengan kedua tangannya setinggi pusar.",
          "Tantang si kecil berjalan perlahan menyeberangi ruangan tanpa menumpahkan airnya.",
          "Tepuk tangan saat anak berhasil mengantarkan mangkuk air sampai ke meja dengan tenang."
      ],
      "parentScript": [
          "\"Pegang mangkuknya dengan dua tangan yang mantap.\"",
          "\"Langkahkan kakimu pelan dan tenang: jaga airnya tetap diam ya.\"",
          "\"Fokus matamu ke depan sayang, sedikit lagi sampai ke meja.\"",
          "\"Luar biasa konsentrasi dan ketenangan langkah kaki adik!\""
      ],
      "skills": [
          "konsentrasi",
          "keseimbangan",
          "kemandirian"
      ],
      "ifNotInterested": [
          "Ganti air dengan butiran beras kering di dalam mangkuk",
          "Pegang sikunya memberi dukungan keseimbangan",
          "Gunakan mangkuk yang memiliki dua gagang samping"
      ],
      "variation": "Tingkatkan tantangan dengan mengisi mangkuk dengan 2 bola pingpong yang mudah bergoyang."
  },
  {
      "id": "bermain-tebak-benda-besar-dan-kecil",
      "title": "Tebak Benda Ukuran Besar dan Kecil",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "bola",
          "wadah"
      ],
      "prep": "none",
      "steps": [
          "Sediakan satu bola besar dan satu bola kecil di atas lantai karpet.",
          "Tunjukkan: \"Ini bola besar dan ini bola kecil\".",
          "Minta si kecil: \"Tolong berikan bola yang kecil ke tangan Bunda\".",
          "Tunggu anak memilih dan menyerahkan bola yang tepat sesuai ukuran yang diminta."
      ],
      "parentScript": [
          "\"Lihat ada dua bola di lantai.\"",
          "\"Mana bola yang paling besar sayang? Angkat tinggi-tinggi!\"",
          "\"Betul sekali! Sekarang mana bola yang mungil kecil?\"",
          "\"Tepat sekali pilihan mata pintar anak Bunda!\""
      ],
      "skills": [
          "konsep-ukuran",
          "bahasa",
          "kognitif"
      ],
      "ifNotInterested": [
          "Bandingkan sendok makan besar dengan sendok teh kecil",
          "Gunakan boneka beruang besar dan boneka beruang kecil",
          "Peluk benda yang besar dengan dua tangan penuh"
      ],
      "variation": "Ajak anak mencari benda ukuran besar lainnya yang ada di dalam ruangan."
  },
  {
      "id": "menyelenggarakan-klinik-pemeriksaan-boneka",
      "title": "Merawat dan Menimbang Berat Boneka",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "boneka",
          "kardus"
      ],
      "prep": "none",
      "steps": [
          "Gunakan kardus pipih di lantai sebagai 'timbangan dokter'.",
          "Ajak si kecil mendudukkan boneka di atas timbangan kardus: \"Kita timbang dulu ya boneka manis\".",
          "Pura-pura membaca timbangan: \"Wah, beratnya pas dan sehat!\".",
          "Ajak anak memeluk boneka dan memberinya minum air suam kuku dari sendok."
      ],
      "parentScript": [
          "\"Dudukkan bonekanya di atas timbangan: satu dua tiga!\"",
          "\"Wah, berat badannya naik dan tambah sehat!\"",
          "\"Beri usapan hangat di punggungnya ya dokter kecil Bunda.\"",
          "\"Penuh kasih sayang sekali perhatian adik pada boneka!\""
      ],
      "skills": [
          "pretend-play",
          "empati",
          "bahasa"
      ],
      "ifNotInterested": [
          "Ajak anak sendiri yang berdiri di atas kardus timbangan",
          "Ukur tinggi badan boneka menggunakan pita kain",
          "Beri stiker kecil di baju boneka sebagai tanda sehat"
      ],
      "variation": "Catat 'resep sehat' boneka dengan coretan garis krayon di kertas."
  },
  {
      "id": "berjalan-zigzag-melewati-tiga-botol",
      "title": "Lari Berkelok Melewati Rintangan Botol",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 15,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "botol"
      ],
      "prep": "minimal",
      "steps": [
          "Tata 3 botol plastik berisi air berjajar lurus dengan jarak 1 meter antar botol.",
          "Tunjukkan cara berjalan atau berlari berkelok-kelok (zigzag) melewati sisi kiri dan kanan botol.",
          "Ajak si kecil berlari meliuk-liuk melewati semua botol tanpa menyenggolnya roboh.",
          "Sambut anak di garis akhir dengan tepukan tangan riang."
      ],
      "parentScript": [
          "\"Ada rintangan botol di depan, ayo lari berkelok!\"",
          "\"Belok ke kiri... sekarang belok ke kanan: ciiit meliuk!\"",
          "\"Hati-hati botolnya jangan sampai tersenggol ya sayang.\"",
          "\"Lincah sekali manuver langkah kaki adik, hebat!\""
      ],
      "skills": [
          "kelincahan",
          "motorik-kasar",
          "perencanaan-gerak"
      ],
      "ifNotInterested": [
          "Perlebar jarak antar botol menjadi 1,5 meter",
          "Gendong anak sambil berjalan meliuk-liuk terlebih dahulu",
          "Ganti botol dengan bantal empuk"
      ],
      "variation": "Bawa bola di tangan saat berlari meliuk melewati deretan botol."
  },
  {
      "id": "bermain-tebak-rasa-manis-dan-gurih",
      "title": "Mengenal Rasa Manis Buah dan Roti",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "calm",
      "location": "indoor",
      "materials": [],
      "prep": "minimal",
      "steps": [
          "Siapkan sepotong kecil buah pisang matang dan sepotong biskuit tawar bersih.",
          "Suapkan potongan pisang dan katakan dengan ekspresi riang: \"Hhhhm... manis legit rasanya!\".",
          "Suapkan potongan biskuit tawar dan perkenalkan rasa gurih lembut.",
          "Tanyakan pada si kecil: \"Mana yang rasanya manis buah segar?\".",
          "Ucapkan rasa syukur atas nikmat aneka rasa makanan yang lezat."
      ],
      "parentScript": [
          "\"Bismillah, cicipi buah pisangnya: manis dan legit sekali ya!\"",
          "\"Sekarang cicipi biskuitnya: gurih dan renyah lembut.\"",
          "\"Lidah mungil ciptaan Tuhan bisa membedakan aneka rasa lezat!\"",
          "\"Alhamdulillah, nikmat makanan bergizi untuk kesehatan tubuh adik!\""
      ],
      "skills": [
          "sensorik-pengecap",
          "bahasa",
          "rasa-syukur"
      ],
      "ifNotInterested": [
          "Gunakan potongan buah semangka dingin",
          "Biarkan anak memegang makanannya sendiri",
          "Ajak anak mencium aroma manisnya terlebih dahulu"
      ],
      "variation": "Cicipi perasan setetes air jeruk manis vs air putih tawar."
  },
  {
      "id": "merapikan-sepatu-di-rak-depan-pintu",
      "title": "Merapikan Sandal dan Sepatu Sendiri",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "chill",
      "location": "indoor",
      "materials": [],
      "prep": "none",
      "steps": [
          "Ajak si kecil ke dekat pintu masuk rumah tempat sepatu dan sandal diletakkan.",
          "Tunjukkan sepasang sandal anak yang letaknya berjauhan.",
          "Ajak si kecil mengambil kedua sandal, mendekatkan keduanya berdampingan menghadap ke depan.",
          "Letakkan sandal yang rapi di atas rak atau keset pintu."
      ],
      "parentScript": [
          "\"Sandal adik sedang mencari pasangannya!\"",
          "\"Ambil sandal kanan dan sandal kiri: satukan berdampingan, klik!\"",
          "\"Taruh rapi di rak sepatu menghadap ke depan ya sayang.\"",
          "\"Alhamdulillah, pintu rumah kita jadi rapi berkat bantuan anak pintar Bunda!\""
      ],
      "skills": [
          "kemandirian",
          "tanggung-jawab",
          "spasial"
      ],
      "ifNotInterested": [
          "Beri tanda gambar telapak kaki di keset sebagai tempat parkir sandal",
          "Rapikan bersama sandal Bunda terlebih dahulu",
          "Beri pujian ceria atas rumah yang terlihat indah dan rapi"
      ],
      "variation": "Cocokkan sandal Ayah yang besar dengan sandal anak yang kecil di rak."
  },
  {
      "id": "bermain-menangkap-ikan-tutup-botol-di-air",
      "title": "Memancing Ikan Tutup Botol di Baskom",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "botol",
          "sendok",
          "wadah"
      ],
      "prep": "minimal",
      "steps": [
          "Isi baskom plastik dengan air dan apungkan 5 tutup botol aneka warna sebagai 'ikan'.",
          "Berikan sendok sayur plastik atau centong kecil kepada anak sebagai jaring ikan.",
          "Tantang si kecil: \"Ayo tangkap ikan merah yang sedang berenang!\".",
          "Ajak anak menyendok tutup botol keluar dari air dan memindahkannya ke mangkuk kering."
      ],
      "parentScript": [
          "\"Lihat ikan tutup botolnya berenang terapung di air!\"",
          "\"Arahkan centongmu pelan-pelan: serok ikannya, hap!\"",
          "\"Angkat ke mangkuk kering: dapat satu ikan merah gemuk!\"",
          "\"Cekatan sekali tangan nelayan cilik Bunda menangkap ikan!\""
      ],
      "skills": [
          "motorik-halus",
          "koordinasi-mata-tangan",
          "kesabaran"
      ],
      "ifNotInterested": [
          "Tangkap ikan menggunakan dua tangan langsung terlebih dahulu",
          "Kecipak air pelan agar ikannya bergoyang",
          "Gunakan saringan teh kecil yang berlubang"
      ],
      "variation": "Lomba mengumpulkan ikan yang warnanya sama dalam waktu singkat."
  },
  {
      "id": "bermain-suara-bisik-dan-sorak-gembira",
      "title": "Permainan Suara Berbisik dan Bersorak",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "chill",
      "location": "indoor",
      "materials": [],
      "prep": "none",
      "steps": [
          "Duduk berhadapan di atas karpet bersama si kecil.",
          "Bicaralah dengan suara berbisik pelan: \"Ssst... adik tidur pelan-pelan...\".",
          "Lalu tiba-tiba bicaralah dengan suara lantang riang: \"Bangun pagi ceria! Hore!\".",
          "Ajak anak menirukan kontrol suara: kapan berbicara pelan berbisik dan kapan bersorak riang."
      ],
      "parentScript": [
          "\"Sekarang kita pakai suara semut kecil berbisik: ssst halo Bunda...\"",
          "\"Sekarang ganti suara singa riang gembira: HALO BUNDA! HORE!\"",
          "\"Pintar sekali adik mengatur suara pelan dan keras.\"",
          "\"Tawa anak Bunda manis dan menyejukkan hati sekali!\""
      ],
      "skills": [
          "regulasi-emosi",
          "kontrol-suara",
          "bahasa"
      ],
      "ifNotInterested": [
          "Kombinasikan dengan berjalan pelan berjingkat lalu melompat gembira",
          "Gunakan boneka yang sedang tidur sebagai alasan berbisik",
          "Gunakan corong kardus untuk membesarkan suara bisikan"
      ],
      "variation": "Gunakan untuk mengajarkan etika: berbicara lembut saat ada orang sedang beristirahat."
  },
  {
      "id": "menyelenggarakan-kemah-tenda-selimut-keluarga",
      "title": "Kemah Tenda Selimut di Ruang Tamu",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "kain",
          "bantal",
          "buku"
      ],
      "prep": "minimal",
      "steps": [
          "Bentangkan seprai atau selimut besar di antara dua sofa membentuk tenda kemah.",
          "Letakkan bantal empuk dan buku cerita favorit di dalam tenda.",
          "Ajak si kecil merangkak masuk ke dalam tenda yang hangat dan nyaman.",
          "Nyalakan lampu redup atau senter kecil, bacakan cerita bersama di dalam tenda."
      ],
      "parentScript": [
          "\"Tenda kemah petualang cilik sudah siap!\"",
          "\"Merangkak masuk ke dalam tenda yang hangat sayang.\"",
          "\"Duduk bersandar di bantal empuk, kita baca buku bersama.\"",
          "\"Nyaman dan damai sekali waktu kebersamaan kita di dalam tenda!\""
      ],
      "skills": [
          "bonding-keluarga",
          "minat-baca",
          "imajinasi"
      ],
      "ifNotInterested": [
          "Bawa mainan mobil dan boneka favorit ke dalam tenda",
          "Buka sisi depan tenda lebih lebar",
          "Nikmati camilan biskuit sehat bersama di dalam tenda"
      ],
      "variation": "Ajak anak mengintip dari jendela tenda dan menyapa ayah di luar tenda."
  },
  {
      "id": "bermain-meniup-perahu-kertas-di-baskom",
      "title": "Tiup Perahu Kertas Berlayar",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "kertas",
          "wadah"
      ],
      "prep": "minimal",
      "steps": [
          "Lipat selembar kertas tebal atau kertas minyak menjadi perahu sederhana.",
          "Apungkan perahu di atas baskom yang telah diisi air separuh penuh.",
          "Contohkan meniup bagian belakang perahu: \"Fuuuh, perahunya berlayar!\".",
          "Ajak anak meniup perahu kertas melintasi baskom hingga mencapai tepian seberang."
      ],
      "parentScript": [
          "\"Kapal laut siap berlayar di samudra baskom!\"",
          "\"Tarik napas dan tiup layarnya: fuuuh!\"",
          "\"Lihat kapalnya melaju kencang membelah ombak air!\"",
          "\"Hebat sekali tiupan angin kapten cilik Bunda!\""
      ],
      "skills": [
          "motorik-oral",
          "sebab-akibat",
          "koordinasi-napas"
      ],
      "ifNotInterested": [
          "Dorong perahu perlahan menggunakan jari tangan",
          "Kecipak air di belakang perahu menciptakan gelombang pendorong",
          "Ganti perahu kertas dengan spons cuci piring yang terapung"
      ],
      "variation": "Letakkan boneka miniatur plastik kecil di atas perahu sebagai penumpangnya."
  },
  {
      "id": "mengelompokkan-bola-sesuai-warna-mangkuk",
      "title": "Sortir Tiga Warna Bola ke Mangkuk",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 10,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "bola",
          "wadah"
      ],
      "prep": "minimal",
      "steps": [
          "Sediakan 6 bola plastik: 2 merah, 2 kuning, dan 2 hijau bercampur di lantai.",
          "Siapkan tiga mangkuk yang telah diberi tanda warna senada.",
          "Ajak si kecil mengambil bola merah dan meletakkannya di mangkuk merah.",
          "Beri kesempatan anak menyortir sisa bola secara mandiri ke mangkuk yang sesuai."
      ],
      "parentScript": [
          "\"Bola merah masuk ke mangkuk merah: cemplung!\"",
          "\"Sekarang mana bola yang warnanya kuning cerah?\"",
          "\"Tepat sekali! Dan yang terakhir bola hijau segar masuk mangkuk hijau.\"",
          "\"Pintar sekali mata anak Bunda membedakan aneka warna pelangi!\""
      ],
      "skills": [
          "klasifikasi-warna",
          "kognitif",
          "motorik-halus"
      ],
      "ifNotInterested": [
          "Gulingkan bola ke arah mangkuk seperti bermain bowling",
          "Mulai dengan 2 warna terlebih dahulu",
          "Gunakan kaus kaki gulung warna-warni"
      ],
      "variation": "Sebutkan nama warna dalam bahasa Inggris sederhana sebagai pengenalan bilingual."
  },
  {
      "id": "bermain-melompati-rintangan-tali-rendah",
      "title": "Lompati Rintangan Tali Rendah",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 15,
      "energy": "active",
      "location": "indoor",
      "materials": [],
      "prep": "minimal",
      "steps": [
          "Rentangkan seutas tali atau guling rendah setinggi 10 cm dari lantai.",
          "Pegang kedua tangan si kecil untuk menopang keseimbangannya.",
          "Ajak anak mengangkat lutut tinggi-tinggi dan melangkah melompati rintangan: \"Hooop!\".",
          "Beri apresiasi ceria saat anak mendarat dengan mantap di seberang rintangan."
      ],
      "parentScript": [
          "\"Ada rintangan di depan, ayo kita lompati bersama!\"",
          "\"Angkat lututmu tinggi ke atas: satu, dua, tiga... hop!\"",
          "\"Mendarat dengan dua kaki seimbang: berhasil!\"",
          "\"Kaki adik kuat dan tangkas sekali melompati rintangan!\""
      ],
      "skills": [
          "motorik-kasar",
          "keseimbangan",
          "kekuatan-kaki"
      ],
      "ifNotInterested": [
          "Mulai dengan melangkahi tali yang menempel di lantai dulu",
          "Gendong anak sambil melompat bersama",
          "Gunakan bantal tipis mendatar"
      ],
      "variation": "Tantang anak melompati rintangan secara mandiri tanpa berpegangan tangan."
  },
  {
      "id": "bermain-mengecap-tangan-di-kertas-lebar",
      "title": "Cap Telapak Tangan di Kertas Gambar",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "kertas"
      ],
      "prep": "minimal",
      "steps": [
          "Bentangkan selembar kertas putih besar di lantai.",
          "Tempelkan telapak tangan si kecil mendatar di atas kertas.",
          "Bimbing anak memegang krayon dan membuat garis mengikuti bentuk kelima jarinya.",
          "Angkat tangan dan amati gambar cetakan telapak tangan yang terbentuk di kertas."
      ],
      "parentScript": [
          "\"Tempelkan kelima jarimu terbuka lebar di atas kertas!\"",
          "\"Kita jiplak bentuk tangan mungil adik dengan krayon: sreeet!\"",
          "\"Angkat tanganmu: wah, ada gambar cetakan tangan adik!\"",
          "\"Masya Allah, bentuk tangan ciptaan Tuhan yang sempurna!\""
      ],
      "skills": [
          "kesadaran-tubuh",
          "motorik-halus",
          "kreativitas"
      ],
      "ifNotInterested": [
          "Bunda jiplak tangan Bunda terlebih dahulu di sampingnya",
          "Beri warna pada kuku-kuku gambar tangan",
          "Gunakan cat air alami yang ramah anak jika tersedia"
      ],
      "variation": "Jiplak telapak kaki anak di kertas untuk membandingkan ukurannya."
  },
  {
      "id": "bermain-mengumpulkan-benda-sesuai-instruksi",
      "title": "Misi Rahasia Mencari Tiga Benda Rumah",
      "ageBuckets": [
          "24-36"
      ],
      "durationMin": 15,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "wadah"
      ],
      "prep": "none",
      "steps": [
          "Berikan keranjang kecil kepada si kecil.",
          "Beri misi pencarian: \"Tolong carikan satu bantal kecil dan satu buku cerita ya, sayang\".",
          "Biarkan anak menjelajahi ruangan mencari dan mengambil kedua benda yang diminta.",
          "Terima benda tersebut ke dalam keranjang dengan ucapan terima kasih penuh apresiasi."
      ],
      "parentScript": [
          "\"Detektif cilik Bunda punya misi rahasia penting!\"",
          "\"Tolong carikan satu buah bantal empuk dan bawa ke sini ya.\"",
          "\"Wah, cepat sekali adik menemukan bantalnya!\"",
          "\"Terima kasih banyak detektif pintar, misi terselesaikan dengan hebat!\""
      ],
      "skills": [
          "pemahaman-bahasa",
          "daya-ingat",
          "motorik-kasar"
      ],
      "ifNotInterested": [
          "Temani anak berjalan mencari benda bersama-sama",
          "Cari benda yang letaknya terlihat jelas di depan mata",
          "Gunakan boneka kesayangannya sebagai benda pencarian"
      ],
      "variation": "Tingkatkan instruksi menjadi 3 benda sekaligus dengan warna tertentu."
  },
  {
      "id": "jejak-selotip-keseimbangan",
      "title": "Jejak Selotip Keseimbangan",
      "ageBuckets": [
          "36-48"
      ],
      "durationMin": 15,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "selotip kertas"
      ],
      "prep": "minimal",
      "steps": [
          "Tempelkan selotip kertas di lantai membentuk garis lurus sepanjang 2 meter.",
          "Tunjukkan cara berjalan di atas garis dengan merentangkan kedua tangan ke samping.",
          "Ajak si kecil berjalan jinjit perlahan mengikuti garis tanpa keluar jalur.",
          "Beri tepuk tangan saat si kecil berhasil mencapai ujung garis."
      ],
      "parentScript": [
          "\"Ayo kita rentangkan tangan seperti burung terbang!\"",
          "\"Jalan pelan-pelan di atas garis ya, satu dua satu dua.\"",
          "\"Hebat sekali langkah kakimu begitu mantap!\"",
          "\"Alhamdulillah, sampai ke garis akhir!\""
      ],
      "skills": [
          "motorik-kasar",
          "keseimbangan",
          "daya-fokus"
      ],
      "ifNotInterested": [
          "Biarkan anak menempelkan stiker di sepanjang garis terlebih dahulu.",
          "Coba dengan berjalan biasa tanpa harus jinjit.",
          "Ganti menjadi jalur melingkar yang lebih santai."
      ],
      "variation": "Tambahkan tantangan membawa sendok berisi spons basah di tangan."
  },
  {
      "id": "jepit-jemuran-pelangi",
      "title": "Jepit Jemuran Pelangi Kardus",
      "ageBuckets": [
          "36-48"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "kardus",
          "jepitan jemuran"
      ],
      "prep": "minimal",
      "steps": [
          "Potong karton kardus bekas menjadi lingkaran atau persegi.",
          "Buat coretan warna berbeda di tiap tepi kardus dengan krayon.",
          "Minta si kecil menjepitkan jepitan jemuran sesuai warna yang cocok.",
          "Dampingi saat anak menekan ujung jepitan dengan ibu jari dan telunjuk."
      ],
      "parentScript": [
          "\"Tekan ujungnya kuat-kuat dengan jempol dan telunjuk ya.\"",
          "\"Jepit warna merah ke tanda merah, klik!\"",
          "\"Wah, jari-jarimu semakin kuat dan lincah.\"",
          "\"Lihat kardusnya sekarang punya hiasan warna-warni!\""
      ],
      "skills": [
          "motorik-halus",
          "klasifikasi",
          "kekuatan-jari"
      ],
      "ifNotInterested": [
          "Bantu anak membuka jepitan bersama-sama terlebih dahulu.",
          "Biarkan anak menjepit bebas di bagian mana saja tanpa aturan warna.",
          "Gunakan jepitan pakaian yang lebih lembut atau berukuran besar."
      ],
      "variation": "Ajak anak menghitung berapa jumlah jepitan yang sudah menempel."
  },
  {
      "id": "melukis-jari-tepung",
      "title": "Melukis Jari di Atas Tepung",
      "ageBuckets": [
          "36-48"
      ],
      "durationMin": 15,
      "energy": "calm",
      "location": "indoor",
      "materials": [
          "tepung",
          "nampan"
      ],
      "prep": "minimal",
      "steps": [
          "Taburkan sedikit tepung terigu bersih di atas nampan datar secara merata.",
          "Gunakan jari telunjuk untuk membuat pola garis bergelombang atau lingkaran.",
          "Goyangkan nampan secara lembut untuk menghapus lukisan seperti papan tulis ajaib.",
          "Ajak si kecil mencoba menggambar pola wajah tersenyum atau bentuk kesukaannya."
      ],
      "parentScript": [
          "\"Rasakan tepungnya lembut sekali ya di jari tanganmu.\"",
          "\"Yuk kita buat garis lengkung seperti senyuman manis.\"",
          "\"Goyang nampannya sedikit, wah gambarnya hilang lagi!\"",
          "\"Sekarang giliranmu menggambar apa saja yang kamu suka.\""
      ],
      "skills": [
          "sensorik",
          "motorik-halus",
          "kreativitas"
      ],
      "ifNotInterested": [
          "Gunakan garpu plastik atau kuas kecil untuk menggantikan jari.",
          "Sembunyikan kancing besar di bawah tepung untuk dicari bersama.",
          "Tepuk-tepuk nampan dengan ritme lembut agar anak tertarik mendekat."
      ],
      "variation": "Ganti tepung dengan bubuk cokelat atau beras bersih untuk variasi tekstur rabaan."
  },
  {
      "id": "lempar-kaos-kaki-keranjang",
      "title": "Lempar Bola Kaus Kaki ke Keranjang",
      "ageBuckets": [
          "36-48"
      ],
      "durationMin": 15,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "kaus kaki",
          "keranjang"
      ],
      "prep": "minimal",
      "steps": [
          "Gulung beberapa pasang kaus kaki bersih menjadi bentuk bola bulat yang empuk.",
          "Letakkan sebuah keranjang cucian kosong di lantai berjarak satu langkah.",
          "Berikan bola kaus kaki kepada si kecil dan contohkan melempar dengan ayunan tangan ke depan.",
          "Mundurkan posisi lempar satu langkah bila si kecil sudah berhasil memasukkannya."
      ],
      "parentScript": [
          "\"Pegang bola kaus kaki yang empuk ini dengan mantap.\"",
          "\"Ayunkan tangan ke depan, lempar!\"",
          "\"Masuk ke dalam keranjang, tepat sasaran!\"",
          "\"Ayo ambil bolanya lagi dan kita coba dari jarak yang lebih jauh.\""
      ],
      "skills": [
          "motorik-kasar",
          "koordinasi-mata-tangan",
          "spasial"
      ],
      "ifNotInterested": [
          "Dekatkan keranjang tepat di depan kaki anak.",
          "Jadikan anak penjaga keranjang yang menangkap bola lemparan lembut Bunda.",
          "Masukkan mainan kecil favorit ke dalam keranjang sebagai penyemangat."
      ],
      "variation": "Sediakan dua keranjang dengan ukuran berbeda untuk latihan membedakan target."
  },
  {
      "id": "tebak-benda-dalam-kaus-kaki",
      "title": "Kantong Rahasia Rabaan Kaus Kaki",
      "ageBuckets": [
          "36-48"
      ],
      "durationMin": 15,
      "energy": "calm",
      "location": "indoor",
      "materials": [
          "kaus kaki",
          "sendok",
          "balok",
          "bola"
      ],
      "prep": "minimal",
      "steps": [
          "Masukkan sebuah sendok ke dalam satu kaus kaki bersih tanpa diperlihatkan.",
          "Minta si kecil meraba bentuk benda dari luar kain kaus kaki.",
          "Ajak anak menebak apa benda yang ada di dalamnya berdasarkan rabaannya.",
          "Keluarkan benda bersama-sama untuk membuktikan tebakannya dengan gembira."
      ],
      "parentScript": [
          "\"Coba raba dengan kedua tanganmu, bentuknya panjang atau bulat?\"",
          "\"Rasanya keras atau empuk ya di dalam sini?\"",
          "\"Apakah ini sendok makan? Ayo kita buka bersama!\"",
          "\"Hore, tebakanmu tepat sekali!\""
      ],
      "skills": [
          "sensorik-taktil",
          "kognitif",
          "bahasa"
      ],
      "ifNotInterested": [
          "Biarkan anak melihat benda dimasukkan terlebih dahulu sebelum ditebak.",
          "Gunakan benda yang bunyinya gemerincing saat digoyang.",
          "Ajak boneka kesayangan ikut meraba kaus kaki bersama si kecil."
      ],
      "variation": "Ganti benda di dalam kaus kaki dengan balok kayu kecil atau bola spons."
  },
  {
      "id": "lompat-katak-ke-daun-teratai",
      "title": "Lompat Katak ke Kolam Kertas",
      "ageBuckets": [
          "36-48"
      ],
      "durationMin": 15,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "kertas"
      ],
      "prep": "minimal",
      "steps": [
          "Letakkan 4 lembar kertas bekas di lantai dengan jarak aman satu langkah kecil.",
          "Jelaskan bahwa kertas tersebut adalah batu pijakan di sungai yang sejuk.",
          "Tunjukkan gaya melompat dengan dua kaki mendarat bersama di atas kertas.",
          "Dampingi si kecil melompat dari satu kertas ke kertas berikutnya secara perlahan."
      ],
      "parentScript": [
          "\"Lihat ada batu pijakan di seberang sungai!\"",
          "\"Tekuk lututmu sedikit, lalu lompat hap!\"",
          "\"Mendarat dengan dua kaki ya, seperti katak kecil yang lincah.\"",
          "\"Alhamdulillah, berhasil menyeberangi sungai dengan selamat!\""
      ],
      "skills": [
          "motorik-kasar",
          "keseimbangan",
          "kelincahan"
      ],
      "ifNotInterested": [
          "Dekatkan jarak kertas agar anak cukup melangkah besar tanpa melompat.",
          "Pegang kedua tangan anak saat melompat untuk rasa aman.",
          "Gambarkan gambar bintang tersenyum di atas kertas pijakan."
      ],
      "variation": "Hitung bersama setiap kali mendarat di atas batu kertas: satu, dua, tiga, empat."
  },
  {
      "id": "menara-enam-cangkir",
      "title": "Menara Piramida Enam Cangkir",
      "ageBuckets": [
          "36-48"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "gelas plastik"
      ],
      "prep": "minimal",
      "steps": [
          "Siapkan 6 gelas plastik bersih yang ringan dan tidak mudah pecah.",
          "Tata 3 gelas terbalik di bagian bawah sebagai fondasi dasar menara.",
          "Susun 2 gelas di tingkat kedua, dan letakkan 1 gelas terakhir di bagian puncak.",
          "Biarkan si kecil mencoba menyusun sendiri dengan tenang dan penuh konsentrasi."
      ],
      "parentScript": [
          "\"Kita buat fondasi yang kuat di bawah ya, satu, dua, tiga.\"",
          "\"Letakkan gelas di atasnya dengan hati-hati dan perlahan.\"",
          "\"Tahan napas sejenak, simpan gelas terakhir di pucuk menara.\"",
          "\"Wah, menara tinggimu berdiri tegak dan kokoh!\""
      ],
      "skills": [
          "motorik-halus",
          "konsentrasi",
          "spasial"
      ],
      "ifNotInterested": [
          "Cukup mulai dengan menara 3 gelas (2 di bawah, 1 di atas).",
          "Biarkan anak menikmati meruntuhkan menara yang sudah Bunda susun.",
          "Susun gelas secara berjajar mendatar terlebih dahulu."
      ],
      "variation": "Tepuk-tepuk meja secara perlahan untuk melihat apakah menara tetap seimbang."
  },
  {
      "id": "mengelompokkan-tutup-botol-ukuran",
      "title": "Sortir Tutup Botol Besar dan Kecil",
      "ageBuckets": [
          "36-48"
      ],
      "durationMin": 10,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "tutup botol",
          "wadah"
      ],
      "prep": "minimal",
      "steps": [
          "Kumpulkan berbagai tutup botol plastik bersih dengan dua ukuran berbeda.",
          "Sediakan dua buah wadah atau mangkuk kecil di atas meja.",
          "Tunjukkan satu tutup botol besar ke wadah pertama dan yang kecil ke wadah kedua.",
          "Ajak anak memilah sisa tutup botol sesuai ukurannya masing-masing."
      ],
      "parentScript": [
          "\"Lihat, yang ini tutup botol besar, dan yang ini tutup botol kecil.\"",
          "\"Bandingkan dengan kedua tanganmu, mana yang lebih lebar?\"",
          "\"Masukkan yang besar ke mangkuk biru, yang kecil ke mangkuk hijau.\"",
          "\"Pintar sekali, semua tutup botol sudah menemukan rumahnya!\""
      ],
      "skills": [
          "kognitif",
          "klasifikasi",
          "perbandingan"
      ],
      "ifNotInterested": [
          "Jadikan tutup botol seperti mobil-mobilan yang berjalan masuk garasi wadah.",
          "Mulai dengan 3 tutup botol saja agar tidak membingungkan anak.",
          "Biarkan anak menumpuk tutup botol alih-alih memilahnya."
      ],
      "variation": "Tambahkan tantangan menghitung berapa jumlah tutup botol di masing-masing wadah."
  },
  {
      "id": "labirin-kelereng-kardus",
      "title": "Labirin Bola di Tutup Kardus",
      "ageBuckets": [
          "36-48"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "kardus",
          "bola"
      ],
      "prep": "minimal",
      "steps": [
          "Gunakan tutup kotak kardus sepatu yang memiliki pinggiran sebagai arena.",
          "Letakkan satu bola kecil atau gulungan kertas bulat di dalamnya.",
          "Minta si kecil memegang sisi kiri dan kanan kardus dengan kedua tangannya.",
          "Ajak memiringkan kardus perlahan agar bola menggelinding tanpa jatuh keluar."
      ],
      "parentScript": [
          "\"Pegang tepian kardus dengan kedua tanganmu secara mantap.\"",
          "\"Miringkan ke kanan sedikit, lihat bolanya menggelinding!\"",
          "\"Sekarang miringkan ke kiri, jaga jangan sampai bolanya terlempar ya.\"",
          "\"Gerakan tanganmu sangat halus dan seimbang!\""
      ],
      "skills": [
          "motorik-halus",
          "koordinasi-bilateral",
          "daya-fokus"
      ],
      "ifNotInterested": [
          "Bunda memegang satu sisi kardus dan anak memegang sisi lainnya untuk bekerja sama.",
          "Gunakan bola berbunyi atau bertekstur agar menggelinding lebih lambat.",
          "Letakkan kardus di lantai dan dorong bola menggunakan jari terlebih dahulu."
      ],
      "variation": "Tempelkan potongan sedotan di dasar kardus sebagai rintangan berbelok."
  },
  {
      "id": "perahu-kertas-tiup-air",
      "title": "Balapan Perahu Kertas Tiup",
      "ageBuckets": [
          "36-48"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "kertas",
          "baskom",
          "air"
      ],
      "prep": "minimal",
      "steps": [
          "Lipat kertas bekas menjadi bentuk perahu sederhana.",
          "Isi baskom datar dengan air bersih setinggi dua ruas jari.",
          "Letakkan perahu kertas di atas permukaan air dan perhatikan perahu terapung.",
          "Ajak si kecil meniup bagian belakang perahu dengan mulut agar berlayar maju."
      ],
      "parentScript": [
          "\"Tarik napas panjang lewat hidung, lalu tiup perlahan: wuuush!\"",
          "\"Lihat perahunya meluncur di atas air yang tenang!\"",
          "\"Alhamdulillah, ciptaan Tuhan sungguh menakjubkan, perahunya bisa terapung.\"",
          "\"Ayo tiup sekali lagi agar perahunya sampai ke dermaga seberang!\""
      ],
      "skills": [
          "motorik-oral",
          "koordinasi-napas",
          "sebab-akibat"
      ],
      "ifNotInterested": [
          "Gunakan sedotan untuk mengarahkan tiupan angin ke perahu.",
          "Ajak membuat ombak kecil dengan mengetuk dinding baskom secara lembut.",
          "Ganti perahu kertas dengan tutup botol plastik yang mudah meluncur."
      ],
      "variation": "Buat dua perahu dan ajak berlomba perahu mana yang lebih cepat sampai ujung."
  },
  {
      "id": "suara-ketukan-sendok-irama",
      "title": "Orkestra Ketuk Sendok dan Panci",
      "ageBuckets": [
          "36-48"
      ],
      "durationMin": 15,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "sendok",
          "panci"
      ],
      "prep": "minimal",
      "steps": [
          "Siapkan sebuah panci kecil terbalik di atas lantai beralas kain.",
          "Berikan sendok makan plastik atau kayu kepada si kecil.",
          "Contohkan mengetuk dasar panci dengan pola ritme sederhana: tik-tik-bum.",
          "Ajak si kecil menirukan pola ketukan suara secara bergiliran."
      ],
      "parentScript": [
          "\"Dengarkan ketukan Bunda ya: tuk... tuk... tuk!\"",
          "\"Sekarang giliranmu, ketuk lembut sekali.\"",
          "\"Bagus, ketukanmu berirama riang seperti musik!\"",
          "\"Yuk kita bernyanyi bersama sambil mengetuk pelan-pelan.\""
      ],
      "skills": [
          "auditori",
          "ritme",
          "peniruan"
      ],
      "ifNotInterested": [
          "Ketukkan sendok ke bantal untuk suara yang lebih lembut dan tenang.",
          "Bernyanyilah lagu anak kesukaannya sambil mengetuk irama dasar.",
          "Ganti sendok dengan mengetuk kedua telapak tangan bersama-sama."
      ],
      "variation": "Coba bandingkan bunyi ketukan di bagian atas panci dengan bagian tepi sampingnya."
  },
  {
      "id": "tebak-bayangan-hewan-tangan",
      "title": "Siluet Bayangan Hewan di Dinding",
      "ageBuckets": [
          "36-48"
      ],
      "durationMin": 15,
      "energy": "calm",
      "location": "indoor",
      "materials": [
          "kain"
      ],
      "prep": "minimal",
      "steps": [
          "Redupkan sedikit lampu kamar dan nyalakan senter ke dinding polos.",
          "Gunakan kedua tangan di depan cahaya untuk membentuk bayangan burung atau kelinci.",
          "Gerakkan jari tangan agar sayap burung di dinding tampak mengepak.",
          "Ajak si kecil mencoba membuat bentuk bayangan tangan ciptaannya sendiri."
      ],
      "parentScript": [
          "\"Lihat di dinding, ada bayangan burung terbang tinggi!\"",
          "\"Kaitkan kedua jempol tanganmu seperti ini, lalu goyangkan jari-jarimu.\"",
          "\"Wah indahnya bayangan buatanmu, seperti kupu-kupu yang menari!\"",
          "\"Tuhan menciptakan cahaya sehingga kita bisa melihat bayangan unik ini.\""
      ],
      "skills": [
          "visual",
          "imajinasi",
          "motorik-halus"
      ],
      "ifNotInterested": [
          "Gunakan boneka kesayangan untuk disinari di depan senter.",
          "Cukup ajak anak mengejar bayangan tangan Bunda di dinding.",
          "Biarkan anak memegang senter dan mengarahkan cahayanya sendiri."
      ],
      "variation": "Minta anak menebak apakah bayangan di dinding membesar saat tangan didekatkan ke lampu."
  },
  {
      "id": "mencuci-mainan-mobil-busa",
      "title": "Mencuci Mainan Mobil Berbusa",
      "ageBuckets": [
          "36-48"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "baskom",
          "air",
          "spons",
          "mainan"
      ],
      "prep": "minimal",
      "steps": [
          "Siapkan baskom berisi sedikit air bersih dan busa sabun mandi anak.",
          "Beri si kecil spons bersih berukuran pas di tangannya.",
          "Ajak mengusap dan membersihkan mainan plastik kesukaannya hingga berbusa.",
          "Bilas mainan di mangkuk air bersih lalu lap menggunakan kain kering."
      ],
      "parentScript": [
          "\"Remas sponsnya sampai keluar busa putih yang lembut.\"",
          "\"Usap rodanya yang berputar, gosok bagian atasnya pelan-pelan.\"",
          "\"Celupkan ke air bilasan, lihat mobilnya kembali berkilau bersih!\"",
          "\"Terima kasih sudah merawat mainanmu dengan penuh kasih sayang.\""
      ],
      "skills": [
          "sosial-emosional",
          "tanggung-jawab",
          "sensorik"
      ],
      "ifNotInterested": [
          "Biarkan anak hanya meremas spons basah tanpa harus mencuci mainan.",
          "Gunakan cangkir plastik untuk sekadar menuang air dari baskom.",
          "Pindahkan aktivitas ke area kamar mandi saat waktu mandi sore."
      ],
      "variation": "Sediakan handuk kecil dan ajak anak menata mainan yang sudah bersih di atasnya sampai kering."
  },
  {
      "id": "dokter-boneka-perban-tisu",
      "title": "Klinik Dokter Boneka Perban Tisu",
      "ageBuckets": [
          "36-48"
      ],
      "durationMin": 15,
      "energy": "calm",
      "location": "indoor",
      "materials": [
          "boneka",
          "kain"
      ],
      "prep": "none",
      "steps": [
          "Baringkan boneka beruang di atas bantal lembut sebagai ranjang periksa.",
          "Katakan bahwa boneka butuh disayangi dan dibalut tangannya dengan kain lembut.",
          "Dampingi anak melilitkan kain saputangan kecil di lengan boneka.",
          "Ajak anak mengelus kepala boneka sambil berbicara dengan nada menenangkan."
      ],
      "parentScript": [
          "\"Dokter cilik, tolong periksa lengan boneka beruang yang sedang istirahat ya.\"",
          "\"Lilitkan kain lembut ini pelan-pelan agar terasa hangat dan nyaman.\"",
          "\"Elus kepalanya dengan penuh sayang sambil bilang: lekas ceria ya beruang!\"",
          "\"Wah, kamu dokter yang sangat lembut dan berhati penyayang.\""
      ],
      "skills": [
          "sosial-emosional",
          "empati",
          "pretend-play"
      ],
      "ifNotInterested": [
          "Biarkan anak hanya menyelimuti boneka dengan kain kecil.",
          "Jadikan Bunda sebagai pasien yang diperiksa tangannya oleh anak.",
          "Gunakan sendok plastik sebagai alat pemeriksa suhu badan boneka."
      ],
      "variation": "Ajak anak memberikan segelas air pura-pura kepada boneka agar cepat sehat."
  },
  {
      "id": "berjalan-membawa-sendok-bola",
      "title": "Berjalan Seimbang Sendok dan Bola",
      "ageBuckets": [
          "36-48"
      ],
      "durationMin": 15,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "sendok",
          "bola"
      ],
      "prep": "minimal",
      "steps": [
          "Berikan sebuah sendok sup plastik besar pada si kecil.",
          "Letakkan bola pingpong atau gulungan kaus kaki kecil di atas sendok.",
          "Ajak si kecil berjalan dari sofa menuju meja tanpa menjatuhkan bola.",
          "Beri semangat jika bola terjatuh untuk mengambilnya kembali dan mencoba lagi."
      ],
      "parentScript": [
          "\"Pegang gagang sendok dengan tenang, fokuskan pandangan ke depan.\"",
          "\"Langkahkan kakimu perlahan, jaga bolanya tetap diam di atas sendok.\"",
          "\"Bila goyang sedikit tidak apa-apa, kamu pasti bisa menyeimbangkannya.\"",
          "\"Hebat sekali, bolanya sampai ke meja dengan aman!\""
      ],
      "skills": [
          "keseimbangan",
          "daya-fokus",
          "motorik-kasar"
      ],
      "ifNotInterested": [
          "Ganti bola dengan benda datar seperti biskuit atau spons kecil yang tidak mudah menggelinding.",
          "Pegang ujung sendok bersama-sama saat melangkah.",
          "Pendekkan jarak tempuh cukup dua langkah saja."
      ],
      "variation": "Ajak anak berjalan melangkahi bantal kecil di lantai sambil menjaga sendok tetap stabil."
  },
  {
      "id": "bermain-koki-adonan-tepung",
      "title": "Koki Cilik Mengaduk Adonan Tepung",
      "ageBuckets": [
          "36-48"
      ],
      "durationMin": 20,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "tepung",
          "air",
          "mangkuk",
          "sendok"
      ],
      "prep": "minimal",
      "steps": [
          "Tuangkan setengah gelas tepung dan sedikit air hangat ke mangkuk plastik.",
          "Minta si kecil memegang sendok dan memutar adonan hingga menggumpal.",
          "Biarkan tangan anak meraba dan meremas adonan kenyal buatan rumah.",
          "Bentuk adonan menjadi bulatan-bulatan kecil seperti bakso atau donat mainan."
      ],
      "parentScript": [
          "\"Aduk adonannya berputar-putar, rasakan semakin lama semakin berat.\"",
          "\"Sekarang gunakan kedua tanganmu untuk meremasnya: remas... remas!\"",
          "\"Teksturnya kenyal dan hangat sekali ya.\"",
          "\"Bunda pesan satu donat buatanmu yang paling bulat ya!\""
      ],
      "skills": [
          "motorik-halus",
          "sensorik",
          "pretend-play"
      ],
      "ifNotInterested": [
          "Berikan adonan yang sudah jadi dan biarkan anak mencolokkan stik es krim ke dalamnya.",
          "Taburkan sedikit tepung kering di atas adonan untuk sensasi yang berbeda.",
          "Gunakan cetakan kue kering untuk mencetak bentuk sederhana."
      ],
      "variation": "Teteskan satu tetes pewarna makanan alami agar adonan berubah warna saat diaduk."
  },
  {
      "id": "jemur-pakaian-boneka-tali",
      "title": "Menjemur Baju Boneka di Tali",
      "ageBuckets": [
          "36-48"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "tali",
          "jepitan jemuran",
          "kain"
      ],
      "prep": "minimal",
      "steps": [
          "Rentangkan seutas tali rendah di antara dua kaki kursi yang kokoh.",
          "Siapkan beberapa kain saputangan atau pakaian kecil boneka di dalam wadah.",
          "Ajak anak mengambil kain, menaruhnya di atas tali, dan memasang jepitan jemuran.",
          "Puji ketelitian si kecil saat berhasil meratakan kain di jemuran."
      ],
      "parentScript": [
          "\"Gantung kainnya di atas tali seperti Bunda menjemur baju di pagi hari.\"",
          "\"Buka jepitannya, pasang di tepi kain agar tidak terbang ditiup angin.\"",
          "\"Wah, rapi sekali jejeran kain di jemuranmu!\"",
          "\"Matahari dan angin sejuk adalah rezeki Tuhan yang mengeringkan pakaian.\""
      ],
      "skills": [
          "kemandirian",
          "motorik-halus",
          "tanggung-jawab"
      ],
      "ifNotInterested": [
          "Biarkan anak melepas jepitan jemuran yang sudah dipasang Bunda.",
          "Cukup sampirkan kain di atas tali tanpa menggunakan jepitan.",
          "Jadikan tali sebagai jembatan untuk digantungi mainan berklip."
      ],
      "variation": "Ajak anak mengelompokkan kain jemuran berdasarkan warna atau motifnya."
  },
  {
      "id": "jalan-jinjit-garis-ubin",
      "title": "Langkah Jinjit Jerapah di Garis Ubin",
      "ageBuckets": [
          "36-48"
      ],
      "durationMin": 10,
      "energy": "active",
      "location": "indoor",
      "materials": [],
      "prep": "none",
      "steps": [
          "Pilih garis nat ubin lantai yang lurus di ruang keluarga.",
          "Ajak anak mengangkat tumitnya ke atas dan menjadi jerapah leher tinggi.",
          "Berjalan perlahan tanpa alas kaki tepat di atas pertemuan garis ubin.",
          "Beri hitungan riang 1 sampai 10 selama anak melangkah jinjit."
      ],
      "parentScript": [
          "\"Angkat tumitmu tinggi-tinggi, regangkan tubuhmu ke langit!\"",
          "\"Kita berjalan jinjit tanpa alas kaki, rasakan ubin lantai yang sejuk.\"",
          "\"Satu, dua, tiga, langkah kakimu ringan sekali seperti melayang.\"",
          "\"Hebat, tubuhmu seimbang dan otot kakimu makin kuat!\""
      ],
      "skills": [
          "motorik-kasar",
          "keseimbangan",
          "kesadaran-tubuh"
      ],
      "ifNotInterested": [
          "Gandeng satu tangan anak untuk membantunya menjaga keseimbangan awal.",
          "Ubah peran menjadi semut kecil yang berjalan mengendap-endap.",
          "Kombinasikan dengan melompat dari satu ubin ke ubin berikutnya."
      ],
      "variation": "Coba tantang anak berjalan jinjit mundur dua langkah dengan sangat hati-hati."
  },
  {
      "id": "menyuwir-kapas-awan-putih",
      "title": "Menyuwir Awan Kapas Putih Indah",
      "ageBuckets": [
          "36-48"
      ],
      "durationMin": 15,
      "energy": "calm",
      "location": "indoor",
      "materials": [
          "kapas",
          "kertas"
      ],
      "prep": "minimal",
      "steps": [
          "Berikan beberapa bola kapas bersih kepada si kecil.",
          "Tunjukkan cara menarik dan menyuwir kapas perlahan hingga merekah lebar.",
          "Ajak anak menempelkan serpihan kapas lembut di atas kertas bergaris lengkung.",
          "Kagumi bersama bentuk awan putih yang terbentuk indah."
      ],
      "parentScript": [
          "\"Pegang ujung kapasnya, lalu tarik perlahan dengan jemarimu.\"",
          "\"Lihat kapasnya merekah empuk sekali seperti awan di langit yang cerah.\"",
          "\"Tuhan menciptakan awan putih yang membawa kesejukan bagi bumi.\"",
          "\"Awan buatanmu sangat halus dan mengembang indah!\""
      ],
      "skills": [
          "motorik-halus",
          "sensorik",
          "rasa-syukur"
      ],
      "ifNotInterested": [
          "Tiup bola kapas bersama-sama di atas lantai sebelum disuwir.",
          "Usapkan kapas lembut ke punggung tangan anak untuk relaksasi sensori.",
          "Gunakan kapas untuk mengecap cat air di atas kertas."
      ],
      "variation": "Bentuk kapas menjadi bola-bola kecil dengan cara memilinnya menggunakan telapak tangan."
  },
  {
      "id": "tebak-aroma-daun-pandan-jeruk",
      "title": "Detektif Aroma Segar Pandan dan Jeruk",
      "ageBuckets": [
          "36-48"
      ],
      "durationMin": 10,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "daun pandan",
          "daun jeruk"
      ],
      "prep": "minimal",
      "steps": [
          "Siapkan selembar daun pandan segar dan selembar daun jeruk purut bersih.",
          "Remas sedikit daunnya agar aroma segarnya tercium keluar.",
          "Minta si kecil menutup mata dan menghirup aroma daun pertama lewat hidung.",
          "Ajak anak menebak atau menceritakan sensasi aroma yang dirasakannya."
      ],
      "parentScript": [
          "\"Tutup matamu sejenak, hirup udara lewat hidung pelan-pelan ya.\"",
          "\"Hmm, wanginya segar sekali! Apakah ini daun pandan wangi?\"",
          "\"Sekarang coba cium yang kedua, ada aroma asam jeruk yang segar.\"",
          "\"Segala puji bagi Tuhan yang menciptakan tanaman dengan aroma menyejukkan.\""
      ],
      "skills": [
          "sensorik",
          "penciuman",
          "rasa-syukur"
      ],
      "ifNotInterested": [
          "Biarkan anak melihat daunnya sambil meremas dan mencium aromanya langsung.",
          "Ajak mencuci daun di air sebelum dicium.",
          "Ganti dengan aroma irisan buah segar seperti pisang atau mangga."
      ],
      "variation": "Ajak anak menyobek daun menjadi potongan kecil dan menyimpannya di wadah bertutup."
  },
  {
      "id": "menyusun-jalur-bantal-gunung",
      "title": "Mendaki Jalur Bantal Bukit Tinggi",
      "ageBuckets": [
          "36-48"
      ],
      "durationMin": 15,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "bantal"
      ],
      "prep": "minimal",
      "steps": [
          "Tata 3 bantal tidur dan guling di atas karpet menjadi bukit kecil yang bergelombang.",
          "Ajak anak memanjat dan merangkak atau melangkah di atas tumpukan bantal.",
          "Rasakan ketidakstabilan empuk bantal yang melatih keseimbangan otot pergelangan kaki.",
          "Sambut anak di ujung rintangan dengan pelukan hangat dan riang."
      ],
      "parentScript": [
          "\"Ayo kita daki bukit bantal yang empuk ini bersama-sama!\"",
          "\"Pijak dengan mantap, rasakan bantalnya menyesuaikan kaki mungilmu.\"",
          "\"Terus mendaki sampai puncak tertinggi bukit bantal!\"",
          "\"Alhamdulillah, pendaki cilik kita berhasil sampai di tujuan!\""
      ],
      "skills": [
          "motorik-kasar",
          "kekuatan-otot",
          "keseimbangan"
      ],
      "ifNotInterested": [
          "Cukup letakkan satu bantal datar untuk dilangkahi.",
          "Ajak anak menggelindingkan boneka di atas bantal bukit terlebih dahulu.",
          "Duduk bersama di atas tumpukan bantal sambil membaca buku cerita pendek."
      ],
      "variation": "Ajak anak merangkak mundur saat menuruni bukit bantal untuk latihan koordinasi."
  },
  {
      "id": "menggunting-kertas-lurus-tumpul",
      "title": "Latihan Menggunting Garis Lurus",
      "ageBuckets": [
          "36-48"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "kertas"
      ],
      "prep": "minimal",
      "steps": [
          "Gunting kertas bekas menjadi strip memanjang selebar 3 sentimeter.",
          "Buat garis lurus melintang tebal dengan spidol pada strip kertas.",
          "Berikan gunting tumpul khusus anak dengan pengaman plastik.",
          "Bimbing jemari anak memasukkan jempol di lubang atas dan dua jari di bawah untuk memotong satu kali potongan."
      ],
      "parentScript": [
          "\"Buka mulut guntingnya lebar: hap! Lalu tutup memotong kertas: krek!\"",
          "\"Arahkan gunting tepat di garis hitam yang lurus ya.\"",
          "\"Potongan kertas kecilnya berjatuhan seperti kepingan salju!\"",
          "\"Jari-jarimu semakin pintar dan mandiri mengendalikan gunting tumpul.\""
      ],
      "skills": [
          "motorik-halus",
          "koordinasi-bilateral",
          "kemandirian"
      ],
      "ifNotInterested": [
          "Ajak anak merobek strip kertas menggunakan kedua tangan terlebih dahulu.",
          "Bunda yang memegang gunting dan anak yang memegang strip kertasnya.",
          "Gunting daun pisang yang lebih lunak dan mengeluarkan aroma harum."
      ],
      "variation": "Kumpulkan kepingan kertas hasil guntingan ke dalam mangkuk untuk kolase esok hari."
  },
  {
      "id": "mencari-jejak-warna-kamar",
      "title": "Berburu Benda Warna Merah dan Biru",
      "ageBuckets": [
          "36-48"
      ],
      "durationMin": 15,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "keranjang"
      ],
      "prep": "none",
      "steps": [
          "Bawa sebuah keranjang kecil bersama si kecil di ruang tengah.",
          "Beri instruksi misi: mencari 2 benda berwarna merah dan 2 benda berwarna biru.",
          "Dampingi anak menjelajahi ruangan dengan riang sambil menyebutkan warna benda yang dilihat.",
          "Kumpulkan semua benda di karpet dan periksa bersama hasil buruan warnanya."
      ],
      "parentScript": [
          "\"Detektif cilik, misi kita hari ini mencari benda berwarna merah terang!\"",
          "\"Apakah bantal kecil itu warnanya merah? Ya, betul sekali!\"",
          "\"Sekarang kita cari yang berwarna biru seperti langit cerah.\"",
          "\"Alhamdulillah, keranjang kita sudah penuh dengan benda warna-warni yang indah.\""
      ],
      "skills": [
          "kognitif",
          "visual-matching",
          "bahasa"
      ],
      "ifNotInterested": [
          "Fokuskan pada satu warna favorit anak saja.",
          "Bunda yang menunjukkan dua benda dan meminta anak memilih yang berwarna tertentu.",
          "Jadikan berburu mainan dengan bentuk tertentu alih-alih warna."
      ],
      "variation": "Ajak anak menata benda-benda yang ditemukan secara berpasangan merah dan biru."
  },
  {
      "id": "gelinding-bola-kolong-kursi",
      "title": "Gelinding Bola Kolong Terowongan Kursi",
      "ageBuckets": [
          "36-48"
      ],
      "durationMin": 15,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "bola",
          "kursi"
      ],
      "prep": "minimal",
      "steps": [
          "Letakkan sebuah kursi makan kokoh di tengah ruangan sebagai gerbang terowongan.",
          "Duduk berhadapan dengan si kecil di sisi luar kursi berjarak dua meter.",
          "Contohkan menggelindingkan bola menyusuri lantai melewati kolong kaki kursi.",
          "Minta si kecil menyambut bola dan menggelindingkannya kembali tepat melewati kolong kursi."
      ],
      "parentScript": [
          "\"Awas, kereta bola akan meluncur menembus terowongan kursi: tuuut!\"",
          "\"Dorong bolanya lurus dengan telapak tanganmu ya.\"",
          "\"Tepat sasaran, bolanya meluncur mulus tanpa menyenggol kaki kursi!\"",
          "\"Tangkap bolanya lagi, ayo kita kirim kembali!\""
      ],
      "skills": [
          "motorik-kasar",
          "spasial",
          "koordinasi-mata-tangan"
      ],
      "ifNotInterested": [
          "Ajak anak merangkak menembus kolong kursi seperti terowongan sebelum memainkan bola.",
          "Gunakan bola besar yang lebih mudah didorong dan ditangkap.",
          "Dekatkan jarak duduk agar lebih mudah berhasil."
      ],
      "variation": "Buat dua kursi berjejer untuk terowongan yang lebih panjang dan menantang."
  },
  {
      "id": "pesta-teh-tata-meja-santun",
      "title": "Pesta Minum Teh dan Tata Meja",
      "ageBuckets": [
          "36-48"
      ],
      "durationMin": 15,
      "energy": "calm",
      "location": "indoor",
      "materials": [
          "gelas plastik",
          "piring",
          "boneka"
      ],
      "prep": "minimal",
      "steps": [
          "Hamparkan kain bersih di atas meja kecil atau karpet lantai.",
          "Dudukkan dua boneka kesayangan di sekeliling kain.",
          "Minta anak meletakkan piring plastik kecil di depan tiap boneka dan menaruh cangkir di sebelahnya.",
          "Tuangkan air hangat pura-pura dan latih ucapan santun saat menyajikan minum."
      ],
      "parentScript": [
          "\"Yuk kita siapkan meja minum teh yang rapi untuk teman-teman boneka.\"",
          "\"Satu piring di depan beruang, satu cangkir di samping kanan.\"",
          "\"Tuang teh hangatnya pelan-pelan: guluuk... guluuk.\"",
          "\"Ucapkan dengan santun: Silakan dinikmati ya, terima kasih sudah berkunjung!\""
      ],
      "skills": [
          "sosial-emosional",
          "bahasa",
          "kemandirian"
      ],
      "ifNotInterested": [
          "Gunakan biskuit asli untuk dinikmati bersama boneka di akhir pesta.",
          "Biarkan anak hanya menata cangkir tanpa aturan posisi yang kaku.",
          "Ganti pesta teh menjadi piknik bersama mobil-mobilan kesukaan."
      ],
      "variation": "Ajak anak menawarkan pilihan pura-pura: mau teh hangat manis atau air sejuk segar."
  },
  {
      "id": "meraba-es-batu-mencair",
      "title": "Eksplorasi Es Batu Dingin Mencair",
      "ageBuckets": [
          "36-48"
      ],
      "durationMin": 10,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "es batu",
          "nampan"
      ],
      "prep": "minimal",
      "steps": [
          "Letakkan dua bongkah es batu bersih di atas nampan datar.",
          "Sentuh es batu bersama si kecil dan rasakan sensasi dingin yang menyegarkan di kulit.",
          "Amati bagaimana es batu perlahan mengeluarkan tetesan air saat terkena kehangatan tangan.",
          "Ajak anak menggeser es batu di atas nampan hingga meluncur licin."
      ],
      "parentScript": [
          "\"Dingin sekali ya! Kulit kita bisa merasakan suhu sejuk ciptaan Tuhan ini.\"",
          "\"Lihat, tangan kita hangat sehingga es batunya mulai mencair jadi air.\"",
          "\"Geser es batunya, wah meluncur kencang seperti mobil di jalan licin!\"",
          "\"Sekarang airnya semakin banyak dan es batunya makin mengecil.\""
      ],
      "skills": [
          "sensorik",
          "sebab-akibat",
          "rasa-syukur"
      ],
      "ifNotInterested": [
          "Biarkan anak memegang sendok untuk mendorong es batu jika enggan memegang langsung.",
          "Celupkan es batu ke mangkuk air hangat untuk melihatnya mencair lebih cepat.",
          "Warnai es batu dengan sedikit sari buah agar menarik secara visual."
      ],
      "variation": "Letakkan kain kering di satu sisi nampan untuk merasakan perbedaan licin dan kesat."
  },
  {
      "id": "senam-gerak-hewan-cerita",
      "title": "Senam Gerak Ciptaan Tuhan yang Lucu",
      "ageBuckets": [
          "36-48"
      ],
      "durationMin": 15,
      "energy": "active",
      "location": "indoor",
      "materials": [],
      "prep": "none",
      "steps": [
          "Berdiri berhadapan di ruang tengah yang lapang tanpa alas kaki.",
          "Tirukan gaya burung terbang dengan merentangkan tangan dan mengepak perlahan.",
          "Ubah gerakan menjadi kelinci yang melompat-lompat pendek dengan riang.",
          "Berjalan lambat dan tegap seperti gajah besar sambil mengayunkan lengan belalai."
      ],
      "parentScript": [
          "\"Lihat burung terbang di angkasa, kepakkan sayapmu ke atas dan ke bawah!\"",
          "\"Sekarang ada kelinci lucu melompat di taman: hop, hop, hop!\"",
          "\"Lalu datang gajah besar dengan langkah yang mantap dan belalai panjang.\"",
          "\"Masya Allah, sungguh beraneka ragam dan mengagumkan ciptaan Tuhan di bumi ini!\""
      ],
      "skills": [
          "motorik-kasar",
          "peniruan",
          "rasa-syukur"
      ],
      "ifNotInterested": [
          "Tiru hewan yang paling disukai si kecil (misalnya kucing mengeong atau ikan berenang).",
          "Lakukan gerakan sambil duduk santai di karpet.",
          "Bunda yang memeragakan gerakannya dan anak yang menebak nama hewannya."
      ],
      "variation": "Kombinasikan dengan suara khas hewan masing-masing saat bergerak."
  },
  {
      "id": "meronce-sedotan-ke-tali-sepatu",
      "title": "Meronce Sedotan Warna-Warni",
      "ageBuckets": [
          "36-48"
      ],
      "durationMin": 15,
      "energy": "calm",
      "location": "indoor",
      "materials": [
          "sedotan",
          "tali"
      ],
      "prep": "minimal",
      "steps": [
          "Potong sedotan kertas atau plastik bersih menjadi ruas-ruas sepanjang 3 sentimeter.",
          "Siapkan seutas tali sepatu bersih yang memiliki ujung kaku agar mudah dimasukkan.",
          "Tunjukkan cara memegang sedotan di satu tangan dan memasukkan ujung tali dengan tangan lainnya.",
          "Tarik sedotan sampai ke ujung tali dan ulangi hingga membentuk kalung panjang."
      ],
      "parentScript": [
          "\"Pegang tali yang kaku ini seperti memegang pensil kecil.\"",
          "\"Masukkan ke dalam lubang sedotan, dorong perlahan sampai tembus ke belakang.\"",
          "\"Tarik sedotannya ke bawah, hore satu manik sudah masuk!\"",
          "\"Kedua tanganmu bekerja sama dengan sangat kompak dan sabar.\""
      ],
      "skills": [
          "motorik-halus",
          "konsentrasi",
          "koordinasi-mata-tangan"
      ],
      "ifNotInterested": [
          "Gunakan sedotan yang dipotong lebih panjang agar lubang lebih mudah dipegang.",
          "Gunakan benda berlubang besar seperti cincin kardus.",
          "Pegang tali bersama-sama saat memasukkan manik pertama."
      ],
      "variation": "Ikat kedua ujung tali setelah selesai untuk dijadikan kalung mainan atau gelang tangan."
  },
  {
      "id": "membuat-teropong-kardus-bintang",
      "title": "Teropong Kardus Melihat Langit Indah",
      "ageBuckets": [
          "36-48"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "kardus",
          "kertas"
      ],
      "prep": "minimal",
      "steps": [
          "Gunakan tabung kardus bekas tisu gulung atau gulung kertas tebal menjadi pipa silinder.",
          "Ajak anak menghias sisi luar tabung dengan coretan krayon warna-warni kesukaannya.",
          "Letakkan tabung di depan salah satu mata seperti teropong penjelajah.",
          "Ajak si kecil mengintip ke arah jendela melihat pepohonan atau awan di langit."
      ],
      "parentScript": [
          "\"Ayo hias teropong penjelajahmu dengan warna-warna yang cerah.\"",
          "\"Dekatkan ke matamu, tutup mata yang satunya sedikit jika bisa.\"",
          "\"Lihat ke luar jendela, awan dan pohon ciptaan Tuhan tampak begitu jelas!\"",
          "\"Apa lagi benda indah yang bisa kamu temukan lewat teropongmu?\""
      ],
      "skills": [
          "imajinasi",
          "visual-fokus",
          "rasa-syukur"
      ],
      "ifNotInterested": [
          "Bunda yang mengintip anak lewat teropong sambil tersenyum lucu.",
          "Gunakan teropong untuk melihat gambar di dalam buku cerita.",
          "Bicara lewat tabung kardus agar suaranya bergema seperti corong suara."
      ],
      "variation": "Gunakan dua tabung kardus yang direkatkan bersama membentuk teropong binokular."
  },
  {
      "id": "tepuk-irama-suku-kata-nama",
      "title": "Tepuk Suku Kata Nama Keluarga",
      "ageBuckets": [
          "36-48"
      ],
      "durationMin": 10,
      "energy": "active",
      "location": "indoor",
      "materials": [],
      "prep": "none",
      "steps": [
          "Duduk bersila berhadapan di ruang keluarga dengan santai.",
          "Sebutkan nama anak sambil menepuk tangan pada setiap suku katanya (misal: \"Ra-ka\" = 2 tepukan).",
          "Ajak si kecil menepuk tangan bersama mengikuti ketukan suku kata namanya.",
          "Lanjutkan dengan nama Bunda, Ayah, atau adik untuk variasi panjang suku kata."
      ],
      "parentScript": [
          "\"Yuk kita bunyikan namamu dengan tepuk tangan riang: Ra... ka!\"",
          "\"Berapa kali kita menepuk tangan tadi? Satu... dua! Dua tepukan hangat.\"",
          "\"Sekarang nama Bunda: Bun... da! Sama-sama dua tepukan!\"",
          "\"Bagus sekali, pendengaranmu sangat tajam menangkap bunyi kata.\""
      ],
      "skills": [
          "bahasa",
          "auditori",
          "ritme"
      ],
      "ifNotInterested": [
          "Tepukkan tangan ke paha anak secara lembut agar anak merasakan ketukannya secara taktil.",
          "Ganti tepukan tangan dengan hentakan kaki pelan ke lantai.",
          "Gunakan nama hewan kesayangan seperti \"Ku-cing\" atau \"I-kan\"."
      ],
      "variation": "Coba tepuk kata yang lebih panjang seperti \"Se-pe-da\" dengan tiga ketukan ritmis."
  },
  {
      "id": "terapung-atau-tenggelam-baskom",
      "title": "Uji Terapung dan Tenggelam di Baskom",
      "ageBuckets": [
          "36-48",
          "48-60"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "baskom",
          "air",
          "sendok",
          "daun"
      ],
      "prep": "minimal",
      "steps": [
          "Isi baskom dengan air bersih setinggi setengahnya di area yang aman dari cipratan.",
          "Kumpulkan beberapa benda rumah tangga: daun kering, sendok logam, tutup botol, dan batu kecil.",
          "Sebelum memasukkan tiap benda, tanyakan pada anak: \"Kira-kira benda ini mengapung di atas atau tenggelam ke dasar?\"",
          "Celupkan benda satu per satu dan amati hasilnya bersama-sama dengan penuh rasa ingin tahu."
      ],
      "parentScript": [
          "\"Pegang daun kering ini, terasa ringan ya. Coba taruh di atas air.\"",
          "\"Wah terapung! Daunnya berlayar tenang di permukaan air.\"",
          "\"Sekarang kita coba sendok logam yang berat, satu dua tiga celup!\"",
          "\"Lihat dia langsung meluncur ke dasar baskom. Masya Allah, sifat benda sungguh berbeda-beda!\""
      ],
      "skills": [
          "kognitif",
          "sebab-akibat",
          "rasa-syukur"
      ],
      "ifNotInterested": [
          "Biarkan anak bebas mencelupkan tangan dan meraba benda di dalam air.",
          "Gunakan mainan tahan air kesukaan anak untuk diuji.",
          "Ajak anak meniup benda yang terapung agar bergerak mengelilingi baskom."
      ],
      "variation": "Coba uji spons cuci piring saat masih kering (terapung) dan setelah menyerap air banyak (mulai tenggelam)."
  },
  {
      "id": "jalan-engklek-kotak-kapur",
      "title": "Engklek Ceria Melompat Satu Kaki",
      "ageBuckets": [
          "36-48",
          "48-60"
      ],
      "durationMin": 15,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "selotip kertas"
      ],
      "prep": "minimal",
      "steps": [
          "Buat 4 kotak berderet di lantai menggunakan selotip kertas.",
          "Tunjukkan cara melompat dengan dua kaki di kotak tunggal, lalu mendaratkan dua kaki terbuka di kotak ganda.",
          "Untuk anak yang lebih besar, tantang melompat dengan satu kaki (engklek) di kotak pertama.",
          "Lakukan secara bergantian dengan tawa riang dan saling menyemangati."
      ],
      "parentScript": [
          "\"Lompat ke kotak satu: hap! Sekarang buka kakimu ke kotak dua dan tiga: buka!\"",
          "\"Jaga keseimbangan badanmu, rentangkan tanganmu seperti pesawat terbang.\"",
          "\"Kaki kirimu menopang dengan kuat sekali!\"",
          "\"Alhamdulillah, mendarat dengan aman dan seimbang di garis finis.\""
      ],
      "skills": [
          "motorik-kasar",
          "keseimbangan",
          "kekuatan-kaki"
      ],
      "ifNotInterested": [
          "Biarkan anak cukup melangkah biasa dari kotak ke kotak.",
          "Letakkan gambar atau kartu angka di dalam tiap kotak untuk diinjak.",
          "Genggam kedua tangan anak saat ia mencoba berdiri dengan satu kaki."
      ],
      "variation": "Tuliskan angka 1 sampai 4 di dalam kotak dan sebutkan angkanya setiap kali mendarat."
  },
  {
      "id": "kolase-daun-kering-gugur",
      "title": "Kolase Ranting dan Daun Ciptaan Tuhan",
      "ageBuckets": [
          "36-48",
          "48-60"
      ],
      "durationMin": 20,
      "energy": "calm",
      "location": "indoor",
      "materials": [
          "daun",
          "kertas"
      ],
      "prep": "minimal",
      "steps": [
          "Ajak anak mengumpulkan beberapa daun kering dan ranting kecil yang gugur di halaman.",
          "Amati perbedaan bentuk daun: ada yang bulat, memanjang, dan bergerigi halus.",
          "Susun daun-daun tersebut di atas selembar kertas bekas membentuk pola pohon atau burung.",
          "Rekatkan bagian bawah daun dengan sedikit selotip kertas agar menempel rapi."
      ],
      "parentScript": [
          "\"Sentuh daun-daun kering ini, ada yang halus dan ada yang berkerut renyah.\"",
          "\"Tuhan menciptakan daun-daun ini dengan warna hijau, kuning, hingga cokelat yang indah.\"",
          "\"Yuk kita susun daun lonjong ini jadi sayap burung, dan ranting ini jadi kakinya.\"",
          "\"Masya Allah, lukisan alam buatanmu sungguh mempesona!\""
      ],
      "skills": [
          "sensorik",
          "kreativitas",
          "rasa-syukur"
      ],
      "ifNotInterested": [
          "Ajak anak meremas daun kering hingga renyah mengeluarkan bunyi gemerisik terlebih dahulu.",
          "Cukup tempelkan satu daun besar dan buat coretan mata dengan krayon.",
          "Jadikan daun sebagai kipas angin alami untuk menyegarkan wajah."
      ],
      "variation": "Buat cetakan bayangan daun dengan cara mengusap krayon di atas kertas yang dialasi daun bertekstur."
  },
  {
      "id": "pasar-sayur-hitung-koin",
      "title": "Pasar Sayur Rumahan dan Hitung Koin",
      "ageBuckets": [
          "36-48",
          "48-60"
      ],
      "durationMin": 20,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "kardus",
          "keranjang",
          "sayur"
      ],
      "prep": "minimal",
      "steps": [
          "Potong kardus bekas menjadi 5 keping koin lingkaran sederhana.",
          "Tata beberapa buah atau sayur asli di dapur (wortel, tomat, kentang) di keranjang belanja.",
          "Bagi peran: si kecil menjadi penjual ramah dan Bunda menjadi pembeli.",
          "Bunda memesan satu tomat, dan anak menyerahkan tomat sambil menerima koin kardus dan berhitung."
      ],
      "parentScript": [
          "\"Selamat pagi penjual cilik, apakah ada tomat merah yang segar hari ini?\"",
          "\"Berapa harga satu buah wortel yang manis ini? Satu koin ya? Ini koinnya.\"",
          "\"Mari kita hitung koin hasil jualanmu: satu, dua, tiga koin!\"",
          "\"Senang sekali berbelanja di tokomu, pelayanannya sangat ramah dan jujur!\""
      ],
      "skills": [
          "kognitif",
          "konsep-angka",
          "bahasa",
          "sosial-emosional"
      ],
      "ifNotInterested": [
          "Tukar peran: anak yang menjadi pembeli membawa keranjang belanjaan.",
          "Gunakan mainan boneka sebagai pembeli tambahan.",
          "Fokus pada mencium aroma dan meraba kulit sayuran segar terlebih dahulu."
      ],
      "variation": "Kelompokkan sayuran berdasarkan jenisnya (sayur berdaun dan sayur berbuah) di lapak terpisah."
  },
  {
      "id": "meniru-pola-balok-bergantian",
      "title": "Meniru Susunan Pola Warna Balok",
      "ageBuckets": [
          "36-48",
          "48-60"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "balok"
      ],
      "prep": "minimal",
      "steps": [
          "Siapkan beberapa balok mainan kayu atau plastik dalam dua warna (merah dan kuning).",
          "Susun deretan pola selang-seling sederhana: merah - kuning - merah - kuning.",
          "Minta si kecil memperhatikan urutan warna tersebut dengan seksama.",
          "Ajak anak melanjutkan pola berikutnya atau membuat replika yang persis di sampingnya."
      ],
      "parentScript": [
          "\"Lihat pola balok Bunda: merah, kuning, merah, kuning.\"",
          "\"Setelah warna kuning, balok warna apa yang harus kita pasang?\"",
          "\"Betul sekali, warna merah! Lalu setelah itu warna apa lagi ya?\"",
          "\"Matamu sangat cermat memperhatikan urutan pola yang rapi ini.\""
      ],
      "skills": [
          "kognitif",
          "visual-spatial",
          "logika-sekuensial"
      ],
      "ifNotInterested": [
          "Biarkan anak menyusun balok tinggi ke atas secara bebas tanpa aturan pola.",
          "Gunakan benda yang berbeda bentuk (misal: sendok dan mangkuk) sebagai ganti warna.",
          "Ajak anak meruntuhkan deretan balok yang sudah selesai disusun."
      ],
      "variation": "Tingkatkan pola menjadi tiga variasi: merah - kuning - hijau untuk tantangan tingkat lanjut."
  },
  {
      "id": "membungkus-kado-kejutan-kain",
      "title": "Membungkus Hadiah Sayang dengan Kain",
      "ageBuckets": [
          "36-48",
          "48-60"
      ],
      "durationMin": 15,
      "energy": "calm",
      "location": "indoor",
      "materials": [
          "kain",
          "kotak"
      ],
      "prep": "minimal",
      "steps": [
          "Siapkan sebuah kotak kecil kosong dan selembar kain saputangan atau serbet bersih.",
          "Letakkan kotak tepat di tengah-tengah hamparan kain.",
          "Ajak anak melipat keempat sudut kain ke arah tengah menutup kotak dengan rapi.",
          "Ikat atau jepit bagian atasnya, lalu persembahkan kado ini untuk Ayah atau anggota keluarga."
      ],
      "parentScript": [
          "\"Yuk kita bungkus kado kejutan penuh kasih sayang untuk Ayah.\"",
          "\"Lipat sudut kanan ke tengah, lalu lipat sudut kiri menutupinya.\"",
          "\"Ratakan lipatannya dengan kedua telapak tanganmu ya.\"",
          "\"Masya Allah, kado buatanmu sangat rapi dan dibuat dengan hati yang tulus!\""
      ],
      "skills": [
          "kemandirian",
          "motorik-halus",
          "empati"
      ],
      "ifNotInterested": [
          "Masukkan benda rahasia kesukaan anak ke dalam kotak agar ia penasaran.",
          "Bunda yang membungkus dan biarkan anak yang bertugas membuka bungkusnya.",
          "Gunakan kertas bekas yang bisa diremas alih-alih kain."
      ],
      "variation": "Tambahkan kartu gambar senyum buatan anak di bawah lipatan kain kado."
  },
  {
      "id": "merapikan-sepatu-sesuai-pasangan",
      "title": "Asisten Cilik Merapikan Rak Sepatu",
      "ageBuckets": [
          "36-48",
          "48-60"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "indoor",
      "materials": [],
      "prep": "none",
      "steps": [
          "Keluarkan 3 pasang alas kaki anggota keluarga dan acak posisinya di atas teras beralas tikar.",
          "Minta anak menemukan pasangan yang cocok untuk tiap sepatu (sepatu kanan dan sepatu kiri).",
          "Tunjukkan cara menyejajarkan kedua sepatu dengan ujung menghadap ke depan.",
          "Ajak anak mengangkat sepatu bersama-sama dan meletakkannya dengan teratur di rak sepatu."
      ],
      "parentScript": [
          "\"Bantu Bunda mencari pasangan untuk sepatu biru kecil ini yuk.\"",
          "\"Cocokkan bentuknya, keduanya kembar dan saling berdampingan.\"",
          "\"Ayo kita susun rapi di rak sepatu, hadapkan ke depan seperti mobil siap jalan.\"",
          "\"Alhamdulillah, rumah kita jadi rapi dan nyaman berkat bantuan hebatmu!\""
      ],
      "skills": [
          "kemandirian",
          "tanggung-jawab",
          "klasifikasi"
      ],
      "ifNotInterested": [
          "Mulai hanya dengan sepasang sepatu milik si kecil sendiri.",
          "Jadikan lomba menemukan sepatu Bunda lebih cepat dari menemukan sepatu Ayah.",
          "Bersihkan debu sepatu menggunakan kain lap kering bersama-sama."
      ],
      "variation": "Urutkan alas kaki di rak mulai dari yang paling kecil (milik anak) hingga paling besar (milik Ayah)."
  },
  {
      "id": "tiup-bola-kapas-lintas-garis",
      "title": "Lomba Tiup Bola Kapas ke Garis Finis",
      "ageBuckets": [
          "36-48",
          "48-60"
      ],
      "durationMin": 15,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "kapas",
          "sedotan"
      ],
      "prep": "minimal",
      "steps": [
          "Tentukan garis start dan finis di atas meja beralas rata berjarak satu meter.",
          "Letakkan dua bola kapas kecil di garis start.",
          "Gunakan sedotan atau tiupan langsung dari mulut untuk mendorong bola kapas meluncur.",
          "Ajak anak meniup secara berirama dan mengendalikan arah luncuran bola kapas."
      ],
      "parentScript": [
          "\"Siap di posisi start, tarik napas yang dalam... tiup! Fuuuh!\"",
          "\"Lihat bola kapasmu melayang ringan di atas meja!\"",
          "\"Arahkan tiupanmu ke tengah agar tidak jatuh ke tepi meja ya.\"",
          "\"Hore, bola kapasmu menyentuh garis finis lebih dulu! Luar biasa napasmu!\""
      ],
      "skills": [
          "motorik-oral",
          "koordinasi-napas",
          "daya-fokus"
      ],
      "ifNotInterested": [
          "Dekatkan jarak garis finis cukup 30 sentimeter dari start.",
          "Gunakan kipas kardus untuk menggerakkan bola kapas jika anak lelah meniup.",
          "Tukar kapas dengan bola pingpong yang menggelinding lebih cepat."
      ],
      "variation": "Buat pembatas jalan dari dua penggaris atau balok kayu agar bola meluncur lurus."
  },
  {
      "id": "detektif-bunyi-mata-tertutup",
      "title": "Detektif Bunyi Tebak Suara Rumah",
      "ageBuckets": [
          "36-48",
          "48-60"
      ],
      "durationMin": 15,
      "energy": "calm",
      "location": "indoor",
      "materials": [
          "kain",
          "gelas",
          "sendok",
          "kertas"
      ],
      "prep": "minimal",
      "steps": [
          "Ajak si kecil duduk santai dan pejamkan matanya (atau tutup lembut dengan kain saputangan).",
          "Bunyikan satu aktivitas suara secara tenang di dekatnya: meremas kertas, mengetuk sendok ke gelas, atau gemericik air.",
          "Tanyakan kepada detektif cilik: \"Bunyi apakah itu gerangan?\"",
          "Buka penutup mata dan perlihatkan benda yang menghasilkan bunyi tersebut untuk konfirmasi tebakan."
      ],
      "parentScript": [
          "\"Pasang telingamu baik-baik ya detektif, dengarkan dengan seksama.\"",
          "\"Kreeek... kreeek... suara apakah yang sedang berbisik ini?\"",
          "\"Hebat, itu suara kertas yang sedang diremas!\"",
          "\"Tuhan menganugerahkan telinga yang luar biasa untuk mendengar aneka suara merdu.\""
      ],
      "skills": [
          "auditori-spasial",
          "daya-fokus",
          "rasa-syukur"
      ],
      "ifNotInterested": [
          "Biarkan mata terbuka dan anak melihat bunyinya terlebih dahulu.",
          "Gunakan suara yang sangat khas seperti tepukan tangan atau siulan lembut.",
          "Tukar peran: anak yang membunyikan benda dan Bunda yang menebak dengan mata terpejam."
      ],
      "variation": "Uji asal arah suara: minta anak menunjuk ke arah kiri atau kanan dari mana bunyi terdengar."
  },
  {
      "id": "tangga-nada-gelas-air",
      "title": "Bermain Tangga Nada Denting Gelas Air",
      "ageBuckets": [
          "36-48",
          "48-60"
      ],
      "durationMin": 15,
      "energy": "calm",
      "location": "indoor",
      "materials": [
          "gelas",
          "air",
          "sendok"
      ],
      "prep": "minimal",
      "steps": [
          "Siapkan 3 gelas kaca tebal berukuran sama berjajar di atas meja datar.",
          "Isi gelas pertama dengan sedikit air, gelas kedua setengah penuh, dan gelas ketiga hampir penuh.",
          "Ketuk perlahan dinding kaca tiap gelas menggunakan sendok logam secara berurutan.",
          "Dengarkan bersama perbedaan nada: gelas yang berisi sedikit air menghasilkan nada lebih tinggi."
      ],
      "parentScript": [
          "\"Ketuk gelas yang airnya sedikit: ting! Suaranya tinggi dan nyaring.\"",
          "\"Sekarang ketuk gelas yang penuh air: tong! Suaranya lebih berat dan rendah.\"",
          "\"Masya Allah, air dan kaca bisa bernyanyi menghasilkan irama yang indah!\"",
          "\"Ayo kamu coba mengetuknya dari yang nadanya rendah ke yang tinggi.\""
      ],
      "skills": [
          "auditori",
          "sebab-akibat",
          "sains-awal"
      ],
      "ifNotInterested": [
          "Cukup gunakan dua gelas dengan perbedaan volume air yang sangat kontras.",
          "Teteskan pewarna makanan pada air agar tiap gelas memiliki warna berbeda yang memikat.",
          "Gunakan sendok kayu untuk ketukan yang lebih lembut jika anak sensitif suara kaca."
      ],
      "variation": "Ajak anak memainkan lagu anak sederhana dengan ketukan bergantian antar gelas."
  },
  {
      "id": "peta-harta-karun-kamar",
      "title": "Peta Rahasia Menemukan Benda Tersembunyi",
      "ageBuckets": [
          "36-48",
          "48-60"
      ],
      "durationMin": 20,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "kertas",
          "boneka"
      ],
      "prep": "minimal",
      "steps": [
          "Gambar denah sederhana ruang keluarga di selembar kertas (gambar sofa, meja, dan lemari).",
          "Sembunyikan boneka kecil di balik bantal sofa dan tandai dengan tanda silang merah di peta.",
          "Tunjukkan peta kepada si kecil dan bantu ia membaca simbol denah ruangan.",
          "Dampingi anak melangkah mencari benda tersembunyi berdasarkan petunjuk peta rahasia."
      ],
      "parentScript": [
          "\"Ini peta ruang keluarga kita! Kotak ini sofa, lingkaran ini meja.\"",
          "\"Lihat tanda silang merah ada di dekat sofa. Ayo kita selidiki ke sana!\"",
          "\"Cari di bawah bantal... apakah ada harta karunnya?\"",
          "\"Hore, boneka beruang berhasil ditemukan! Kamu penjelajah yang sangat cerdas!\""
      ],
      "skills": [
          "spasial",
          "kognitif",
          "pemecahan-masalah"
      ],
      "ifNotInterested": [
          "Sembunyikan benda di tempat yang sebagian masih terlihat jelas.",
          "Beri petunjuk suara \"dingin-hangat-panas\" saat anak mendekati posisi benda.",
          "Gunakan senter untuk mencari di tempat yang agak teduh."
      ],
      "variation": "Minta anak yang menyembunyikan benda dan menggambar tanda di kertas untuk dicari Bunda."
  },
  {
      "id": "membuat-boneka-kaus-kaki",
      "title": "Karakter Kaus Kaki Cerita Riang",
      "ageBuckets": [
          "36-48",
          "48-60"
      ],
      "durationMin": 20,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "kaus kaki",
          "kertas"
      ],
      "prep": "minimal",
      "steps": [
          "Masukkan telapak tangan ke dalam kaus kaki bersih, letakkan ibu jari di bagian tumit membentuk mulut.",
          "Tempelkan dua bulatan kertas kecil sebagai mata boneka menggunakan selotip bolak-balik.",
          "Gerakkan jari tangan membuka dan menutup mulut boneka seolah sedang berbicara riang.",
          "Ajak boneka kaus kaki anak mengobrol dan menyapa boneka kaus kaki buatan Bunda."
      ],
      "parentScript": [
          "\"Halo teman baik, namaku Kaus Kaki Ceria! Siapa namamu?\"",
          "\"Buka mulut bonekamu: haaap! Lalu tutup kembali sambil tersenyum.\"",
          "\"Wah, bonekamu pandai bercerita tentang petualangannya hari ini.\"",
          "\"Senang sekali bisa berkenalan dan tertawa bersama boneka yang lucu ini!\""
      ],
      "skills": [
          "kreativitas",
          "bahasa",
          "pretend-play"
      ],
      "ifNotInterested": [
          "Bunda yang memainkan boneka kaus kaki untuk mendongengkan kisah pendek.",
          "Biarkan anak hanya memakai kaus kaki di kakinya dan menggerakkan jemari kakinya.",
          "Gunakan krayon untuk menggambar langsung mata dan hidung di kaus kaki bekas."
      ],
      "variation": "Ajak boneka menyanyikan lagu anak bersama dengan gerakan mulut yang seirama."
  },
  {
      "id": "menyusun-domino-buku-tebal",
      "title": "Efek Runtuh Domino Buku Tegak",
      "ageBuckets": [
          "36-48",
          "48-60"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "buku"
      ],
      "prep": "minimal",
      "steps": [
          "Siapkan 5 sampai 7 buku tebal berukuran serupa.",
          "Berdirikan buku-buku tersebut secara tegak berjajar dengan jarak 5 sentimeter di atas lantai karpet.",
          "Ajak anak menahan napas dan menjaga tangan agar tidak menyenggol buku sebelum siap.",
          "Sentuh buku paling depan dengan satu jari secara lembut dan saksikan efek beruntun yang menakjubkan."
      ],
      "parentScript": [
          "\"Berdirikan bukunya pelan-pelan ya, tahan napas sejenak agar seimbang.\"",
          "\"Jajarkan satu per satu dengan jarak yang pas, jangan terlalu jauh.\"",
          "\"Sekarang, sentuh buku pertama dengan satu ketukan jari: satu, dua, tiga!\"",
          "\"Waaah, semua buku berjatuhan beruntun seperti gelombang ombak yang indah!\""
      ],
      "skills": [
          "sebab-akibat",
          "kesabaran",
          "konsentrasi"
      ],
      "ifNotInterested": [
          "Mulai dengan mendirikan 3 buku saja agar tidak mudah runtuh saat ditata.",
          "Biarkan anak menyusun buku mendatar membentuk tangga.",
          "Bunda yang menata buku dan anak yang bertugas menyentuh buku pertama."
      ],
      "variation": "Susun barisan buku membentuk jalur melengkung setengah lingkaran."
  },
  {
      "id": "menebak-tekstur-halus-kasar",
      "title": "Detektif Rabaan Halus, Kasar, dan Kenyal",
      "ageBuckets": [
          "36-48",
          "48-60"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "kain",
          "spons"
      ],
      "prep": "minimal",
      "steps": [
          "Kumpulkan tiga benda dengan permukaan kontras: kain sutra/selimut (halus), keset bersih/kulit salak (kasar), dan spons basah (kenyal).",
          "Ajak anak mengusap tiap permukaan secara bergantian dengan telapak tangan dan pipi.",
          "Bahas bersama kata-kata sifat perabaan dalam bahasa Indonesia yang kaya.",
          "Minta anak mengelompokkan benda lain di sekitar rumah ke dalam kategori tekstur yang sesuai."
      ],
      "parentScript": [
          "\"Usap kain selimut ini ke pipimu, rasanya halus dan lembut sekali ya.\"",
          "\"Sekarang raba permukaan ini, terasa kasar dan bergerigi di telapak tangan.\"",
          "\"Pencipta kita memberi kita kulit ajaib yang bisa merasakan aneka ragam tekstur dunia.\"",
          "\"Benda mana yang paling kamu sukai sensasi sentuhannya?\""
      ],
      "skills": [
          "sensorik-taktil",
          "diskriminasi-sensorik",
          "bahasa"
      ],
      "ifNotInterested": [
          "Lakukan perabaan menggunakan kaki tanpa alas kaki di atas karpet dan lantai ubin.",
          "Sembunyikan benda di bawah bantal dan biarkan anak meraba tanpa melihat.",
          "Gunakan boneka bulu favorit untuk perabaan halus yang menenangkan."
      ],
      "variation": "Tutup mata anak dan minta menebak benda mana yang diusapkan secara lembut ke tangannya."
  },
  {
      "id": "melipat-serbet-bentuk-segitiga",
      "title": "Melipat Serbet Makan Segitiga dan Persegi",
      "ageBuckets": [
          "36-48",
          "48-60"
      ],
      "durationMin": 15,
      "energy": "calm",
      "location": "indoor",
      "materials": [
          "kain"
      ],
      "prep": "none",
      "steps": [
          "Bentangkan selembar serbet makan atau kain saputangan persegi di atas meja.",
          "Tunjukkan cara mempertemukan dua sudut yang berlawanan untuk membentuk segitiga seperti atap rumah.",
          "Ratakan garis lipatannya menggunakan telapak tangan dengan gerakan mantap.",
          "Lipat sekali lagi menjadi segitiga yang lebih kecil dan letakkan rapi di meja makan."
      ],
      "parentScript": [
          "\"Bentangkan kainnya sampai rata tanpa kerutan di atas meja.\"",
          "\"Pegang dua sudut bawah, pertemukan dengan dua sudut atas: satukan!\"",
          "\"Gosok garis lipatannya dengan tanganmu, setrika alami yang rapi.\"",
          "\"Lihat bentuknya sekarang berubah dari persegi menjadi segitiga yang cantik!\""
      ],
      "skills": [
          "motorik-halus",
          "kognitif",
          "kemandirian"
      ],
      "ifNotInterested": [
          "Lipat kain untuk menyelimuti boneka kesayangan.",
          "Gunakan kertas lipat warna-warni yang lebih kaku dan tegas garisnya.",
          "Bermain cilukba di balik lipatan kain serbet terlebih dahulu."
      ],
      "variation": "Ajak anak melipat pakaian miliknya sendiri seperti celana pendek atau kaus kaki."
  },
  {
      "id": "estafet-air-spons-baskom",
      "title": "Estafet Peras Air Spons Tanpa Tumpah",
      "ageBuckets": [
          "36-48",
          "48-60"
      ],
      "durationMin": 15,
      "energy": "active",
      "location": "outdoor",
      "materials": [
          "baskom",
          "air",
          "spons"
      ],
      "prep": "minimal",
      "steps": [
          "Letakkan dua baskom di teras berjarak tiga langkah: baskom A penuh air dan baskom B kosong.",
          "Celupkan spons cuci piring bersih ke baskom A hingga menyerap banyak air.",
          "Ajak anak membawa spons basah sambil berjalan cepat menuju baskom B.",
          "Peras spons kuat-kuat menggunakan kedua tangan di atas baskom B hingga airnya terkumpul."
      ],
      "parentScript": [
          "\"Celupkan sponsnya sampai gembung penuh air: nyesss!\"",
          "\"Bawa dengan hati-hati ya, jangan sampai airnya menetes di jalan.\"",
          "\"Sekarang peras sekuat tenagamu di atas baskom kosong: kencangkan genggamanmu!\"",
          "\"Lihat airnya mengalir deras! Otot-otot tanganmu bekerja dengan sangat hebat!\""
      ],
      "skills": [
          "motorik-halus",
          "koordinasi",
          "kekuatan-tangan"
      ],
      "ifNotInterested": [
          "Dekatkan kedua baskom berdampingan tanpa perlu berjalan bolak-balik.",
          "Gunakan cangkir kecil bergagang untuk memindahkan air.",
          "Bermain memandikan mainan plastik dengan busa spons di dalam baskom."
      ],
      "variation": "Beri tanda batas ketinggian air di baskom B sebagai target pencapaian anak."
  },
  {
      "id": "lompat-sesuai-tanda-jejak",
      "title": "Lompat Arah Mengikuti Jejak Telapak Kaki",
      "ageBuckets": [
          "36-48",
          "48-60"
      ],
      "durationMin": 15,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "kertas",
          "selotip kertas"
      ],
      "prep": "minimal",
      "steps": [
          "Gunting 6 pola telapak kaki dari kertas bekas (bisa dibuat dengan menjiplak kaki anak).",
          "Tempelkan jejak kaki di lantai dengan arah bervariasi: menghadap depan, belok kanan, dan belok kiri.",
          "Minta anak berdiri di jejak awal dan melompat memutar tubuh menyesuaikan arah jejak berikutnya.",
          "Dampingi dengan hitungan yang ceria saat anak mendarat sesuai arah panah jejak kaki."
      ],
      "parentScript": [
          "\"Lihat jejak kaki ini, arahnya berbelok ke samping kanan!\"",
          "\"Ayo putar badanmu di udara dan mendarat pas di atas jejak kertas: hap!\"",
          "\"Keren sekali, kakimu mendarat tepat mengarah ke depan lagi.\"",
          "\"Lompatanmu gesit dan otakmu berpikir cepat menyesuaikan arah!\""
      ],
      "skills": [
          "motorik-kasar",
          "perencanaan-gerak",
          "spasial"
      ],
      "ifNotInterested": [
          "Atur semua jejak kaki menghadap lurus ke depan terlebih dahulu.",
          "Cukup melangkah tanpa harus melompat memutar.",
          "Warnai jejak kaki dengan warna favorit anak agar lebih menarik perhatian."
      ],
      "variation": "Tambahkan jejak tangan di samping jejak kaki untuk posisi bertumpu seperti kucing."
  },
  {
      "id": "mencetak-bentuk-dengan-tutup-toples",
      "title": "Cetak Lingkaran di Atas Tepung",
      "ageBuckets": [
          "36-48",
          "48-60"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "tutup botol",
          "tepung",
          "nampan"
      ],
      "prep": "minimal",
      "steps": [
          "Ratakan lapisan tepung terigu atau pasir bersih di atas nampan datar.",
          "Berikan tutup toples plastik atau bibir gelas plastik yang bersih.",
          "Tekan bagian bibir tutup toples ke atas tepung secara mantap lalu angkat.",
          "Amati cap lingkaran sempurna yang tercetak rapi di atas permukaan tepung."
      ],
      "parentScript": [
          "\"Pegang tutup toplesnya dengan kuat, tekan ke bawah: bismillah!\"",
          "\"Angkat perlahan-lahan... lihat ada bentuk lingkaran sempurna yang indah!\"",
          "\"Bentuknya bulat seperti bulan purnama di malam hari ya.\"",
          "\"Coba cetak lagi di sampingnya, kita buat barisan roda berjejer!\""
      ],
      "skills": [
          "motorik-halus",
          "visual-spatial",
          "kreativitas"
      ],
      "ifNotInterested": [
          "Gunakan berbagai bentuk cetakan kue jika ada (bintang, hati, bunga).",
          "Biarkan anak mencetak menggunakan telapak tangannya sendiri terlebih dahulu.",
          "Gunakan garpu untuk membuat pola sisir garis di samping cetakan lingkaran."
      ],
      "variation": "Hitung berapa banyak lingkaran yang berhasil dicetak sebelum tepungnya digoyang rata kembali."
  },
  {
      "id": "patung-membeku-saat-lagu-henti",
      "title": "Patung Membeku Riang",
      "ageBuckets": [
          "36-48",
          "48-60"
      ],
      "durationMin": 15,
      "energy": "active",
      "location": "indoor",
      "materials": [],
      "prep": "none",
      "steps": [
          "Bunda bernyanyi riang atau bersenandung sambil mengajak anak menari dan bergoyang bebas di ruangan.",
          "Ketika Bunda tiba-tiba berkata \"Membeku!\" dan berhenti bernyanyi, semua harus mematung diam tanpa bergerak.",
          "Tahan posisi patung selama 3 sampai 5 detik sambil saling menatap dan menahan senyum.",
          "Lanjutkan bernyanyi kembali dan mulai bergerak bebas dengan penuh semangat."
      ],
      "parentScript": [
          "\"Yuk kita menari gembira, goyangkan tangan dan kakimu ke kanan dan kiri!\"",
          "\"Membeku...! Ssst, jangan ada yang bergerak sedikit pun ya.\"",
          "\"Patung kecil ini hebat sekali, bisa menahan gerak dengan tenang dan sabar!\"",
          "\"Lagu berbunyi lagi, ayo melompat dan menari ceria kembali!\""
      ],
      "skills": [
          "regulasi-emosi",
          "auditori",
          "motorik-kasar"
      ],
      "ifNotInterested": [
          "Kurangi durasi membeku menjadi hanya 1-2 detik.",
          "Jadikan anak yang bertugas menyanyikan lagu dan memberi aba-aba membeku untuk Bunda.",
          "Gunakan gerakan lembut melambai daripada melompat jika suasana sedang santai."
      ],
      "variation": "Saat membeku, minta anak membentuk pose hewan tertentu (seperti patung bangau satu kaki)."
  },
  {
      "id": "merajut-sederhana-kardus-lubang",
      "title": "Menjahit Pola Kardus Berlubang",
      "ageBuckets": [
          "36-48",
          "48-60"
      ],
      "durationMin": 20,
      "energy": "calm",
      "location": "indoor",
      "materials": [
          "kardus",
          "tali"
      ],
      "prep": "minimal",
      "steps": [
          "Ambil sepotong kardus bekas dan buat 5-6 lubang menggunakan ujung pensil secara berurutan.",
          "Siapkan tali sepatu atau benang wol tebal dengan ujung yang dibalut selotip agar kaku.",
          "Tunjukkan cara memasukkan ujung tali dari bawah lubang, lalu menariknya ke atas.",
          "Masukkan kembali ke lubang berikutnya seperti gerakan menjahit pakaian yang rapi."
      ],
      "parentScript": [
          "\"Pegang ujung tali yang lancip ini, masukkan ke lubang pertama: cusss!\"",
          "\"Tarik talinya dari sisi sebaliknya sampai habis memanjang.\"",
          "\"Lalu masukkan ke lubang sebelahnya, atas... bawah... atas... bawah.\"",
          "\"Kedua tanganmu bekerja sama dengan sangat teliti dan tekun!\""
      ],
      "skills": [
          "motorik-halus",
          "koordinasi-mata-tangan",
          "kesabaran"
      ],
      "ifNotInterested": [
          "Perbesar ukuran lubang pada kardus agar tali lebih mudah lolos.",
          "Gunakan tali yang warnanya sangat kontras dengan warna kardus.",
          "Cukup minta anak menarik tali yang sudah dimasukkan sebagian oleh Bunda."
      ],
      "variation": "Buat lubang membentuk pola huruf awal nama anak di atas kardus."
  },
  {
      "id": "meremas-dan-membentuk-adonan-angka",
      "title": "Membentuk Angka dengan Adonan Rumahan",
      "ageBuckets": [
          "36-48",
          "48-60"
      ],
      "durationMin": 20,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "tepung",
          "air"
      ],
      "prep": "minimal",
      "steps": [
          "Campurkan tepung terigu, sedikit air, dan setetes minyak goreng hingga kalis tidak lengket.",
          "Ajak anak menggulung adonan menjadi bentuk tali panjang silinder di atas meja.",
          "Bentuk gulungan adonan menjadi angka 1 (garis lurus) atau angka 0 (lingkaran bulat).",
          "Raba bentuk angka adonan tersebut sambil menyebutkan namanya bersama-sama."
      ],
      "parentScript": [
          "\"Gulung adonannya maju mundur dengan kedua telapak tanganmu: srrk... srrk!\"",
          "\"Lihat sekarang menjadi ular panjang yang lentur.\"",
          "\"Ayo kita tekuk menjadi angka satu yang tegak berdiri!\"",
          "\"Hebat, sekarang jarimu meraba garis lurus angka satu dari atas ke bawah.\""
      ],
      "skills": [
          "motorik-halus",
          "konsep-angka",
          "sensorik"
      ],
      "ifNotInterested": [
          "Biarkan anak membentuk benda kesukaannya seperti bola atau cacing terlebih dahulu.",
          "Cukup potong-potong adonan menggunakan sendok plastik menjadi bagian kecil.",
          "Sembunyikan koin di dalam adonan untuk dicongkel keluar."
      ],
      "variation": "Buat bola-bola kecil adonan sejumlah angka yang sedang dibentuk (misal: 2 bola untuk angka 2)."
  },
  {
      "id": "tebak-hewan-lewat-gerak-tubuh",
      "title": "Tebak Gerak Tubuh Hewan Ciptaan Tuhan",
      "ageBuckets": [
          "36-48",
          "48-60"
      ],
      "durationMin": 15,
      "energy": "active",
      "location": "indoor",
      "materials": [],
      "prep": "none",
      "steps": [
          "Bunda memperagakan gerakan hewan tanpa mengeluarkan suara (misal: mengelus kumis dan mencakar lembut seperti kucing).",
          "Minta anak menebak nama hewan yang sedang diperagakan.",
          "Setelah berhasil ditebak, giliran anak yang memperagakan hewan pilihannya untuk ditebak Bunda.",
          "Diskusikan keunikan cara bergerak tiap hewan ciptaan Tuhan yang luar biasa."
      ],
      "parentScript": [
          "\"Coba tebak Bunda sedang menjadi apa? Tanganku berenang mengepak di dada, bibirku maju mundur.\"",
          "\"Betul sekali, ikan yang berenang lincah di air jernih!\"",
          "\"Sekarang giliranmu, peragakan satu hewan rahasia tanpa bicara ya.\"",
          "\"Masya Allah, gerakanmu ekspresif sekali, Bunda langsung tahu itu kelinci melompat!\""
      ],
      "skills": [
          "bahasa",
          "imajinasi",
          "motorik-kasar"
      ],
      "ifNotInterested": [
          "Peragakan gerakan sambil mengeluarkan suara khas hewannya untuk mempermudah tebakan.",
          "Pilih hewan rumahan yang paling akrab seperti ayam atau kucing.",
          "Buka buku bergambar hewan dan tirukan bersama gerakan gambar tersebut."
      ],
      "variation": "Tantang anak memperagakan hewan yang terbang di langit vs hewan yang berenang di laut."
  },
  {
      "id": "membuat-jalur-mobil-dari-buku",
      "title": "Jalan Tol Kota Buku dan Balok",
      "ageBuckets": [
          "36-48",
          "48-60"
      ],
      "durationMin": 20,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "buku",
          "mainan"
      ],
      "prep": "minimal",
      "steps": [
          "Jajarkan beberapa buku cerita tebal di atas karpet membentuk lintasan jalan panjang lurus dan berbelok.",
          "Letakkan mobil-mobilan kecil atau boneka di ujung lintasan jalan buku.",
          "Ajak anak mengendarai mobil menyusuri jalanan buku tanpa keluar dari jalur batas.",
          "Buat jembatan layang sederhana dengan menumpuk dua balok dan meletakkan satu buku di atasnya."
      ],
      "parentScript": [
          "\"Kita bangun jalan raya yang lebar untuk mobil-mobilan kesayanganmu.\"",
          "\"Jalankan mobilnya menyusuri jalan buku: ngenggg... tin tin!\"",
          "\"Awas ada tikungan tajam, kurangi kecepatan dan belok perlahan.\"",
          "\"Mobilmu melintas di atas jembatan layang dengan sangat aman dan lancar!\""
      ],
      "skills": [
          "spasial",
          "kreativitas",
          "perencanaan-gerak"
      ],
      "ifNotInterested": [
          "Biarkan anak cukup membuka buku dan memarkir mobil di atas halaman bergambar.",
          "Ganti mobil-mobilan dengan boneka hewan yang berjalan santai di jalanan buku.",
          "Bunda yang menjalankan mobil dan anak yang mengatur posisi bukunya."
      ],
      "variation": "Tambahkan rambu lalu lintas dari kertas kecil (warna merah untuk berhenti, hijau untuk jalan)."
  },
  {
      "id": "sortir-sendok-garpu-keluarga",
      "title": "Memilah Sendok dan Garpu Makan",
      "ageBuckets": [
          "36-48",
          "48-60"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "sendok",
          "wadah"
      ],
      "prep": "minimal",
      "steps": [
          "Kumpulkan sendok makan dan sendok kecil bersih ke dalam satu wadah.",
          "Sediakan dua sekat wadah atau dua piring di atas meja makan.",
          "Tunjukkan perbedaan bentuknya: sendok besar untuk makan nasi, sendok kecil untuk mengaduk madu.",
          "Ajak anak memilah dan meletakkan sendok sesuai kelompok ukurannya dengan tertib."
      ],
      "parentScript": [
          "\"Bantu Bunda merapikan perlengkapan makan keluarga kita yuk.\"",
          "\"Pegang sendok ini, ukurannya besar atau kecil ya?\"",
          "\"Satukan sendok besar di mangkuk kanan, dan sendok kecil di mangkuk kiri.\"",
          "\"Alhamdulillah, meja makan kita jadi rapi dan siap dipakai berkat bantuanmu!\""
      ],
      "skills": [
          "kognitif",
          "klasifikasi",
          "kemandirian"
      ],
      "ifNotInterested": [
          "Mulai dengan 2 sendok besar dan 2 sendok kecil saja.",
          "Gunakan sendok plastik warna-warni anak terlebih dahulu.",
          "Jadikan kegiatan ini bagian dari menyajikan camilan sore keluarga."
      ],
      "variation": "Tambahkan garpu anak tumpul ke dalam wadah untuk klasifikasi tiga kategori berbeda."
  },
  {
      "id": "meniru-ketukan-pola-tepuk-tangan",
      "title": "Sambung Ketukan Pola Rahasia",
      "ageBuckets": [
          "36-48",
          "48-60"
      ],
      "durationMin": 10,
      "energy": "active",
      "location": "indoor",
      "materials": [],
      "prep": "none",
      "steps": [
          "Duduk santai berhadapan dengan si kecil di atas karpet.",
          "Bunda menepuk tangan dengan pola berirama pendek: tepuk-tepuk... diam... tepuk!",
          "Minta si kecil menyimak bunyinya dengan teliti tanpa bersuara.",
          "Ajak si kecil menirukan pola tepukan yang persis sama segera setelah Bunda selesai."
      ],
      "parentScript": [
          "\"Pasang telingamu, ini kode rahasia tepukan Bunda: satu dua... jeda... tiga!\"",
          "\"Sekarang giliranmu membalas kodenya dengan tepat ya.\"",
          "\"Wah tepat sekali, ketukan tanganmu seirama dan kompak!\"",
          "\"Ayo sekarang kamu yang ciptakan kode tepukan baru untuk Bunda tiru.\""
      ],
      "skills": [
          "auditori",
          "ritme",
          "daya-ingat"
      ],
      "ifNotInterested": [
          "Gunakan pola yang sangat sederhana: dua tepukan cepat saja.",
          "Tepukkan tangan ke paha atau tepukkan dua balok untuk bunyi yang lebih berbobot.",
          "Lakukan sambil menyanyikan sebaris lirik lagu anak kesukaannya."
      ],
      "variation": "Tingkatkan tantangan dengan menambahkan hentakan kaki pelan ke dalam pola tepukan."
  },
  {
      "id": "membuat-kemah-sarang-selimut",
      "title": "Rumah Tenda Rahasia di Bawah Meja",
      "ageBuckets": [
          "36-48",
          "48-60"
      ],
      "durationMin": 20,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "kain",
          "bantal"
      ],
      "prep": "minimal",
      "steps": [
          "Bentangkan selimut besar atau kain sprei bersih menutupi meja makan hingga menjuntai ke lantai.",
          "Tata bantal empuk dan buku cerita di bagian dalam kolong meja sebagai sarang yang nyaman.",
          "Ajak anak merangkak masuk ke dalam tenda rahasia yang sejuk dan teduh.",
          "Duduk bersama di dalam tenda sambil bercengkerama atau membaca cerita dengan suara berbisik."
      ],
      "parentScript": [
          "\"Selamat datang di tenda petualang cilik kita yang sejuk dan nyaman!\"",
          "\"Masuk lewat pintu kain ini, rasakan suasana tenang di dalam sarang rahasia.\"",
          "\"Tuhan menciptakan rasa aman dan kehangatan saat kita berkumpul bersama keluarga.\"",
          "\"Mari kita baca buku cerita di sini bersama boneka kesayanganmu.\""
      ],
      "skills": [
          "spasial",
          "kreativitas",
          "bonding-keluarga"
      ],
      "ifNotInterested": [
          "Buka sebagian tirai kain agar cahaya luar tetap masuk dengan terang.",
          "Bawa mainan lampu senter kecil ke dalam tenda untuk efek cahaya yang magis.",
          "Biarkan anak keluar masuk tenda dengan bebas tanpa dipaksa berdiam lama."
      ],
      "variation": "Ajak anak menyajikan camilan sehat di piring kecil di dalam tenda seperti piknik keluarga."
  },
  {
      "id": "menggambar-ekspresi-wajah-perasaan",
      "title": "Menggambar Wajah Senang dan Tenang",
      "ageBuckets": [
          "36-48",
          "48-60"
      ],
      "durationMin": 15,
      "energy": "calm",
      "location": "indoor",
      "materials": [
          "kertas"
      ],
      "prep": "minimal",
      "steps": [
          "Gambar dua lingkaran kosong besar di selembar kertas bekas.",
          "Ajak anak melihat cermin dan tersenyum lebar: amati bagaimana bibir melengkung ke atas.",
          "Gambarkan mata berbinar dan garis lengkung senyum di lingkaran pertama (wajah senang).",
          "Diskusikan hal-hal menyenangkan yang membuat hati bersyukur hari ini."
      ],
      "parentScript": [
          "\"Lihat senyuman manis di cermin, matamu berbinar dan bibirmu tersenyum riang!\"",
          "\"Ayo kita gambar garis lengkung ke atas di wajah ini: senyum bahagia!\"",
          "\"Apa yang membuat hatimu merasa senang dan bersyukur hari ini?\"",
          "\"Bunda senang sekali melihat wajahmu yang penuh keceriaan dan kedamaian.\""
      ],
      "skills": [
          "sosial-emosional",
          "regulasi-emosi",
          "kreativitas"
      ],
      "ifNotInterested": [
          "Cukup tirukan ekspresi wajah di cermin tanpa harus menggambar di kertas.",
          "Bunda yang menggambar dan anak yang memberi nama perasaan untuk gambar tersebut.",
          "Gunakan stiker ekspresi wajah untuk ditempel di kertas."
      ],
      "variation": "Gambarkan lingkaran kedua dengan ekspresi tenang siap tidur (mata terpejam lembut dan nafas teratur)."
  },
  {
      "id": "lari-zig-zag-lintas-botol",
      "title": "Lari Zig-zag Menghindari Rintangan Botol",
      "ageBuckets": [
          "36-48",
          "48-60"
      ],
      "durationMin": 15,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "botol"
      ],
      "prep": "minimal",
      "steps": [
          "Tata 4 botol plastik kosong berjejer lurus di lantai dengan jarak satu meter antar botol.",
          "Tunjukkan cara berlari meliuk-liuk ke kanan dan ke kiri mengitari botol tanpa menyenggolnya.",
          "Ajak anak berlari zig-zag dari botol pertama hingga botol terakhir dengan lincah.",
          "Beri tos hangat di garis finis dan ulangi dengan arah kembali ke titik start."
      ],
      "parentScript": [
          "\"Ayo kita meliuk lincah seperti ikan berenang di antara karang!\"",
          "\"Belok ke kanan botol satu, lalu meliuk ke kiri botol dua: wuuush!\"",
          "\"Jaga kakimu tetap seimbang dan jangan sampai menyenggol botol ya.\"",
          "\"Hebat sekali, kelincahan dan koordinasi kakimu semakin luar biasa!\""
      ],
      "skills": [
          "motorik-kasar",
          "kelincahan",
          "keseimbangan"
      ],
      "ifNotInterested": [
          "Kurangi jumlah rintangan menjadi 2 botol saja dengan jarak lebih renggang.",
          "Lakukan dengan berjalan santai terlebih dahulu sebelum berlari.",
          "Ganti botol dengan bantal empuk agar anak merasa lebih bebas."
      ],
      "variation": "Tantang anak membawa bola kecil di tangannya saat berlari zig-zag melintasi botol."
  },
  {
      "id": "meremas-spons-warna-mencampur",
      "title": "Eksplorasi Percampuran Warna Air Spons",
      "ageBuckets": [
          "36-48",
          "48-60"
      ],
      "durationMin": 20,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "air",
          "spons",
          "gelas"
      ],
      "prep": "minimal",
      "steps": [
          "Siapkan dua gelas plastik: gelas satu diberi sedikit air merah, gelas dua diberi air kuning.",
          "Celupkan spons bersih ke gelas air merah, lalu peras airnya ke dalam mangkuk putih bening.",
          "Celupkan spons kedua ke gelas air kuning, lalu peras ke mangkuk yang sama.",
          "Amati bersama dengan takjub bagaimana percampuran merah dan kuning berubah menjadi warna oranye segar."
      ],
      "parentScript": [
          "\"Lihat tetesan air merah bertemu dengan tetesan air kuning di dalam mangkuk.\"",
          "\"Aduk perlahan... simsalabim! Berubah menjadi warna apa sekarang?\"",
          "\"Betul sekali, warna oranye cerah seperti buah jeruk manis!\"",
          "\"Segala puji bagi Tuhan yang menciptakan warna-warni yang begitu mempesona di dunia kita.\""
      ],
      "skills": [
          "sensorik",
          "sebab-akibat",
          "rasa-syukur"
      ],
      "ifNotInterested": [
          "Biarkan anak bermain air tanpa pewarna dengan mencelup dan meremas spons biasa.",
          "Gunakan cat air di atas kertas basah sebagai ganti wadah air.",
          "Ajak anak meniup busa warna yang terbentuk di atas air."
      ],
      "variation": "Coba campuran warna biru dan kuning untuk melihat kemunculan warna hijau daun yang asri."
  },
  {
      "id": "cerita-bersambung-dua-kalimat",
      "title": "Cerita Dongeng Bersambung Dua Kalimat",
      "ageBuckets": [
          "36-48",
          "48-60"
      ],
      "durationMin": 15,
      "energy": "calm",
      "location": "indoor",
      "materials": [],
      "prep": "none",
      "steps": [
          "Duduk santai berdampingan menjelang waktu istirahat siang atau sore.",
          "Bunda memulai cerita dengan satu kalimat pembuka: \"Pada suatu pagi yang cerah, seekor kelinci kecil melompat ke kebun bunga.\"",
          "Minta si kecil menyambung kalimat berikutnya sesuai imajinasi bebasnya.",
          "Bunda melanjutkan satu kalimat lagi dan biarkan cerita bergulir bergantian dengan riang."
      ],
      "parentScript": [
          "\"Di kebun bunga, kelinci itu melihat sesuatu yang berkilau. Kira-kira dia melihat apa ya?\"",
          "\"Lalu apa yang dilakukan kelinci kecil itu selanjutnya? Ceritakan pada Bunda.\"",
          "\"Wah ceritamu seru sekali, kelincinya menemukan buah apel yang ranum dan manis!\"",
          "\"Imajinasi dan kosakatamu bertambah kaya setiap hari, Bunda bangga mendengarnya.\""
      ],
      "skills": [
          "bahasa",
          "imajinasi",
          "sosial-emosional"
      ],
      "ifNotInterested": [
          "Gunakan boneka tangan untuk memandu alur cerita.",
          "Beri dua pilihan alur cerita agar anak lebih mudah memilih arah kelanjutan cerita.",
          "Buka buku bergambar dan ceritakan gambar yang ada di halaman tersebut secara bebas."
      ],
      "variation": "Sematkan pesan kebaikan dalam akhir cerita seperti saling berbagi dan bersyukur atas rezeki."
  },
  {
      "id": "gunting-rambut-kertas-spiral",
      "title": "Salon Pangkas Rambut Kertas",
      "ageBuckets": [
          "48-60"
      ],
      "durationMin": 20,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "kertas"
      ],
      "prep": "minimal",
      "steps": [
          "Gambar wajah tersenyum di bagian bawah gulungan kertas atau gelas kertas bekas.",
          "Gunting bagian atas kertas menjadi strip-strip panjang terurai menyerupai helai rambut.",
          "Berikan gunting tumpul anak kepada si kecil sebagai penata rambut profesional.",
          "Ajak anak memotong helai rambut kertas menjadi rapi, baik potongan lurus maupun miring."
      ],
      "parentScript": [
          "\"Selamat datang di salon rambut anak pintar! Pelanggan kita butuh pangkas rambut yang rapi.\"",
          "\"Pegang helai rambut dengan tangan kiri, dan gunakan gunting dengan tangan kananmu.\"",
          "\"Potong satu per satu dengan hati-hati: krek... krek!\"",
          "\"Gaya rambut buatannya sangat keren dan jari-jarimu semakin terampil mengendalikan gunting!\""
      ],
      "skills": [
          "motorik-halus",
          "koordinasi-bilateral",
          "pretend-play"
      ],
      "ifNotInterested": [
          "Ajak anak meremas helai rambut kertas menjadi ikal sebelum dipotong.",
          "Beri warna pada rambut kertas menggunakan krayon warna-warni.",
          "Bunda yang memegang kertas dan anak yang bertugas memotong satu kali potongan."
      ],
      "variation": "Buat garis putus-putus di helai rambut kertas untuk panduan memotong dengan pola tertentu."
  },
  {
      "id": "merangkai-pola-ronce-abab",
      "title": "Meronce Pola Teratur Selang-Seling",
      "ageBuckets": [
          "48-60"
      ],
      "durationMin": 20,
      "energy": "calm",
      "location": "indoor",
      "materials": [
          "sedotan",
          "tali"
      ],
      "prep": "minimal",
      "steps": [
          "Siapkan potongan sedotan kertas dalam dua warna kontras (misal: biru dan putih).",
          "Ikat simpul di ujung tali sepatu bersih sebagai penahan manik ronce.",
          "Bimbing anak memasukkan sedotan dengan pola ketat A-B-A-B: biru, putih, biru, putih.",
          "Ajak anak mengecek kembali urutan ronce apakah polanya sudah teratur konsisten."
      ],
      "parentScript": [
          "\"Misi kita membuat kalung berpola: satu biru, satu putih, lalu satu biru lagi.\"",
          "\"Setelah biru ini, warna apa yang harus kita pasang berikutnya?\"",
          "\"Tepat sekali, warna putih! Susunan warnanya rapi berirama.\"",
          "\"Ketelitian dan kesabaranmu menyelesaikan pola ini sungguh luar biasa!\""
      ],
      "skills": [
          "kognitif",
          "konsep-angka",
          "motorik-halus",
          "konsentrasi"
      ],
      "ifNotInterested": [
          "Biarkan anak meronce bebas tanpa aturan pola terlebih dahulu.",
          "Kurangi jumlah ronce menjadi hanya 4-6 butir untuk dijadikan gelang.",
          "Gunakan manik-manik kardus yang berlubang lebih lebar."
      ],
      "variation": "Tingkatkan pola menjadi A-A-B-B (dua biru, dua putih) untuk variasi tantangan logika."
  },
  {
      "id": "lompat-tali-karet-kaki-satu",
      "title": "Latihan Melompati Garis Karet Rendah",
      "ageBuckets": [
          "48-60"
      ],
      "durationMin": 15,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "tali"
      ],
      "prep": "minimal",
      "steps": [
          "Rentangkan seutas tali kain atau karet elastis setinggi mata kaki di antara dua kaki meja yang berat.",
          "Ajak anak berdiri di depan tali dengan posisi lutut sedikit ditekuk.",
          "Contohkan melompati tali dengan ayunan lengan bersamaan dan mendarat lembut di sisi seberang.",
          "Latih mendarat dengan ujung telapak kaki terlebih dahulu untuk meredam benturan."
      ],
      "parentScript": [
          "\"Tekuk lututmu sedikit, ayunkan tangan ke depan, lalu tolak lantai: lompat!\"",
          "\"Mendarat lembut seperti kucing tanpa bersuara keras: hap!\"",
          "\"Kaki kirimu dan kaki kananmu menolak lantai dengan tenaga yang kuat.\"",
          "\"Alhamdulillah, tubuhmu begitu lincah dan berani melompati rintangan!\""
      ],
      "skills": [
          "motorik-kasar",
          "koordinasi-kaki",
          "keberanian"
      ],
      "ifNotInterested": [
          "Letakkan tali tepat menempel di lantai tanpa ketinggian.",
          "Pegang kedua tangan anak saat ia melompat.",
          "Ubah gerakan menjadi melangkah besar melangkahi tali."
      ],
      "variation": "Tantang anak melompat ke samping melintasi garis tali bolak-balik sebanyak 3 kali."
  },
  {
      "id": "menebak-kata-lewat-gerak-bibir",
      "title": "Membaca Gerak Bibir Kata Rahasia",
      "ageBuckets": [
          "48-60"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "indoor",
      "materials": [],
      "prep": "none",
      "steps": [
          "Duduk berhadapan pada jarak satu meter dan pastikan wajah terkena cahaya dengan jelas.",
          "Bunda mengucapkan satu kata sederhana tanpa mengeluarkan suara sama sekali (hanya gerakan bibir yang jelas, misal: \"BO - LA\").",
          "Minta anak memperhatikan bentuk mulut dan bibir Bunda dengan konsentrasi tinggi.",
          "Biarkan anak menebak kata rahasia tersebut, lalu ulangi dengan kata lain secara bergantian."
      ],
      "parentScript": [
          "\"Fokuskan pandanganmu ke bibir Bunda ya, tidak ada suara yang keluar.\"",
          "\"Perhatikan bentuknya: membulat, lalu terbuka lebar... kata apakah itu?\"",
          "\"Betul sekali: BOLA! Pandangan matamu sangat teliti menangkap gerak bibir.\"",
          "\"Sekarang giliranmu membisikkan kata rahasia lewat bentuk bibirmu untuk Bunda!\""
      ],
      "skills": [
          "visual-fokus",
          "bahasa",
          "daya-ingat"
      ],
      "ifNotInterested": [
          "Keluarkan suara berbisik sangat pelan sebagai bantuan petunjuk suara.",
          "Gunakan kata yang merujuk pada benda yang sedang dipegang di tangan.",
          "Mulailah dengan nama anak sendiri yang sudah sangat akrab di telinganya."
      ],
      "variation": "Gunakan kata-kata ekspresi emosi seperti \"SENANG\", \"SAYANG\", atau \"TERIMA KASIH\"."
  },
  {
      "id": "labirin-kelereng-sedotan-lantai",
      "title": "Merancang Jalur Labirin Sedotan di Meja",
      "ageBuckets": [
          "48-60"
      ],
      "durationMin": 20,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "kardus",
          "selotip kertas",
          "bola"
      ],
      "prep": "minimal",
      "steps": [
          "Tempelkan potongan sedotan atau selotip kertas di atas nampan membentuk jalur jalan berbelok.",
          "Buat satu pintu masuk bertuliskan 'Mulai' dan satu pintu keluar bertuliskan 'Selesai'.",
          "Letakkan sebuah kelereng atau bola kertas kecil di pintu masuk.",
          "Ajak anak meniup bola atau mendorongnya menggunakan jari telunjuk menyusuri labirin sampai finis."
      ],
      "parentScript": [
          "\"Ini arsitek cilik kita yang merancang jalur labirin berkelok-kelok!\"",
          "\"Arahkan bolanya menyusuri lorong, jangan sampai menabrak dinding sedotan ya.\"",
          "\"Belok ke kiri, lalu lurus menyusuri jalan panjang menuju pintu keluar.\"",
          "\"Alhamdulillah, bola berhasil keluar dari labirin dengan pemikiran yang cerdas!\""
      ],
      "skills": [
          "pemecahan-masalah",
          "motorik-halus",
          "spasial"
      ],
      "ifNotInterested": [
          "Buat jalur labirin yang sangat lurus tanpa tikungan buntu.",
          "Miringkan nampan bersama-sama daripada mendorong menggunakan jari.",
          "Jadikan mobil mainan kecil sebagai pengganti bola untuk melintasi jalan sedotan."
      ],
      "variation": "Ajak anak menentukan sendiri di mana pintu masuk dan pintu keluar yang diinginkannya."
  },
  {
      "id": "membuat-jam-dinding-kardus",
      "title": "Merakit Jarum Jam Kardus Berputar",
      "ageBuckets": [
          "48-60"
      ],
      "durationMin": 20,
      "energy": "calm",
      "location": "indoor",
      "materials": [
          "kardus"
      ],
      "prep": "minimal",
      "steps": [
          "Potong kardus bekas menjadi lingkaran piring dan buat dua jarum jam (panjang dan pendek).",
          "Tuliskan angka 12 di atas, 6 di bawah, 3 di kanan, dan 9 di kiri dengan spidol jelas.",
          "Sematkan jarum jam di bagian tengah menggunakan klip kertas atau kancing agar bisa diputar.",
          "Ajak anak memutar jarum jam menunjukkan waktu sarapan pagi atau waktu tidur malam."
      ],
      "parentScript": [
          "\"Lihat, angka 12 ada di puncak atas, dan angka 6 ada di bagian bawah jam.\"",
          "\"Jarum pendek menunjukkan jam, dan jarum panjang menunjukkan menit.\"",
          "\"Putar jarumnya ke angka 7: saatnya bersiap mandi pagi yang segar!\"",
          "\"Waktu adalah nikmat berharga dari Tuhan yang kita isi dengan kebaikan setiap hari.\""
      ],
      "skills": [
          "kognitif",
          "konsep-angka",
          "kemandirian"
      ],
      "ifNotInterested": [
          "Cukup tuliskan 4 angka utama (12, 3, 6, 9) terlebih dahulu.",
          "Biarkan anak menghias bagian dalam jam dengan gambar matahari dan bulan.",
          "Gunakan jam kardus ini untuk bermain peran dokter yang membuat jadwal periksa."
      ],
      "variation": "Putar jarum jam ke waktu salat atau waktu berkumpul keluarga di petang hari."
  },
  {
      "id": "melukis-simetri-kertas-lipat",
      "title": "Kupu-Kupu Lipat Warna Simetri",
      "ageBuckets": [
          "48-60"
      ],
      "durationMin": 20,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "kertas"
      ],
      "prep": "minimal",
      "steps": [
          "Lipat selembar kertas putih menjadi dua bagian sama besar lalu buka kembali lipatannya.",
          "Teteskan beberapa titik pewarna makanan atau cat air kental hanya di satu sisi kertas.",
          "Lipat kertas kembali dan minta anak menekan serta mengusap permukaannya dengan lembut.",
          "Buka lipatan kertas secara perlahan dan saksikan pola simetri sayap kupu-kupu yang memukau."
      ],
      "parentScript": [
          "\"Teteskan warna merah dan kuning di sebelah garis lipatan ini ya.\"",
          "\"Tutup kertasnya, lalu usap permukaannya dengan kedua telapak tanganmu: tekan pelan.\"",
          "\"Buka lipatannya bersama-sama... satu, dua, tiga: Masya Allah indahnya!\"",
          "\"Kedua sayapnya kembar dan seimbang persis seperti sayap kupu-kupu ciptaan Tuhan!\""
      ],
      "skills": [
          "kognitif",
          "kreativitas",
          "rasa-syukur"
      ],
      "ifNotInterested": [
          "Bunda yang meneteskan warna dan biarkan anak yang bertugas membuka kertas lipatannya.",
          "Gunakan hanya satu warna favorit anak agar proses lebih sederhana.",
          "Gambar tubuh kupu-kupu di garis tengah setelah kertas dibuka untuk melengkapi lukisan."
      ],
      "variation": "Ajak anak menceritakan bentuk apa yang ia lihat dari pola abstrak hasil lipatan kertas tersebut."
  },
  {
      "id": "menghitung-langkah-dari-pintu-ke-sofa",
      "title": "Menghitung Jumlah Langkah Kaki di Rumah",
      "ageBuckets": [
          "48-60"
      ],
      "durationMin": 15,
      "energy": "active",
      "location": "indoor",
      "materials": [],
      "prep": "none",
      "steps": [
          "Tentukan titik start di depan pintu kamar dan titik finis di depan sofa ruang tengah.",
          "Minta anak memperkirakan terlebih dahulu: \"Kira-kira butuh berapa langkah kaki untuk sampai ke sofa?\"",
          "Ajak anak berjalan melangkah wajar tanpa alas kaki sambil menghitung setiap langkah dengan lantang: 1, 2, 3...",
          "Bandingkan hasil hitungan langkah anak dengan langkah kaki Bunda yang lebih panjang."
      ],
      "parentScript": [
          "\"Coba tebak, butuh berapa langkah kaki mungilmu dari pintu ini sampai ke sofa?\"",
          "\"Ayo kita buktikan sambil melangkah: satu, dua, tiga, empat, lima... sepuluh!\"",
          "\"Ternyata tepat 10 langkah kaki! Tebakanmu tadi sangat mendekati.\"",
          "\"Sekarang lihat langkah Bunda, kakinya lebih panjang jadi hanya butuh 6 langkah.\""
      ],
      "skills": [
          "konsep-angka",
          "perbandingan",
          "motorik-kasar"
      ],
      "ifNotInterested": [
          "Hitung langkah dengan gaya berjalan jinjit atau melangkah mundur.",
          "Hitung jarak yang lebih pendek seperti dari meja ke kursi.",
          "Bawa boneka kesayangan saat melangkah dan hitung langkah boneka bersama."
      ],
      "variation": "Tantang anak melangkah dengan langkah raksasa (lebar) dan hitung perbedaannya dengan langkah semut (kecil)."
  },
  {
      "id": "jalan-membawa-buku-di-atas-kepala",
      "title": "Berjalan Tegap Membawa Buku di Kepala",
      "ageBuckets": [
          "48-60"
      ],
      "durationMin": 15,
      "energy": "calm",
      "location": "indoor",
      "materials": [
          "buku"
      ],
      "prep": "minimal",
      "steps": [
          "Pilih satu buku bersampul tipis dan ringan yang tidak licin.",
          "Letakkan buku tepat di atas ubun-ubun kepala si kecil yang berdiri tegak.",
          "Ajak anak memandang lurus ke depan, menegakkan punggung, dan merentangkan kedua tangan.",
          "Minta anak melangkah 5 langkah perlahan menjaga buku tetap seimbang di kepalanya tanpa jatuh."
      ],
      "parentScript": [
          "\"Tegakkan punggungmu, pandang lurus ke depan seperti kapten kapal yang gagah.\"",
          "\"Letakkan buku ringan ini di atas kepala. Rasakan titik seimbangnya.\"",
          "\"Langkahkan kakimu satu... dua... perlahan dan anggun sekali.\"",
          "\"Hebat, bukunya tetap diam tenang di atas kepalamu tanpa terjatuh!\""
      ],
      "skills": [
          "keseimbangan",
          "daya-fokus",
          "kesadaran-tubuh"
      ],
      "ifNotInterested": [
          "Ganti buku dengan spons cuci piring yang empuk dan lebih mudah seimbang.",
          "Duduk di kursi dengan buku di kepala sebelum mulai berjalan melangkah.",
          "Bunda ikut menaruh buku di kepala untuk berjalan bersama-sama."
      ],
      "variation": "Tantang anak berputar di tempat satu putaran penuh sambil mempertahankan buku di kepala."
  },
  {
      "id": "tangkap-lempar-bola-dua-tangan",
      "title": "Lempar Tangkap Bola Jarak Dua Meter",
      "ageBuckets": [
          "48-60"
      ],
      "durationMin": 15,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "bola"
      ],
      "prep": "minimal",
      "steps": [
          "Berdiri berhadapan dengan si kecil di ruangan yang aman berjarak sekitar 1,5 hingga 2 meter.",
          "Gunakan bola karet atau bola plastik berukuran sedang yang mudah digenggam dua tangan.",
          "Lempar bola secara melambung lembut tepat mengarah ke dada anak.",
          "Bimbing anak menyiapkan kedua tangannya terbuka membentuk mangkuk untuk menyambut dan mendekap bola."
      ],
      "parentScript": [
          "\"Buka kedua tanganmu di depan dada, siap menyambut bola datang.\"",
          "\"Fokuskan pandanganmu pada bola yang melambung: tangkap!\"",
          "\"Bagus sekali dekapannya! Sekarang lempar kembali ke dada Bunda dengan kedua tanganmu.\"",
          "\"Koordinasi mata dan tanganmu semakin cepat dan tangkas!\""
      ],
      "skills": [
          "motorik-kasar",
          "koordinasi-mata-tangan",
          "kelincahan"
      ],
      "ifNotInterested": [
          "Dekatkan jarak lemparan menjadi hanya satu langkah.",
          "Gunakan bola spons atau balon yang melayang lebih lambat di udara.",
          "Gelindingkan bola di lantai terlebih dahulu sebelum melempar di udara."
      ],
      "variation": "Hitung berapa kali lempar-tangkap berturut-turut yang berhasil dilakukan tanpa bola terjatuh."
  },
  {
      "id": "origami-perahu-lipat-sederhana",
      "title": "Melipat Perahu Kertas Tiga Langkah",
      "ageBuckets": [
          "48-60"
      ],
      "durationMin": 20,
      "energy": "calm",
      "location": "indoor",
      "materials": [
          "kertas"
      ],
      "prep": "minimal",
      "steps": [
          "Gunakan selembar kertas persegi panjang (seperti kertas HVS bekas bersih).",
          "Lipat dua secara mendatar, lalu lipat kedua sudut atas ke tengah membentuk segitiga atap.",
          "Lipat tepi bawah kertas ke atas di kedua sisinya untuk membentuk perahu layar sederhana.",
          "Biarkan anak menghias lambung perahu buatannya dengan gambar bendera atau nama perahu."
      ],
      "parentScript": [
          "\"Pegang kertasnya dengan kedua tangan, ratakan lipatan pertama: setrika lembut.\"",
          "\"Lipat sudut kanan dan sudut kiri bertemu di tengah seperti atap rumah.\"",
          "\"Tekuk bagian bawahnya ke atas... dan buka bagian dalamnya: taraaa!\"",
          "\"Perahu kertas buatan tanganmu sudah siap berlayar menembus samudra luas!\""
      ],
      "skills": [
          "motorik-halus",
          "spasial",
          "ketelitian"
      ],
      "ifNotInterested": [
          "Bunda yang melipat dan biarkan anak yang menekan lipatan akhir serta mewarnai perahu.",
          "Mulai dengan melipat topi sederhana dari koran bekas.",
          "Langsung uji perahu kertas di baskom air agar anak termotivasi melihat fungsinya."
      ],
      "variation": "Ajak anak melipat kertas menjadi bentuk kipas tangan berlipit-lipit."
  },
  {
      "id": "klasifikasi-daun-bentuk-tulang",
      "title": "Mengamati Tulang Daun Ciptaan Tuhan",
      "ageBuckets": [
          "48-60"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "outdoor",
      "materials": [
          "daun"
      ],
      "prep": "none",
      "steps": [
          "Petik beberapa helai daun yang gugur di halaman: daun menyirip (seperti mangga/jambu) dan daun sejajar (seperti rumput/pandan).",
          "Balikkan daun dan amati garis-garis tulang daun yang menonjol di sisi belakangnya.",
          "Jelaskan bahwa tulang daun adalah jalan air yang mengalirkan rezeki dari akar ke seluruh daun.",
          "Ajak anak mengelompokkan daun berdasarkan pola tulangnya: yang menyirip vs yang lurus sejajar."
      ],
      "parentScript": [
          "\"Raba garis-garis di belakang daun ini, ada tulang daun yang kuat menopangnya.\"",
          "\"Lihat daun mangga ini, tulangnya tersusun rapi seperti duri ikan yang menyirip indah.\"",
          "\"Dan daun pandan ini memiliki garis-garis lurus sejajar dari pangkal sampai ujung.\"",
          "\"Masya Allah, begitu teliti dan sempurnanya rancangan Tuhan pada sehelai daun kecil ini!\""
      ],
      "skills": [
          "kognitif",
          "sains-awal",
          "rasa-syukur"
      ],
      "ifNotInterested": [
          "Cukup buat jiplakan tulang daun dengan menggosok krayon di atas kertas beralas daun.",
          "Fokus pada mencium aroma harum daun pandan segar.",
          "Jadikan daun sebagai mahkota penjelajah di kepala."
      ],
      "variation": "Gunakan kaca pembesar jika ada untuk melihat pori-pori halus daun lebih dekat."
  },
  {
      "id": "wawancara-reporter-cilik",
      "title": "Reporter Cilik Mewawancarai Anggota Keluarga",
      "ageBuckets": [
          "48-60"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "sendok"
      ],
      "prep": "none",
      "steps": [
          "Berikan sendok makan atau tabung kardus bekas kepada anak sebagai mikrofon reporter.",
          "Ajak anak menyusun satu pertanyaan santun untuk Ayah atau Bunda: \"Apa makanan kesukaan Bunda hari ini?\"",
          "Anak mendekatkan mikrofon ke Bunda untuk mendengarkan jawaban dengan seksama.",
          "Minta reporter cilik merangkum jawaban tersebut dengan bahasanya sendiri yang ceria."
      ],
      "parentScript": [
          "\"Halo pemirsa di rumah! Bersama reporter cilik kita yang cerdas dan percaya diri.\"",
          "\"Pegang mikrofonmu dan tanyakan pada Ayah: Apa kegiatan paling menyenangkan hari ini?\"",
          "\"Dengarkan jawabannya baik-baik ya, lalu sampaikan ke pemirsa: Terima kasih atas ceritanya!\"",
          "\"Suaramu lantang, tutur katamu santun, dan keberanianmu sungguh membanggakan!\""
      ],
      "skills": [
          "bahasa",
          "sosial-emosional",
          "kepercayaan-diri"
      ],
      "ifNotInterested": [
          "Tukar peran: Bunda yang menjadi reporter dan mewawancarai anak tentang mainan favoritnya.",
          "Wawancarai boneka beruang kesayangan anak terlebih dahulu.",
          "Gunakan kacamata mainan agar anak merasa lebih seru memerankan reporter."
      ],
      "variation": "Tanyakan pertanyaan tentang rasa syukur: \"Apa hal paling membahagiakan yang kita syukuri hari ini?\""
  },
  {
      "id": "timbangan-gantung-gantungan-baju",
      "title": "Timbangan Sederhana Gantungan Baju",
      "ageBuckets": [
          "48-60"
      ],
      "durationMin": 20,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "gelas",
          "mainan"
      ],
      "prep": "minimal",
      "steps": [
          "Gantung sebuah gantungan baju baju (hanger) di gagang pintu atau pegangan yang kokoh.",
          "Gantungkan satu kantong plastik kecil di ujung kiri dan satu kantong di ujung kanan hanger.",
          "Masukkan sebuah sendok logam di kantong kiri dan sebuah spons di kantong kanan.",
          "Amati bersama sisi mana yang turun lebih rendah untuk memahami konsep benda yang lebih berat."
      ],
      "parentScript": [
          "\"Lihat timbangan gantungan baju kita, awalnya posisinya seimbang lurus ya.\"",
          "\"Sekarang kita masukkan sendok di kiri dan spons di kanan: wah, sisi kiri turun ke bawah!\"",
          "\"Mengapa sisi kiri turun? Karena sendok logam lebih berat daripada spons yang ringan.\"",
          "\"Ayo coba masukkan dua balok kayu di kanan, apakah timbangannya bisa kembali seimbang?\""
      ],
      "skills": [
          "sains-awal",
          "sebab-akibat",
          "perbandingan"
      ],
      "ifNotInterested": [
          "Biarkan anak menimbang benda menggunakan kedua telapak tangannya langsung.",
          "Gunakan mainan mobil-mobilan kesukaan untuk ditimbang perbandingannya.",
          "Cukup amati ayunan gantungan baju yang bergoyang seperti jungkat-jungkit."
      ],
      "variation": "Tantang anak mencari benda yang beratnya tepat sama sehingga posisi hanger mendatar sempurna."
  },
  {
      "id": "membuat-kartu-ucapan-terima-kasih",
      "title": "Kartu Tanda Sayang untuk Keluarga",
      "ageBuckets": [
          "48-60"
      ],
      "durationMin": 20,
      "energy": "calm",
      "location": "indoor",
      "materials": [
          "kertas"
      ],
      "prep": "minimal",
      "steps": [
          "Lipat selembar kertas tebal menjadi dua membentuk kartu ucapan.",
          "Minta anak menggambar gambar hati, bunga mekar, atau senyuman di sampul depan kartu.",
          "Tanyakan pesan penuh kasih yang ingin disampaikan kepada Ayah, Bunda, atau kakek-nenek.",
          "Tuliskan kata-kata indah yang didiktekan anak di dalam kartu, lalu minta anak menyerahkannya dengan pelukan."
      ],
      "parentScript": [
          "\"Yuk kita buat kartu tanda sayang yang indah untuk Ayah tercinta.\"",
          "\"Warnai gambar bunganya dengan krayon merah dan hijau yang cerah.\"",
          "\"Apa ucapan syukur dan terima kasih yang ingin kamu sampaikan di dalam kartu ini?\"",
          "\"Alhamdulillah, hatimu dipenuhi rasa cinta dan rasa syukur yang begitu indah!\""
      ],
      "skills": [
          "sosial-emosional",
          "empati",
          "bahasa"
      ],
      "ifNotInterested": [
          "Gunakan cap telapak tangan anak dengan sedikit cat air di halaman depan kartu.",
          "Tempelkan stiker lucu sebagai hiasan kartu ucapan.",
          "Buat kartu ucapan untuk boneka kesayangan anak."
      ],
      "variation": "Ajak anak belajar meniru menuliskan huruf awal namanya sendiri di bagian bawah kartu."
  },
  {
      "id": "jalan-mundur-jinjit-di-atas-tali",
      "title": "Berjalan Mundur Mengikuti Garis Tali",
      "ageBuckets": [
          "48-60"
      ],
      "durationMin": 15,
      "energy": "active",
      "location": "indoor",
      "materials": [
          "tali"
      ],
      "prep": "minimal",
      "steps": [
          "Bentangkan tali sepanjang 2 meter lurus di atas karpet lantai.",
          "Minta anak berdiri di ujung tali dengan punggung menghadap ke arah lintasan.",
          "Tunjukkan cara melangkah mundur satu per satu dengan jari kaki merasakan tali tanpa menoleh berlebihan.",
          "Dampingi dari samping untuk memberikan rasa aman dan dorongan rasa percaya diri."
      ],
      "parentScript": [
          "\"Rasakan talinya dengan telapak kakimu yang peka tanpa alas kaki ya.\"",
          "\"Mundurkan kaki kanan satu langkah ke belakang, rasakan tepat di atas tali.\"",
          "\"Lalu susul dengan kaki kiri... perlahan dan rasakan keseimbangan tubuhmu.\"",
          "\"Luar biasa, kewaspadaan gerak dan kepekaan tubuhmu bekerja dengan sangat sempurna!\""
      ],
      "skills": [
          "keseimbangan",
          "kewaspadaan-spasial",
          "motorik-kasar"
      ],
      "ifNotInterested": [
          "Lakukan dengan berjalan maju terlebih dahulu hingga lancar.",
          "Gandeng kedua tangan anak saat ia mencoba melangkah mundur.",
          "Gunakan garis ubin yang lebih lebar sebagai pijakan awal."
      ],
      "variation": "Lakukan sambil membawa cangkir plastik kosong di tangan tanpa terjatuh."
  },
  {
      "id": "menata-meja-makan-lengkap",
      "title": "Menyiapkan Perlengkapan Makan Sendiri",
      "ageBuckets": [
          "48-60"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "piring",
          "sendok",
          "gelas"
      ],
      "prep": "minimal",
      "steps": [
          "Sediakan serbet makan, piring plastik, sendok, dan cangkir minum di atas meja dapur.",
          "Tunjukkan tata letak standar: piring di tengah, sendok di sisi kanan piring, cangkir di kanan atas.",
          "Minta anak menata perlengkapan makan untuk seluruh anggota keluarga di meja makan utama.",
          "Puji kemandirian dan rasa tanggung jawab anak yang sudah tumbuh besar dan siap membantu keluarga."
      ],
      "parentScript": [
          "\"Anak pintar Bunda sekarang sudah siap menjadi tuan rumah cilik penata meja makan!\"",
          "\"Letakkan piring di tengah serbet, lalu sendok di samping kanan piring.\"",
          "\"Cangkir minumnya di sebelah atas sendok ya, tertata rapi seperti di restoran.\"",
          "\"Terima kasih banyak, meja makan kita tampak sangat rapi dan mengundang selera!\""
      ],
      "skills": [
          "kemandirian",
          "tanggung-jawab",
          "spasial"
      ],
      "ifNotInterested": [
          "Cukup tata piring dan sendok untuk diri anak sendiri.",
          "Jadikan tata meja ini bagian dari bermain pesta minum teh boneka.",
          "Bunda yang menata piring dan anak yang membagikan sendoknya."
      ],
      "variation": "Hitung bersama jumlah piring dan sendok: apakah sudah sesuai dengan jumlah orang yang akan makan."
  },
  {
      "id": "menyusun-cerita-bergambar-tiga-kartu",
      "title": "Mengurutkan Tiga Kartu Urutan Cerita",
      "ageBuckets": [
          "48-60"
      ],
      "durationMin": 15,
      "energy": "calm",
      "location": "indoor",
      "materials": [
          "kertas"
      ],
      "prep": "minimal",
      "steps": [
          "Gambar 3 kartu sederhana di kertas bekas: kartu 1 (telur ayam utuh), kartu 2 (telur retak), kartu 3 (anak ayam menetas).",
          "Acak urutan ketiga kartu di hadapan si kecil di atas meja.",
          "Minta anak mengurutkan kartu mulai dari kejadian awal, proses di tengah, hingga hasil akhir.",
          "Ajak anak menceritakan proses menetasnya anak ayam berdasarkan urutan kartu yang disusunnya."
      ],
      "parentScript": [
          "\"Lihat tiga kartu ini, ada telur utuh, telur retak, dan anak ayam yang lucu.\"",
          "\"Mana kejadian yang terjadi paling awal? Betul, telurnya masih utuh dierami induknya.\"",
          "\"Lalu apa yang terjadi setelah itu? Telurnya mulai retak dan anak ayam keluar!\"",
          "\"Masya Allah, kamu memahami urutan waktu dan logika cerita dengan sangat runut!\""
      ],
      "skills": [
          "kognitif",
          "logika-sekuensial",
          "bahasa"
      ],
      "ifNotInterested": [
          "Mulai dengan 2 kartu urutan sederhana (misal: pakaian kotor lalu pakaian bersih).",
          "Ceritakan kisahnya terlebih dahulu sambil menunjuk gambar satu per satu.",
          "Biarkan anak mewarnai gambar di kartu sebelum diurutkan."
      ],
      "variation": "Buat kartu urutan kegiatan harian anak: bangun tidur, mandi segar, lalu sarapan bersama."
  },
  {
      "id": "bermain-koki-mengupas-telur-rebus",
      "title": "Mengupas Telur Rebus untuk Santap Sehat",
      "ageBuckets": [
          "48-60"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "piring"
      ],
      "prep": "minimal",
      "steps": [
          "Sediakan sebuah telur ayam rebus matang yang sudah dingin di atas piring kecil.",
          "Ketukkan perlahan kulit telur ke meja hingga retak halus di seluruh permukaannya.",
          "Bimbing anak menggunakan jempol dan telunjuk untuk mencungkil dan mengelupas cangkang telur sedikit demi sedikit.",
          "Amati permukaan telur putih yang mulus bersih dan siap dinikmati bersama."
      ],
      "parentScript": [
          "\"Ketuk pelan-pelan ke piring sampai cangkangnya retak seperti jaring laba-laba.\"",
          "\"Cungkil selaput putih di bawah cangkangnya, lalu tarik kulitnya mengelupas bersih.\"",
          "\"Jari-jarimu sangat sabar dan lembut, telurnya tetap utuh mulus tanpa rusak!\"",
          "\"Alhamdulillah atas rezeki makanan sehat dan bergizi yang lezat ini.\""
      ],
      "skills": [
          "kemandirian",
          "motorik-halus",
          "kesabaran",
          "rasa-syukur"
      ],
      "ifNotInterested": [
          "Kupas sebagian cangkang terlebih dahulu agar anak tinggal melanjutkan sisanya.",
          "Ajak anak mencuci telur di mangkuk air sebelum dikupas.",
          "Ganti dengan mengupas buah pisang yang kulitnya lebih mudah dibuka."
      ],
      "variation": "Potong telur rebus menjadi dua bagian dan amati kuning telur yang bulat di bagian tengahnya."
  },
  {
      "id": "senam-irama-ketukan-dua-tiga",
      "title": "Senam Gerak Irama Hitungan Berulang",
      "ageBuckets": [
          "48-60"
      ],
      "durationMin": 15,
      "energy": "active",
      "location": "indoor",
      "materials": [],
      "prep": "none",
      "steps": [
          "Berdiri tegak di ruang keluarga dengan pakaian santai yang nyaman.",
          "Ajarkan pola gerak 3 hitungan berulang: hitungan 1 (tepuk paha), hitungan 2 (tepuk tangan), hitungan 3 (angkat tangan ke atas).",
          "Lakukan perlahan bersama-sama mengikuti hitungan suara yang mantap dan teratur.",
          "Tingkatkan kecepatan tempo sedikit demi sedikit sambil menjaga ritme gerakan tetap kompak."
      ],
      "parentScript": [
          "\"Satu tepuk paha, dua tepuk tangan, tiga angkat ke atas langit!\"",
          "\"Ulangi lagi dengan irama gembira: paha... tangan... langit!\"",
          "\"Tubuhmu bergerak berirama dan konsentrasimu sangat tajam mengikuti ketukan.\"",
          "\"Alhamdulillah, badan kita jadi segar bugar dan pikiran jadi ceria!\""
      ],
      "skills": [
          "motorik-kasar",
          "ritme",
          "konsentrasi"
      ],
      "ifNotInterested": [
          "Kurangi menjadi 2 hitungan sederhana (tepuk paha lalu tepuk tangan).",
          "Gunakan lagu anak yang berirama riang sebagai pengiring gerakan.",
          "Duduk di karpet saat melakukan gerakan untuk menghemat tenaga."
      ],
      "variation": "Tantang anak memimpin senam dan menentukan gerakan hitungan ketiga sesuai kreasinya."
  },
  {
      "id": "permainan-tebak-kata-berlawanan",
      "title": "Lawan Kata Cepat",
      "ageBuckets": [
          "48-60"
      ],
      "durationMin": 10,
      "energy": "chill",
      "location": "indoor",
      "materials": [],
      "prep": "none",
      "steps": [
          "Duduk santai berhadapan saat bersantai di sore hari.",
          "Bunda menyebutkan satu kata sifat dan meminta anak menjawab lawan katanya secepat mungkin.",
          "Contoh: Bunda bilang \"Besar!\" maka anak menjawab \"Kecil!\", Bunda bilang \"Panjang!\" anak menjawab \"Pendek!\".",
          "Lanjutkan dengan kata-kata lain seperti \"Tinggi - Rendah\", \"Panas - Dingin\", dan \"Terang - Gelap\"."
      ],
      "parentScript": [
          "\"Siap untuk permainan lawan kata kilat? Tangkap kata dari Bunda ya!\"",
          "\"Kalau gajah itu BESAR, maka semut itu...? KECIL! Tepat sekali!\"",
          "\"Kalau api itu PANAS, maka es batu itu...? DINGIN! Pintar sekali jawabannya!\"",
          "\"Daya tanggap bahasamu luar biasa cepat dan perbendaharaan katamu sungguh kaya!\""
      ],
      "skills": [
          "bahasa",
          "kognitif",
          "daya-ingat"
      ],
      "ifNotInterested": [
          "Beri peragaan tubuh saat menyebutkan kata (membuka tangan lebar untuk 'besar', merapatkan tangan untuk 'kecil').",
          "Gunakan benda nyata sebagai contoh langsung (misal air hangat vs air sejuk).",
          "Tukar peran: anak yang menyebutkan kata dan Bunda yang menjawab lawan katanya."
      ],
      "variation": "Sertakan lawan kata emosi atau keadaan: \"Senang lawannya Sedih\", \"Kenyang lawannya Lapar\"."
  },
  {
      "id": "membuat-puzzle-kardus-enam-bagian",
      "title": "Memotong dan Menyusun Puzzle Kardus",
      "ageBuckets": [
          "48-60"
      ],
      "durationMin": 20,
      "energy": "chill",
      "location": "indoor",
      "materials": [
          "kardus",
          "kertas"
      ],
      "prep": "minimal",
      "steps": [
          "Minta anak menggambar gambar pemandangan atau rumah di selembar kertas tebal atau kardus.",
          "Gunakan gunting tumpul anak untuk memotong gambar tersebut menjadi 4 hingga 6 keping bagian acak.",
          "Acak kepingan puzzle di atas meja datar.",
          "Tantang anak menyusun kembali kepingan-kepingan tersebut hingga gambarnya utuh kembali."
      ],
      "parentScript": [
          "\"Gambar buatanmu sangat indah! Sekarang ayo kita jadikan puzzle misteri rahasia.\"",
          "\"Potong garisnya dengan hati-hati menjadi empat keping puzzle yang unik.\"",
          "\"Acak kepingannya... sekarang putar dan cocokkan tepian garis gambarnya.\"",
          "\"Alhamdulillah, gambarnya kembali utuh sempurna! Logika spasialmu sangat mengagumkan!\""
      ],
      "skills": [
          "pemecahan-masalah",
          "visual-spatial",
          "motorik-halus"
      ],
      "ifNotInterested": [
          "Mulai dengan memotong gambar menjadi 2 bagian saja terlebih dahulu.",
          "Beri nomor di belakang kepingan puzzle sebagai petunjuk urutan.",
          "Bunda yang menyusun satu keping dan biarkan anak melengkapi keping lainnya."
      ],
      "variation": "Gunakan foto keluarga bekas yang sudah tidak terpakai sebagai gambar puzzle."
  },
  {
      "id": "meniru-bentuk-huruf-dari-tali",
      "title": "Membentuk Huruf Awal Nama dengan Tali",
      "ageBuckets": [
          "48-60"
      ],
      "durationMin": 15,
      "energy": "calm",
      "location": "indoor",
      "materials": [
          "tali"
      ],
      "prep": "none",
      "steps": [
          "Sediakan seutas tali kain atau tali sepatu yang lentur di atas meja datar.",
          "Sebutkan bunyi huruf pertama nama panggilan si kecil (misal: huruf 'R' atau 'A').",
          "Tunjukkan cara meliukkan tali di atas meja mengikuti bentuk lekukan huruf tersebut.",
          "Ajak anak meraba jalur huruf tali tersebut menggunakan jari telunjuknya dari titik awal hingga akhir."
      ],
      "parentScript": [
          "\"Ini tali ajaib yang bisa berubah bentuk menjadi huruf awal namamu!\"",
          "\"Lihat lekukannya, kita buat garis lurus lalu melingkar di atas seperti huruf namamu.\"",
          "\"Raba jalurnya dengan jari telunjukmu: sssst, rasakan bentuk huruf yang gagah ini.\"",
          "\"Hebat, kamu sudah mulai mengenal dan mencintai bentuk aksara membaca!\""
      ],
      "skills": [
          "bahasa",
          "motorik-halus",
          "kognitif"
      ],
      "ifNotInterested": [
          "Bentuk angka sederhana seperti angka 1 atau 0 terlebih dahulu.",
          "Gambarkan huruf besar di kertas dan biarkan anak meletakkan tali di atas garis gambar.",
          "Ganti tali dengan kawat bulu pipa yang lebih mudah mempertahankan bentuk."
      ],
      "variation": "Bentuk huruf kedua atau coba bentuk huruf 'S' yang meliuk seperti ular."
  },
  {
      "id": "merawat-tanaman-membersihkan-daun",
      "title": "Mengelap Daun Tanaman Hias Bersama",
      "ageBuckets": [
          "48-60"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "outdoor",
      "materials": [
          "kain",
          "air"
      ],
      "prep": "minimal",
      "steps": [
          "Siapkan mangkuk kecil berisi sedikit air bersih dan sepotong kain lap katun yang lembut.",
          "Basahi kain lap dan peras hingga lembap tidak menetes.",
          "Pegang sehelai daun tanaman hias lebar dengan tangan kiri menopang dari bagian bawah daun.",
          "Ajak anak mengusap debu di permukaan atas daun secara perlahan menggunakan kain lap di tangan kanan."
      ],
      "parentScript": [
          "\"Tanaman adalah makhluk hidup ciptaan Tuhan yang memberi kita udara segar dan bersih.\"",
          "\"Topang daunnya dengan tangan kirimu yang lembut agar batangnya tidak patah.\"",
          "\"Usap permukaannya dengan kain lembap: lihat daunnya kembali mengilap hijau segar!\"",
          "\"Terima kasih sudah menjadi penyayang tanaman dan merawat lingkungan dengan sepenuh hati.\""
      ],
      "skills": [
          "tanggung-jawab",
          "rasa-syukur",
          "peduli-lingkungan",
          "motorik-halus"
      ],
      "ifNotInterested": [
          "Cukup beri anak semprotan air kecil (water spray) untuk menyemprot embun ke daun.",
          "Ajak menyiram tanah tanaman menggunakan cangkir kecil berisi air.",
          "Amati cacing tanah atau semut kecil yang lewat di sekitar pot tanaman."
      ],
      "variation": "Ajak anak menghitung berapa helai daun yang sudah berhasil dibersihkan hingga mengilap."
  },
  {
      "id": "pesta-pantun-tebak-tebakan-anak",
      "title": "Tebak-Tebakan Benda Rumah Ceria",
      "ageBuckets": [
          "48-60"
      ],
      "durationMin": 15,
      "energy": "chill",
      "location": "indoor",
      "materials": [],
      "prep": "none",
      "steps": [
          "Duduk santai bersama keluarga di ruang tengah dalam suasana hangat dan riang.",
          "Bunda memberikan teka-teki lucu tentang benda di rumah: \"Aku punya empat kaki, tapi tidak bisa berjalan. Biasanya dipakai saat makan. Siapakah aku?\" (Kursi).",
          "Beri waktu anak berpikir dan menganalisis petunjuk yang diberikan.",
          "Beri pujian saat anak berhasil menebak dan ajak ia membuat teka-teki gilirannya sendiri."
      ],
      "parentScript": [
          "\"Telinga siap, pikiran siap! Ada teka-teki misteri benda rumah dari Bunda.\"",
          "\"Benda ini berkaki empat, tapi tidak berjalan, selalu setia menemani meja makan...\"",
          "\"Tepat sekali, jawabannya adalah KURSI! Tebakanmu sangat jitu!\"",
          "\"Sekarang giliranmu, buatkan tebak-tebakan yang paling seru untuk Bunda tebak!\""
      ],
      "skills": [
          "bahasa",
          "humor-positif",
          "bonding-keluarga",
          "kognitif"
      ],
      "ifNotInterested": [
          "Beri petunjuk tambahan dengan menunjuk ke arah sudut benda berada.",
          "Gunakan teka-teki suara hewan yang lebih mudah dan mengundang tawa.",
          "Bunda pura-pura salah menebak agar anak merasa gembira dan percaya diri mengoreksi."
      ],
      "variation": "Buat teka-teki tentang anggota keluarga (misal: \"Siapa yang suka membaca buku dan berkacamata?\")."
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
  "raba-beras-nampan": "🍚",
  "gulingkan-bola-ke-jari-kaki": "⚽",
  "intip-wajah-dari-kardus": "📦",
  "genggam-balok-dua-tangan": "🪵",
  "sentuhan-gelas-air-sejuk": "🥛",
  "remas-kertas-roti-berbisik": "📜",
  "usap-kain-lembut-ke-wajah": "🧣",
  "ketuk-pantulan-wadah-plastik": "🥣",
  "guling-di-atas-bantal-panjang": "🛏️",
  "goyangkan-kantong-plastik-gelembung": "🛍️",
  "sentuhan-air-suam-kuku-hangat": "🛁",
  "bayangan-tangan-di-tembok": "🔦",
  "cermin-senyum-gigi-pertama": "🪞",
  "petikan-jari-berirama": "🎶",
  "susun-dua-balok-jatuh": "🧱",
  "dorong-mobil-kardus-tali": "🚂",
  "tangkap-gelinding-bola-karpet": "🎾",
  "susun-tumpuk-tiga-gelas": "🥤",
  "celup-sendok-ke-mangkuk-air": "🥄",
  "merobek-kertas-lembaran-panjang": "📄",
  "goyang-botol-kancing-warna": "🫙",
  "sembunyikan-boneka-di-balik-bantal": "🧸",
  "titik-sentuh-balon-di-pipi": "🎈",
  "merangkak-lintas-tiga-bantal": "🏔️",
  "tepuk-tangan-irama-bergantian": "👏",
  "berdiri-topang-sofa-raih-mainan": "🛋️",
  "cium-wangi-daun-jeruk": "🍃",
  "gelinding-bola-ke-gawang-kardus": "🥅",
  "menara-tiga-balok-kayu": "🧱",
  "baca-buku-tunjuk-gambar-kucing": "📖",
  "pindah-kancing-pakai-sendok": "🥄",
  "susun-piramida-tiga-gelas-terbalik": "🥤",
  "genggam-dan-lempar-kaos-kaki": "🧦",
  "meremas-adonan-tepung-hangat": "🥟",
  "tiup-balon-lepas-terbang": "🎈",
  "bermain-cilukba-balik-pintu-kamar": "🚪",
  "jalan-membawa-botol-air-kecil": "🍼",
  "berbagi-biskuit-patah-dua": "🍪",
  "sapu-lantai-kain-lap-bersama": "🧽",
  "menendang-bola-lintas-kardus": "⚽",
  "menara-enam-balok-susun": "🧱",
  "baca-buku-ceritakan-gambar": "📚",
  "tuang-air-antar-dua-gelas": "🥛",
  "aduk-sup-sendok-dalam-panci": "🍲",
  "gambar-lingkaran-besar-di-kertas": "🖍️",
  "susun-deret-tutup-botol-panjang": "🟢",
  "lompat-dua-kaki-di-kasur-lantai": "🐸",
  "berjalan-jinjit-ikuti-garis-ubin": "📏",
  "bantu-merapikan-mainan-ke-kotak": "📦",
  "bermain-dokter-sayangi-boneka": "🧸",
  "bisikkan-kata-rahasia-ke-telinga": "🤫",
  "mengepakkan-sayap-kupu-kupu": "🦋",
  "meronce-cincin-kardus-ke-tali": "⭕",
  "bermain-pasar-buah-di-rumah": "🍎",
  "jepitkan-kaos-kaki-ke-baskom": "🧺",
  "lintasan-mobil-kardus-berkelok": "🏎️",
  "jalan-mundur-langkah-kereta": "🚂",
  "cuci-piring-gelas-plastik-busa": "🧽",
  "tebak-benda-dalam-tas-kain": "🎒",
  "jemur-kaos-kaki-di-tali-jemuran": "🧦",
  "merobek-daun-pisang-suwir": "🍃",
  "bermain-telepon-kaleng-tali": "🥫",
  "kelompokkan-sendok-dan-garpu": "🍴",
  "menyelamatkan-mainan-dari-selotip": "🩹",
  "bermain-dokter-periksa-detak-jantung": "🩺",
  "menyelenggarakan-pesta-teh-boneka": "🫖",
  "berjalan-membawa-sendok-bola-kelereng": "🥄",
  "putar-buka-tutup-toples-rahasia": "🫙",
  "membuat-topeng-kertas-ekspresi": "🎭",
  "menata-jejak-kaki-kardus": "👣",
  "meniup-bola-kapas-lintas-meja": "💨",
  "mengelompokkan-tutup-botol-warna": "🟢",
  "bermain-lintang-rintangan-kursi": "🪑",
  "bermain-ketukan-panci-dapur": "🥁",
  "sensasi-menginjak-jejak-kain-basah-kering": "👣",
  "bermain-bayangan-hewan-tangan": "🔦",
  "menyelenggarakan-lomba-mobil-meluncur-kardus": "🚗",
  "meronce-sedotan-ke-benang-wol": "🧵",
  "menghitung-tiga-bantal-susun": "🛏️",
  "bermain-membungkus-kado-kejutan": "🎁",
  "melipat-kain-handuk-dua-kali": "🧺",
  "berjalan-mengikuti-tali-lurus": "〰️",
  "bermain-koki-membuat-pancake-adonan": "🥞",
  "mencocokkan-kaos-kaki-sesuai-pasangan": "🧦",
  "membantu-menyiram-tanaman-air-gelas": "🌱",
  "bermain-lintasan-bola-pipa-kardus": "🎾",
  "membuat-rumah-rumahan-kardus-boneka": "🏠",
  "bermain-tebak-suara-hewan-cerita": "🐮",
  "bermain-menyusun-puzzle-tiga-bagian": "🧩",
  "bermain-menangkap-gelembung-sabun-udara": "🫧",
  "mengurutkan-balok-besar-ke-kecil": "🧱",
  "gerak-tubuh-kepala-pundak-lutut-kaki": "🙆",
  "merobek-dan-menempel-kertas-kolase": "📄",
  "mengelap-tumpahan-air-di-nampan": "🧽",
  "bermain-sembunyi-benda-di-tangan": "✊",
  "berjalan-jinjit-seperti-jerapah-tinggi": "🦒",
  "bermain-meniup-balon-lepas-gembira": "🎈",
  "menyelenggarakan-pawai-boneka-keliling-rumah": "🧸",
  "memilah-kancing-besar-dua-warna": "🔘",
  "bermain-petak-umpet-suara-bel": "🔔",
  "membuat-teropong-mata-kardus-tisu": "🔭",
  "bermain-koki-menggulung-kain-sushi": "🍱",
  "bermain-melompati-alur-sungai-kertas": "🌊",
  "mengupas-kulit-telur-rebus-matang": "🥚",
  "bermain-kereta-kardus-menjemput-boneka": "🚂",
  "bermain-meniup-baling-baling-kertas": "🌀",
  "mencelup-dan-memeras-kain-lap-mandi": "🧼",
  "berjalan-membawa-mangkuk-isi-air-tanpa-tumpah": "🥣",
  "bermain-tebak-benda-besar-dan-kecil": "🔍",
  "menyelenggarakan-klinik-pemeriksaan-boneka": "🩹",
  "berjalan-zigzag-melewati-tiga-botol": "🍾",
  "bermain-tebak-rasa-manis-dan-gurih": "🍯",
  "merapikan-sepatu-di-rak-depan-pintu": "👟",
  "bermain-menangkap-ikan-tutup-botol-di-air": "🎣",
  "bermain-suara-bisik-dan-sorak-gembira": "🗣️",
  "menyelenggarakan-kemah-tenda-selimut-keluarga": "⛺",
  "bermain-meniup-perahu-kertas-di-baskom": "⛵",
  "mengelompokkan-bola-sesuai-warna-mangkuk": "🟡",
  "bermain-melompati-rintangan-tali-rendah": "🦘",
  "bermain-mengecap-tangan-di-kertas-lebar": "🖐️",
  "bermain-mengumpulkan-benda-sesuai-instruksi": "🧺",
  "jejak-selotip-keseimbangan": "📏",
  "jepit-jemuran-pelangi": "🌈",
  "melukis-jari-tepung": "🎨",
  "lempar-kaos-kaki-keranjang": "🧦",
  "tebak-benda-dalam-kaus-kaki": "🧦",
  "lompat-katak-ke-daun-teratai": "🐸",
  "menara-enam-cangkir": "🥤",
  "mengelompokkan-tutup-botol-ukuran": "🔘",
  "labirin-kelereng-kardus": "📦",
  "perahu-kertas-tiup-air": "⛵",
  "suara-ketukan-sendok-irama": "🥄",
  "tebak-bayangan-hewan-tangan": "🔦",
  "mencuci-mainan-mobil-busa": "🚗",
  "dokter-boneka-perban-tisu": "🩹",
  "berjalan-membawa-sendok-bola": "🥄",
  "bermain-koki-adonan-tepung": "🥟",
  "jemur-pakaian-boneka-tali": "🧺",
  "jalan-jinjit-garis-ubin": "🦒",
  "menyuwir-kapas-awan-putih": "☁️",
  "tebak-aroma-daun-pandan-jeruk": "🍃",
  "menyusun-jalur-bantal-gunung": "🏔️",
  "menggunting-kertas-lurus-tumpul": "✂️",
  "mencari-jejak-warna-kamar": "🔍",
  "gelinding-bola-kolong-kursi": "⚽",
  "pesta-teh-tata-meja-santun": "🫖",
  "meraba-es-batu-mencair": "🧊",
  "senam-gerak-hewan-cerita": "🐒",
  "meronce-sedotan-ke-tali-sepatu": "🧵",
  "membuat-teropong-kardus-bintang": "🔭",
  "tepuk-irama-suku-kata-nama": "👏",
  "terapung-atau-tenggelam-baskom": "🚢",
  "jalan-engklek-kotak-kapur": "🦶",
  "kolase-daun-kering-gugur": "🍂",
  "pasar-sayur-hitung-koin": "🥕",
  "meniru-pola-balok-bergantian": "🧱",
  "membungkus-kado-kejutan-kain": "🎁",
  "merapikan-sepatu-sesuai-pasangan": "👟",
  "tiup-bola-kapas-lintas-garis": "💨",
  "detektif-bunyi-mata-tertutup": "👂",
  "tangga-nada-gelas-air": "🎶",
  "peta-harta-karun-kamar": "🗺️",
  "membuat-boneka-kaus-kaki": "🧦",
  "menyusun-domino-buku-tebal": "📚",
  "menebak-tekstur-halus-kasar": "🧤",
  "melipat-serbet-bentuk-segitiga": "📐",
  "estafet-air-spons-baskom": "🧽",
  "lompat-sesuai-tanda-jejak": "👣",
  "mencetak-bentuk-dengan-tutup-toples": "⭕",
  "patung-membeku-saat-lagu-henti": "🗿",
  "merajut-sederhana-kardus-lubang": "🪡",
  "meremas-dan-membentuk-adonan-angka": "🔢",
  "tebak-hewan-lewat-gerak-tubuh": "🐾",
  "membuat-jalur-mobil-dari-buku": "🛣️",
  "sortir-sendok-garpu-keluarga": "🍴",
  "meniru-ketukan-pola-tepuk-tangan": "🥁",
  "membuat-kemah-sarang-selimut": "⛺",
  "menggambar-ekspresi-wajah-perasaan": "😊",
  "lari-zig-zag-lintas-botol": "🏃",
  "meremas-spons-warna-mencampur": "🎨",
  "cerita-bersambung-dua-kalimat": "📖",
  "gunting-rambut-kertas-spiral": "💇",
  "merangkai-pola-ronce-abab": "📿",
  "lompat-tali-karet-kaki-satu": "🦘",
  "menebak-kata-lewat-gerak-bibir": "👄",
  "labirin-kelereng-sedotan-lantai": "🌀",
  "membuat-jam-dinding-kardus": "⏰",
  "melukis-simetri-kertas-lipat": "🦋",
  "menghitung-langkah-dari-pintu-ke-sofa": "🚶",
  "jalan-membawa-buku-di-atas-kepala": "👑",
  "tangkap-lempar-bola-dua-tangan": "⚾",
  "origami-perahu-lipat-sederhana": "⛵",
  "klasifikasi-daun-bentuk-tulang": "🌿",
  "wawancara-reporter-cilik": "🎤",
  "timbangan-gantung-gantungan-baju": "⚖️",
  "membuat-kartu-ucapan-terima-kasih": "💌",
  "jalan-mundur-jinjit-di-atas-tali": "🔙",
  "menata-meja-makan-lengkap": "🍽️",
  "menyusun-cerita-bergambar-tiga-kartu": "🃏",
  "bermain-koki-mengupas-telur-rebus": "🥚",
  "senam-irama-ketukan-dua-tiga": "🤸",
  "permainan-tebak-kata-berlawanan": "🔄",
  "membuat-puzzle-kardus-enam-bagian": "🧩",
  "meniru-bentuk-huruf-dari-tali": "🔤",
  "merawat-tanaman-membersihkan-daun": "🪴",
  "pesta-pantun-tebak-tebakan-anak": "😄"
}


