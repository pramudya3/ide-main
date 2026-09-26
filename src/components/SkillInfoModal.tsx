import { SKILL_DETAILS } from '../data/skillsGuide'
import type { SkillDetail } from '../data/skillsGuide'
import { SKILL_META } from '../data/activities'
import { useEscapeKey } from './useEscapeKey'

interface SkillInfoModalProps {
  skillKey: string | null
  onClose: () => void
}

const fallbackDetail = (skillKey: string): SkillDetail => ({
  label: SKILL_META[skillKey]?.label ?? skillKey,
  emoji: '🌟',
  shortDesc: 'Salah satu kemampuan yang dilatih si kecil lewat bermain.',
  description: 'Setiap pengulangan kecil saat bermain menumbuhkan kemampuan ini sedikit demi sedikit. Ikuti irama si kecil dan rayakan setiap usahanya.',
  benefits: [
    'Terlatih lewat pengulangan bermain yang menyenangkan',
    'Tumbuh bersama rasa percaya diri si kecil',
    'Menguat saat Bunda mendampingi dengan sabar'
  ],
  homeExamples: 'Ulangi permainan yang disukai si kecil dengan variasi benda di rumah, lalu amati hal baru yang ia coba.'
})

export const SkillInfoModal = ({ skillKey, onClose }: SkillInfoModalProps) => {
  useEscapeKey(!!skillKey, onClose)
  if (!skillKey) return null
  const detail = SKILL_DETAILS[skillKey] ?? fallbackDetail(skillKey)

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="skill-info-title"
    >
      <div
        className="card p-5 bg-white border border-border-subtle rounded-3xl max-w-sm w-full shadow-2xl card-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="text-3xl filter drop-shadow-xs">{detail.emoji}</span>
            <div>
              <h3 id="skill-info-title" className="text-lg font-black text-ink leading-tight">
                {detail.label}
              </h3>
              <p className="text-xs font-bold text-ink/60 mt-0.5">{detail.shortDesc}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-paper hover:bg-ink/10 flex items-center justify-center text-ink/60 font-bold text-sm transition-colors"
            aria-label="Tutup"
          >
            ✕
          </button>
        </div>

        <div className="mt-4 pt-3.5 border-t border-border-subtle space-y-3.5 text-left">
          <div>
            <p className="text-xs font-black uppercase tracking-wider text-ink/40 mb-1">Kenapa penting?</p>
            <p className="text-sm font-semibold text-ink/80 leading-relaxed">
              {detail.description}
            </p>
          </div>

          <div>
            <p className="text-xs font-black uppercase tracking-wider text-ink/40 mb-1.5">Manfaat bagi si kecil</p>
            <ul className="space-y-1.5">
              {detail.benefits.map((b, i) => (
                <li key={i} className="flex items-start gap-2 text-xs font-bold text-ink/80 leading-snug">
                  <span className="text-emerald-600 font-extrabold">✓</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-amber-50/70 border border-amber-200/60 rounded-2xl p-3">
            <p className="text-[11px] font-black uppercase tracking-wider text-amber-900/60 mb-0.5">Contoh di rumah</p>
            <p className="text-xs font-semibold text-amber-950 leading-relaxed">
              {detail.homeExamples}
            </p>
          </div>
        </div>

        <div className="mt-5">
          <button
            type="button"
            className="btn btn-yellow w-full min-h-[46px] rounded-xl text-sm font-black"
            onClick={onClose}
          >
            Mengerti
          </button>
        </div>
      </div>
    </div>
  )
}
