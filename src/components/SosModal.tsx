import { useEffect, useState, useCallback } from 'react'
import { useEscapeKey } from './useEscapeKey'
import { Sos } from './icons'
import { useActiveChildren } from '../store/useStore'
import { childBucket } from '../lib/child'
import { isoToday } from '../store/store'

interface SosModalProps {
  open: boolean
  onClose: () => void
}

type AgeGroup = 'under2' | 'above2'

interface SituationGuide {
  label: string
  description: string
  bodyLanguage: string
  script: string
  circuitBreaker: string
}

const UNDER2_SITUATIONS: Record<string, SituationGuide> = {
  tired: {
    label: 'Lelah Berat / Mengantuk Berlebih',
    description: 'Sudah lewat jam tidur, mata merah, atau ruangan terlalu silau dan bising.',
    bodyLanguage: 'Redupkan lampu, lepas jaket atau baju tebal jika gerah. Dekap erat di dada kiri Bunda agar si kecil mendengar detak jantung Bunda.',
    script: 'Shhh... shhh... Bunda di sini sayang. Badan adik lelah ya, kita istirahat bareng yuk.',
    circuitBreaker: 'Ayunkan tubuh perlahan ke kiri dan kanan dengan irama lambat yang menenangkan, lalu usap lembut punggungnya.'
  },
  frustrated: {
    label: 'Ingin Sesuatu (Belum Lancar Bicara)',
    description: 'Menangis sambil menunjuk atau meronta karena keinginannya belum terucap.',
    bodyLanguage: 'Duduk sejajar dengan si kecil. Tatap matanya dengan lembut tanpa panik atau nada membentak.',
    script: 'Adik mau ini ya? Bunda ambilkan ya sayang. Ada Bunda, pelan-pelan ya.',
    circuitBreaker: 'Alihkan perhatian ke mainan gigitan bayi yang sejuk dan aman, atau ajak melihat dedaunan di luar jendela.'
  },
  public: {
    label: 'Rewel di Tempat Umum / Perjalanan',
    description: 'Kaget dengan lingkungan baru, jenuh di kursi mobil, atau suasana pengap.',
    bodyLanguage: 'Abaikan pandangan orang di sekitar. Tarik napas pelan dan bawa si kecil ke sudut yang lebih sejuk dan tenang.',
    script: 'Bunda dekap erat di sini. Semuanya aman sayang, tidak apa-apa.',
    circuitBreaker: 'Beri beberapa teguk air atau ASI suam kuku, atau berikan benda dengan tekstur lembut yang nyaman diraba.'
  }
}

const ABOVE2_SITUATIONS: Record<string, SituationGuide> = {
  angry: {
    label: 'Keinginan Ditolak / Sedang Marah',
    description: 'Misal: mainan bergantian, waktu layar selesai, atau permintaannya belum bisa dipenuhi.',
    bodyLanguage: 'Turunkan posisi tubuh sejajar mata si kecil. Beri jarak aman satu meter jika ia belum ingin disentuh.',
    script: 'Bunda tahu adik kecewa... Sedih dan kesal itu wajar ya sayang. Bunda temani di sini sampai adik merasa lega.',
    circuitBreaker: 'Ajak meniup lilin imajiner di ujung jari Bunda, atau tepuk-tepuk bantal empuk secara berirama.'
  },
  tired: {
    label: 'Lelah / Suasana Terlalu Bising',
    description: 'Misal: mengantuk, lapar, atau tempat terasa terlalu ramai dan melelahkan.',
    bodyLanguage: 'Bawa si kecil ke sudut ruangan yang lebih teduh dan tenang. Duduk bersandar bersama di lantai.',
    script: 'Badan adik terasa capek ya... Kita istirahat bareng yuk. Tidak apa-apa, Bunda peluk erat ya.',
    circuitBreaker: 'Beri pelukan hangat yang erat dan menenangkan, atau usap lembut punggungnya dengan gerakan perlahan.'
  },
  public: {
    label: 'Rewel di Tempat Umum / Mobil',
    description: 'Butuh ketenangan cepat saat di rumah makan, toko, atau perjalanan.',
    bodyLanguage: 'Abaikan pandangan orang di sekitar. Pusatkan seluruh perhatian hanya pada rasa aman si kecil.',
    script: 'Adik merasa kurang nyaman ya di sini? Bunda ada di samping adik, semuanya baik-baik saja.',
    circuitBreaker: 'Beri tegukan air sejuk atau sentuhkan botol sejuk ke telapak tangan si kecil untuk menenangkan indranya.'
  }
}

export const SosModal = ({ open, onClose }: SosModalProps) => {
  const activeChildren = useActiveChildren()
  const now = isoToday()

  const detectDefaultAgeGroup = (): AgeGroup => {
    if (!activeChildren.length) return 'under2'
    const isAllAbove2 = activeChildren.every((c) => {
      const b = childBucket(c, now)
      return b === '24-36' || b === '36-48' || b === '48-60'
    })
    return isAllAbove2 ? 'above2' : 'under2'
  }

  const [ageGroup, setAgeGroup] = useState<AgeGroup>(detectDefaultAgeGroup)
  const [step, setStep] = useState<'breathe' | 'choose' | 'action' | 'calm'>('breathe')
  const [selectedKey, setSelectedKey] = useState<string>('tired')

  useEffect(() => {
    if (open) {
      const initialAge = detectDefaultAgeGroup()
      setAgeGroup(initialAge)
      setSelectedKey(initialAge === 'under2' ? 'tired' : 'angry')
      setStep('breathe')
    }
  }, [open, activeChildren.length])

  const handleClose = useCallback(() => {
    setStep('breathe')
    onClose()
  }, [onClose])

  useEscapeKey(open, handleClose)

  if (!open) return null

  const situationMap = ageGroup === 'under2' ? UNDER2_SITUATIONS : ABOVE2_SITUATIONS
  const current = situationMap[selectedKey] ?? Object.values(situationMap)[0]

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/50 backdrop-blur-xs"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="sos-modal-title"
    >
      <div
        className="card p-5 bg-white border-2 border-ink rounded-3xl max-w-sm w-full shadow-[4px_4px_0px_rgba(45,42,38,1)] card-enter flex flex-col max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 border-b-2 border-border-subtle">
          <div className="flex items-center gap-2">
            <Sos className="w-6 h-6 shrink-0" />
            <div>
              <h2 id="sos-modal-title" className="text-base font-black text-ink leading-tight">
                Bantuan Cepat (SOS) Anak Rewel
              </h2>
              <p className="text-[11px] font-bold text-ink/60">Panduan Tenang Berbasis Medis</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="w-8 h-8 rounded-full bg-paper border border-ink/20 flex items-center justify-center text-ink font-extrabold text-sm hover:bg-ink/10 transition-colors"
            aria-label="Tutup panduan"
          >
            ✕
          </button>
        </div>

        {/* Tab Pilihan Rentang Usia */}
        <div className="flex rounded-2xl border-2 border-ink p-1 bg-paper mt-3 gap-1">
          <button
            type="button"
            onClick={() => {
              setAgeGroup('under2')
              setSelectedKey('tired')
              if (step === 'action') setStep('choose')
            }}
            className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-black transition-all ${
              ageGroup === 'under2'
                ? 'bg-candy-peach text-ink shadow-[2px_2px_0px_rgba(45,42,38,1)] border border-ink'
                : 'text-ink/60 hover:text-ink'
            }`}
          >
            👶 Di Bawah 2 Tahun
          </button>
          <button
            type="button"
            onClick={() => {
              setAgeGroup('above2')
              setSelectedKey('angry')
              if (step === 'action') setStep('choose')
            }}
            className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-black transition-all ${
              ageGroup === 'above2'
                ? 'bg-candy-sky text-ink shadow-[2px_2px_0px_rgba(45,42,38,1)] border border-ink'
                : 'text-ink/60 hover:text-ink'
            }`}
          >
            🧒 Usia 2–5 Tahun
          </button>
        </div>

        {step === 'breathe' ? (
          <div className="mt-4 flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full bg-candy-pink/40 border-2 border-ink flex items-center justify-center mb-3 animate-pulse">
              <span className="text-3xl">🌸</span>
            </div>
            <p className="text-xs font-black uppercase tracking-wider text-ink/50">Langkah 1: Tenangkan Diri Dulu</p>
            <h3 className="text-lg font-black text-ink mt-1">Tarik napas panjang, Bunda...</h3>
            <p className="text-sm font-semibold text-ink/75 mt-2 leading-relaxed">
              {ageGroup === 'under2'
                ? 'Detak jantung tenang Bunda adalah penenang nomor satu bagi si kecil. Bayi menyerap rasa aman dari dekapan dada dan helaan napas Bunda yang teratur.'
                : 'Hembuskan perlahan. Bunda aman, si kecil aman. Tangisan kencang adalah tanda bahwa perasaannya sedang kewalahan dan butuh ketenangan Bunda.'}
            </p>
            <button
              type="button"
              onClick={() => setStep('choose')}
              className="btn btn-full btn-yellow mt-5 min-h-[48px] rounded-2xl text-sm font-black"
            >
              Lanjut: Bantu Si Kecil →
            </button>
          </div>
        ) : null}

        {step === 'choose' ? (
          <div className="mt-4 flex flex-col">
            <p className="text-xs font-black uppercase tracking-wider text-ink/50 text-center">Langkah 2: Pilih Situasi</p>
            <h3 className="text-base font-black text-ink mt-1 text-center">
              {ageGroup === 'under2' ? 'Apa dugaan penyebab si kecil rewel?' : 'Apa yang sedang dirasakan si kecil?'}
            </h3>
            <div className="mt-3.5 space-y-2.5">
              {Object.entries(situationMap).map(([key, item]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setSelectedKey(key)
                    setStep('action')
                  }}
                  className="w-full text-left p-3.5 rounded-2xl border-2 border-ink bg-paper hover:bg-candy-yellow/40 transition-colors shadow-[2px_2px_0px_rgba(45,42,38,1)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
                >
                  <p className="text-sm font-black text-ink">{item.label}</p>
                  <p className="text-xs font-medium text-ink/70 mt-0.5">{item.description}</p>
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {step === 'action' ? (
          <div className="mt-4 flex flex-col space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider text-ink/50">Langkah 3: Aksi Penenang</span>
              <button
                type="button"
                onClick={() => setStep('choose')}
                className="text-xs font-extrabold text-ink/60 underline hover:text-ink"
              >
                Ganti situasi
              </button>
            </div>

            <div className="p-3.5 rounded-2xl border-2 border-ink bg-candy-peach/30 shadow-[2px_2px_0px_rgba(45,42,38,1)]">
              <p className="text-xs font-black uppercase tracking-wider text-ink/60">
                1. Posisi & Bahasa Tubuh ({ageGroup === 'under2' ? 'Dekapan Fisik' : 'Ruang Aman'})
              </p>
              <p className="text-sm font-bold text-ink mt-1 leading-snug">{current.bodyLanguage}</p>
            </div>

            <div className="p-3.5 rounded-2xl border-2 border-ink bg-candy-sky/30 shadow-[2px_2px_0px_rgba(45,42,38,1)]">
              <p className="text-xs font-black uppercase tracking-wider text-ink/60">
                2. Nada Suara & Kata ({ageGroup === 'under2' ? 'Desis Nada Rendah' : 'Kalimat Penyejuk'})
              </p>
              <p className="text-sm font-extrabold text-ink mt-1 leading-snug italic">"{current.script}"</p>
            </div>

            <div className="p-3.5 rounded-2xl border-2 border-ink bg-candy-lime/30 shadow-[2px_2px_0px_rgba(45,42,38,1)]">
              <p className="text-xs font-black uppercase tracking-wider text-ink/60">3. Pemutus Sensori Fisik</p>
              <p className="text-sm font-bold text-ink mt-1 leading-snug">{current.circuitBreaker}</p>
            </div>

            <button
              type="button"
              onClick={() => setStep('calm')}
              className="btn btn-full btn-mint mt-2 min-h-[48px] rounded-2xl text-sm font-black"
            >
              Alhamdulillah, Si Kecil Mulai Tenang ✓
            </button>
          </div>
        ) : null}

        {step === 'calm' ? (
          <div className="mt-4 flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-candy-mint border-2 border-ink flex items-center justify-center mb-3">
              <span className="text-2xl">🌱</span>
            </div>
            <h3 className="text-lg font-black text-ink">Bunda Luar Biasa!</h3>
            <p className="text-sm font-semibold text-ink/80 mt-2 leading-relaxed">
              {ageGroup === 'under2'
                ? 'Terima kasih telah memberikan rasa aman dan dekapan hangat bagi si kecil. Bayi belajar menenangkan diri dari kehangatan tubuh Bunda.'
                : 'Terima kasih sudah memilih sabar dan hadir mendampingi si kecil. Kemampuan mengelola emosi si kecil tumbuh kuat dari ketenangan yang Bunda hadirkan.'}
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="btn btn-full btn-yellow mt-5 min-h-[48px] rounded-2xl text-sm font-black"
            >
              Selesai & Tutup
            </button>
          </div>
        ) : null}
      </div>
    </div>
  )
}
