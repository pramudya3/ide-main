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
  }
}
