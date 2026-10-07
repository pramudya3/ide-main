import { useState } from 'react'
import { Buku } from './icons'
import { useEscapeKey } from './useEscapeKey'
import { PARENT_TIPS, type ParentTip } from '../data/parentTips'

interface TipsModalProps {
  open: boolean
  onClose: () => void
}

const CATEGORY_TAGS: Array<{ key: 'all' | ParentTip['category']; label: string }> = [
  { key: 'all', label: 'Semua' },
  { key: 'ritme', label: 'Ritme Harian' },
  { key: 'eksplorasi', label: 'Eksplorasi' },
  { key: 'koneksi', label: 'Koneksi' },
  { key: 'emosi', label: 'Emosi' }
]

const CATEGORY_COLOR: Record<ParentTip['category'], string> = {
  ritme: 'bg-candy-lime/40 text-pine-deep',
  eksplorasi: 'bg-candy-sky/40 text-sky-deep',
  koneksi: 'bg-candy-pink/40 text-pink-deep',
  emosi: 'bg-candy-peach/40 text-ink'
}

export const TipsModal = ({ open, onClose }: TipsModalProps) => {
  const [activeCategory, setActiveCategory] = useState<'all' | ParentTip['category']>('all')
  useEscapeKey(open, onClose)

  if (!open) return null

  const filtered = activeCategory === 'all'
    ? PARENT_TIPS
    : PARENT_TIPS.filter((t) => t.category === activeCategory)

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/50 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="tips-modal-title"
    >
      <div
        className="card p-4 sm:p-5 bg-white border-2 border-ink rounded-3xl max-w-sm w-full shadow-[4px_4px_0px_rgba(45,42,38,1)] card-enter flex flex-col max-h-[88vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 border-b-2 border-border-subtle shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-candy-pink/30 ring-1 ring-inset ring-ink/15">
              <Buku className="h-6 w-6" />
            </span>
            <div className="min-w-0">
              <h2 id="tips-modal-title" className="text-base font-black text-ink leading-tight truncate">
                Tips untuk Bunda
              </h2>
              <p className="text-[11px] font-bold text-ink/60 truncate">Inspirasi Bermain & Pengasuhan Positif</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-paper border border-ink/20 flex items-center justify-center text-ink font-extrabold text-sm hover:bg-ink/10 transition-colors shrink-0"
            aria-label="Tutup tips"
          >
            ✕
          </button>
        </div>

        <div className="flex gap-1.5 overflow-x-auto py-2.5 shrink-0 -mx-1 px-1">
          {CATEGORY_TAGS.map((tab) => {
            const on = activeCategory === tab.key
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveCategory(tab.key)}
                className={`checkin-option px-3 py-1 min-h-[36px] rounded-xl text-xs font-black shrink-0${on ? ' is-selected' : ''}`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        <div className="flex-1 overflow-y-auto space-y-2.5 pr-0.5 my-1">
          {filtered.map((tip) => (
            <article
              key={tip.id}
              className="rounded-2xl border border-border-subtle bg-paper/50 p-3 space-y-1"
            >
              <div className="flex items-center justify-between gap-2">
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${CATEGORY_COLOR[tip.category]}`}>
                  {tip.categoryLabel}
                </span>
              </div>
              <h3 className="text-sm font-black text-ink leading-snug">{tip.title}</h3>
              <p className="text-xs font-semibold leading-relaxed text-ink/80">{tip.content}</p>
            </article>
          ))}
        </div>

        <div className="pt-2 border-t border-border-subtle shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="btn btn-full btn-yellow min-h-[44px] rounded-2xl text-sm font-black"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  )
}
