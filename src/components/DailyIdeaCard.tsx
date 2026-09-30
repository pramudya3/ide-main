import type { ReactNode } from 'react'
import { Bola, Buku, Cari, Chevron, Kertas, ParentChild } from './icons'
import type { IconProps } from './icons'
import { CATEGORY_META, type Category } from '../data/activities'
import { CIRCADIAN_SLOT_META, type CircadianSlotKey } from '../lib/recommend'

const SLOT_OF_CATEGORY: Record<Category, CircadianSlotKey> = {
  bermain: 'siang_sore',
  belajar: 'pagi',
  mandiri: 'malam'
}

const TILE_ICON: Record<Category, (p: IconProps) => ReactNode> = {
  bermain: Bola,
  belajar: Buku,
  mandiri: ParentChild
}

export interface DailyIdea {
  href: string
  title: string
  meta: string
  emoji?: string
  done: boolean
}

interface DailyIdeaCardProps {
  cat: Category
  idea: DailyIdea | null
  index: number
  onBrowse: () => void
  onManual: () => void
}

export const DailyIdeaCard = ({ cat, idea, index, onBrowse, onManual }: DailyIdeaCardProps) => {
  const TileIcon = TILE_ICON[cat]
  const meta = CATEGORY_META[cat]
  const slot = CIRCADIAN_SLOT_META[SLOT_OF_CATEGORY[cat]]

  return (
    <section
      data-testid={`daily-cat-${cat}`}
      className={`card-enter border-t border-white pb-1 pt-2.5 first:border-t-0 ${meta.field}`}
      style={{ animationDelay: `${index * 70}ms` }}
    >
      <h3 className="truncate px-3.5 text-xs font-black tracking-wide">
        <span className="text-ink/70">{slot.time}</span>
        <span className={meta.text}>{` · ${slot.focus}`}</span>
      </h3>

      {idea ? (
        <a
          href={idea.href}
          data-idea-open={cat}
          className="flex min-h-[68px] items-center gap-2.5 px-3.5 py-2 transition-colors active:bg-white/50"
        >
          <span
            aria-hidden="true"
            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ring-1 ring-inset ring-ink/20 ${meta.tile}`}
          >
            <TileIcon className="h-8 w-8" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-base font-black leading-snug text-ink">{idea.title}</span>
            <span className="mt-1 flex items-center gap-1.5 text-xs font-bold leading-tight text-ink/80">
              {idea.emoji ? (
                <span aria-hidden="true" className="shrink-0 text-sm leading-none">
                  {idea.emoji}
                </span>
              ) : null}
              <span className="truncate">{idea.meta}</span>
            </span>
          </span>
          <span
            data-pil={idea.done ? 'selesai' : 'mulai'}
            className={`shrink-0 rounded-full border border-ink/15 px-2 py-1 text-xs font-black leading-none ${
              idea.done ? 'bg-candy-mint text-pine-deep' : 'bg-white text-ink'
            }`}
          >
            {idea.done ? 'Selesai' : 'Mulai'}
          </span>
          <span aria-hidden="true" className="shrink-0 text-ink/45">
            <Chevron className="h-4 w-4" flip />
          </span>
        </a>
      ) : (
        <p className="px-3.5 pb-3 pt-1.5 text-xs font-bold text-ink/80">
          Belum ada saran untuk waktu {slot.label.toLowerCase()} hari ini.
        </p>
      )}

      <div className="mt-1 border-t border-white/70">
        <a
          href="#/library"
          data-cari-ide={cat}
          onClick={onBrowse}
          className="flex min-h-[44px] items-center gap-2.5 px-3.5 text-sm font-extrabold text-ink transition-colors active:bg-white/50"
        >
          <span aria-hidden="true" className="shrink-0">
            <Cari className="h-6 w-6" />
          </span>
          <span className="min-w-0 flex-1 truncate">Cari ide lain</span>
          <span aria-hidden="true" className="shrink-0 text-pine-deep">
            <Chevron className="h-4 w-4" flip />
          </span>
        </a>

        <button
          type="button"
          data-catat-lain={cat}
          onClick={onManual}
          className="flex min-h-[44px] w-full items-center gap-2.5 px-3.5 text-left text-sm font-extrabold text-ink transition-colors active:bg-white/50"
        >
          <span aria-hidden="true" className="shrink-0">
            <Kertas className="h-6 w-6" />
          </span>
          <span className="min-w-0 flex-1 truncate">Catat aktivitas lain</span>
        </button>
      </div>
    </section>
  )
}
