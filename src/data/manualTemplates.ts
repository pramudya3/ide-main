import type { Category } from './activities'

export interface ManualTemplate {
  id: string
  title: string
  category: Extract<Category, 'belajar' | 'mandiri'>
  prompt: string
}

export const MANUAL_TEMPLATES: ManualTemplate[] = [
  { id: 'belajar-membaca-buku', title: 'Membaca buku', category: 'belajar', prompt: 'Buku apa yang dibaca hari ini?' },
  { id: 'belajar-berbicara', title: 'Berbicara', category: 'belajar', prompt: 'Kata atau kalimat baru apa yang muncul?' },
  { id: 'belajar-mengenal-huruf', title: 'Mengenal huruf', category: 'belajar', prompt: 'Huruf apa yang dikenalkan?' },
  { id: 'belajar-kosakata', title: 'Kosakata', category: 'belajar', prompt: 'Kosakata baru apa yang dipelajari?' },
  { id: 'belajar-worksheet', title: 'Worksheet', category: 'belajar', prompt: 'Lembar apa yang dikerjakan?' },
  { id: 'belajar-doa-harian', title: 'Mengenal doa harian', category: 'belajar', prompt: 'Doa apa yang dikenalkan?' },
  { id: 'belajar-kisah-nabi', title: 'Kisah nabi', category: 'belajar', prompt: 'Kisah siapa yang dibacakan?' },
  { id: 'belajar-adab', title: 'Adab sehari-hari', category: 'belajar', prompt: 'Adab apa yang dilatih?' },
  { id: 'mandiri-merapikan-mainan', title: 'Merapikan mainan', category: 'mandiri', prompt: 'Bagaimana ia merapikan?' },
  { id: 'mandiri-membereskan-tempat-tidur', title: 'Membereskan tempat tidur', category: 'mandiri', prompt: 'Bagian mana yang ia lakukan sendiri?' },
  { id: 'mandiri-makan-sendiri', title: 'Makan sendiri', category: 'mandiri', prompt: 'Bagaimana ia makan hari ini?' },
  { id: 'mandiri-memakai-baju', title: 'Memakai baju', category: 'mandiri', prompt: 'Bagian mana yang sudah bisa sendiri?' },
  { id: 'mandiri-mencuci-tangan', title: 'Mencuci tangan', category: 'mandiri', prompt: 'Kapan ia mencuci tangan?' },
  { id: 'mandiri-membantu-pekerjaan-rumah', title: 'Membantu pekerjaan rumah', category: 'mandiri', prompt: 'Pekerjaan apa yang dibantu?' },
  { id: 'mandiri-menaruh-barang', title: 'Menaruh barang pada tempatnya', category: 'mandiri', prompt: 'Barang apa yang dirapikan?' }
]

export const manualTemplatesByCategory = (category: Category): ManualTemplate[] =>
  MANUAL_TEMPLATES.filter((t) => t.category === category)
