import type { ReactNode } from 'react'
import { Bola, Buku, Cari, CentangBulatan, Chevron, Kertas, ParentChild } from './icons'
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
  slot: CircadianSlotKey
  bucket: string
  index: number
  onDone: () => void
  onBrowse: () => void
  onManual: () => void
}

export const DailyIdeaCard = ({ cat, idea, slot, bucket, index, onDone, onBrowse, onManual }: DailyIdeaCardProps) => {
  const TileIcon = TILE_ICON[cat]
  const slotLabel = CIRCADIAN_SLOT_META[SLOT_OF_CATEGORY[cat]].badge
  const isNow = slot === SLOT_OF_CATEGORY[cat]

  return (
    <section
      data-testid={`daily-cat-${cat}`}
      className="card card-enter overflow-hidden p-0"
      style={{ animationDelay: `${index * 70}ms` }}
    >
      <header className="flex min-h-[38px] items-center justify-between gap-2 px-3.5 pt-2.5">
        <span className="min-w-0 truncate text-xs font-black tracking-wide text-ink/75">{slotLabel}</span>
        <span className="flex h-5 shrink-0 items-center">
          {isNow ? (
            <span className="rounded-full border border-ink/15 bg-candy-yellow px-2 py-1 text-xs font-black leading-none text-ink">
              Waktu Sekarang
            </span>
          ) : null}
        </span>
      </header>

      {idea ? (
        <a
          href={idea.href}
          data-idea-open={cat}
          className="flex min-h-[68px] items-center gap-2.5 px-3.5 py-2 transition-colors active:bg-cream-soft"
        >
          <span
            aria-hidden="true"
            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${CATEGORY_META[cat].tile}`}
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
            className={`shrink-0 rounded-full px-2 py-1 text-xs font-black leading-none ${
              idea.done ? 'bg-candy-mint text-pine-deep' : 'bg-candy-peach text-ink'
            }`}
          >
            {idea.done ? 'Selesai' : 'Mulai'}
          </span>
          <span aria-hidden="true" className="shrink-0 text-ink/45">
            <Chevron className="h-4 w-4" flip />
          </span>
        </a>
      ) : (
        <p className="px-3.5 pb-3 pt-1 text-xs font-bold text-ink/80">Belum ada saran untuk slot waktu ini hari ini.</p>
      )}

      <div className="mt-1 border-t border-border-subtle">
        {idea?.done ? (
          <p className="flex min-h-[44px] items-center gap-2.5 px-3.5 text-sm font-black text-pine-deep">
            <span aria-hidden="true" className="shrink-0">
              <CentangBulatan className="h-6 w-6" />
            </span>
            Sudah selesai hari ini
          </p>
        ) : idea ? (
          <button
            type="button"
            data-check={cat}
            onClick={onDone}
            className="flex min-h-[44px] w-full items-center gap-2.5 px-3.5 text-left text-sm font-extrabold text-ink transition-colors active:bg-cream-soft"
          >
            <span aria-hidden="true" className="h-6 w-6 shrink-0 rounded-full border-[1.5px] border-ink/30 bg-white" />
            Tandai selesai
          </button>
        ) : null}

        <a
          href="#/library"
          data-cari-ide={cat}
          onClick={onBrowse}
          className="flex min-h-[44px] items-center gap-2.5 px-3.5 text-sm font-extrabold text-ink transition-colors active:bg-cream-soft"
        >
          <span aria-hidden="true" className="shrink-0">
            <Cari className="h-6 w-6" />
          </span>
          <span className="min-w-0 flex-1 truncate">Cari ide lain</span>
          <span className="shrink-0 text-xs font-bold text-ink/75">{bucket}</span>
          <span aria-hidden="true" className="shrink-0 text-pine-deep">
            <Chevron className="h-4 w-4" flip />
          </span>
        </a>

        <button
          type="button"
          data-catat-lain={cat}
          onClick={onManual}
          className="flex min-h-[44px] w-full items-center gap-2.5 px-3.5 text-left text-sm font-extrabold text-ink transition-colors active:bg-cream-soft"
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
