import type { ReactNode } from 'react'
import { Balok, Buku, Chevron, Favorit, IbuAnak, Jelajah, Tunas } from './icons'
import { CATEGORY_META, SKILL_META, type Category } from '../data/activities'

export interface RekomItem {
  href: string
  title: string
  meta: string
  emoji: string
}

export interface AreaItem {
  key: string
  label: string
  count: number
  pct: number
  emoji: string
}

export interface FavoritItem {
  href: string | null
  title: string
  count: number
  emoji: string
}

const Head = ({
  icon,
  title,
  href,
  onClick,
  linkLabel = 'Lihat semua'
}: {
  icon: ReactNode
  title: string
  href?: string
  onClick?: () => void
  linkLabel?: string
}) => (
  <div className="flex items-center gap-2">
    <span aria-hidden="true" className="shrink-0">{icon}</span>
    <p className="min-w-0 flex-1 text-base font-black leading-tight text-ink">{title}</p>
    {onClick ? (
      <button
        type="button"
        onClick={onClick}
        className="flex min-h-[44px] shrink-0 items-center gap-0.5 text-xs font-black text-pine-deep cursor-pointer"
      >
        {linkLabel}
        <Chevron className="h-4 w-4 shrink-0" flip />
      </button>
    ) : href ? (
      <a href={href} className="flex min-h-[44px] shrink-0 items-center gap-0.5 text-xs font-black text-pine-deep">
        {linkLabel}
        <Chevron className="h-4 w-4 shrink-0" flip />
      </a>
    ) : null}
  </div>
)

export const RekomendasiLain = ({ name, items }: { name: string; items: RekomItem[] }) => (
  <section data-testid="rekomendasi-lain" aria-label={`Rekomendasi lainnya untuk ${name}`} className="mt-3">
    <div className="card card-enter border-border-subtle bg-white p-3.5">
      <Head icon={<Jelajah className="h-7 w-7" />} title={`Rekomendasi Lainnya untuk ${name}`} href="#/library" />
      {items.length ? (
        <div className="-mx-3.5 mt-2.5 flex gap-2 overflow-x-auto px-3.5 pb-0.5">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="w-[9.25rem] shrink-0 rounded-2xl border border-border-subtle bg-paper/60 p-2 text-left transition-colors active:bg-paper"
            >
              <span aria-hidden="true" className="grid h-14 w-full place-items-center rounded-xl bg-candy-peach/40 text-3xl">
                <span className="emoji-kid">{item.emoji}</span>
              </span>
              <span className="mt-1.5 block text-xs font-black leading-snug text-ink line-clamp-2 min-h-[2.25rem]">{item.title}</span>
              <span className="mt-0.5 block truncate text-[11px] font-bold text-ink/75">{item.meta}</span>
            </a>
          ))}
        </div>
      ) : (
        <p className="mt-2 rounded-2xl border border-dashed border-ink/20 px-3 py-2.5 text-xs font-bold leading-relaxed text-ink/75">
          Semua ide hari ini sudah tampil di atas. Cari yang lain di Koleksi ya.
        </p>
      )}
    </div>
  </section>
)

export const AreaStimulasi = ({ items, childName }: { items: AreaItem[]; childName: string }) => (
  <section data-testid="area-stimulasi" aria-label="Area yang sering distimulasi" className="card card-enter mt-3 border-border-subtle bg-white p-3.5">
    <Head icon={<Balok className="h-7 w-7" />} title="Area yang Sering Distimulasi" />
    <p className="mt-0.5 text-xs font-bold text-ink/75">Minggu ini</p>
    {items.length ? (
      <ul className="mt-2.5 space-y-2">
        {items.map((item) => (
          <li key={item.key} className="flex items-center gap-2">
            <span aria-hidden="true" className="grid h-7 w-7 shrink-0 place-items-center rounded-xl border border-ink/10 bg-paper text-sm">
              {item.emoji}
            </span>
            <span className="w-[5.25rem] shrink-0 truncate text-xs font-extrabold text-ink">{item.label}</span>
            <span className="area-bar min-w-0 flex-1" role="img" aria-label={`${item.label} ${item.pct} persen`}>
              <span style={{ width: `${item.pct}%` }} />
            </span>
            <span className="w-9 shrink-0 text-right text-xs font-black text-ink tabular-nums">{item.pct}%</span>
          </li>
        ))}
      </ul>
    ) : (
      <p className="mt-2.5 rounded-2xl border border-dashed border-ink/20 px-3 py-2.5 text-xs font-bold leading-relaxed text-ink/75">
        Area stimulasi {childName} akan terlihat setelah ada main yang tercatat minggu ini.
      </p>
    )}
  </section>
)

export const CobaMingguIni = ({
  childName,
  topLabel,
  lowLabel,
  href,
  title
}: {
  childName: string
  topLabel: string
  lowLabel: string
  href: string | null
  title: string | null
}) => (
  <section data-testid="coba-minggu-ini" aria-label="Bisa dicoba minggu ini" className="card card-enter mt-3 border-border-subtle bg-white p-3.5">
    <Head icon={<Tunas className="h-7 w-7" />} title="Bisa dicoba minggu ini" href={href ?? undefined} linkLabel="Coba" />
    {title && href ? (
      <a href={href} className="mt-2 flex min-h-[44px] items-center gap-2 rounded-2xl bg-paper/60 px-3 py-2">
        <span className="min-w-0 flex-1 text-xs font-bold leading-relaxed text-ink/80">
          {childName} sudah banyak bermain {topLabel}. Yuk coba aktivitas {lowLabel} agar stimulasi lebih seimbang: <span className="font-black text-ink">{title}</span>
        </span>
        <Chevron className="h-4 w-4 shrink-0 text-ink/45" flip />
      </a>
    ) : (
      <p className="mt-2 text-xs font-bold leading-relaxed text-ink/80">
        Mainkan dulu satu aktivitas minggu ini, nanti Bunda dapat saran penyeimbang di sini.
      </p>
    )}
  </section>
)

export const MomenBerarti = ({ text, date }: { text: string | null; date: string | null }) => (
  <section data-testid="momen-berarti" aria-label="Momen kecil yang berarti" className="card card-enter mt-3 border-border-subtle bg-white p-3.5">
    <Head icon={<IbuAnak className="h-7 w-7" />} title="Momen Kecil yang Berarti" href="#/progress" linkLabel="Lihat jurnal" />
    {text ? (
      <figure className="mt-2 rounded-2xl bg-paper/60 px-3 py-2">
        <blockquote className="text-sm font-bold leading-relaxed text-ink">“{text}”</blockquote>
        {date ? <figcaption className="mt-1 text-[11px] font-bold text-ink/60">{date}</figcaption> : null}
      </figure>
    ) : (
      <p className="mt-2 rounded-2xl border border-dashed border-ink/20 px-3 py-2.5 text-xs font-bold leading-relaxed text-ink/75">
        Belum ada momen tercatat minggu ini. Satu kalimat kecil dari Bunda sudah sangat berarti.
      </p>
    )}
  </section>
)

export const AktivitasFavorit = ({ name, items }: { name: string; items: FavoritItem[] }) => (
  <section data-testid="aktivitas-favorit" aria-label={`Aktivitas favorit ${name}`} className="card card-enter mt-3 border-border-subtle bg-white p-3.5">
    <Head icon={<Favorit className="h-7 w-7" />} title={`Aktivitas Favorit ${name}`} href={items.length ? "#/library" : undefined} />
    {items.length ? (
      <ul className="mt-1 divide-y divide-border-subtle">
        {items.map((item) => {
          const body = (
            <>
              <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-candy-peach/40 text-2xl ring-1 ring-inset ring-ink/10">
                <span className="emoji-kid">{item.emoji}</span>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-black text-ink">{item.title}</span>
                <span className="mt-0.5 block text-xs font-bold text-ink/60">Dimainkan {item.count}×</span>
              </span>
              <span aria-hidden="true" className="shrink-0 text-ink/45">
                <Chevron className="h-4 w-4" flip />
              </span>
            </>
          )
          return (
            <li key={`${item.title}-${item.count}`}>
              {item.href ? (
                <a href={item.href} className="flex min-h-[56px] items-center gap-2.5 py-2">
                  {body}
                </a>
              ) : (
                <div className="flex min-h-[56px] items-center gap-2.5 py-2">{body}</div>
              )}
            </li>
          )
        })}
      </ul>
    ) : (
      <p className="mt-2 rounded-2xl border border-dashed border-ink/20 px-3 py-2.5 text-xs font-bold leading-relaxed text-ink/75">
        Favorit {name} akan terlihat setelah beberapa aktivitas dimainkan lebih dari sekali.
      </p>
    )}
  </section>
)

export const TipsBunda = ({ tip, onOpenAll }: { tip: string; onOpenAll?: () => void }) => (
  <section data-testid="tips-bunda" aria-label="Tips untuk Bunda" className="card card-enter mt-3 border-border-subtle bg-white p-3.5">
    <Head icon={<Buku className="h-7 w-7" />} title="Tips untuk Bunda" onClick={onOpenAll} />
    <div className="mt-2 flex items-center gap-2.5 rounded-2xl bg-candy-pink/30 px-3 py-2.5">
      <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-white ring-1 ring-inset ring-ink/10">
        <Buku className="h-6 w-6" />
      </span>
      <p className="min-w-0 flex-1 text-xs font-bold leading-relaxed text-ink/80">{tip}</p>
    </div>
  </section>
)

export const QuoteTumbuh = () => (
  <section data-testid="quote-tumbuh" aria-label="Pengingat untuk Bunda" className="card card-enter mt-3 border-border-subtle bg-candy-mint/40 p-3.5">
    <p className="text-sm font-bold leading-relaxed text-ink">
      Setiap permainan adalah kesempatan untuk <span className="font-black">tumbuh</span>. Yang paling penting adalah waktu berkualitas bersama.
    </p>
  </section>
)

export const skillLabel = (key: string): string => SKILL_META[key]?.label ?? key

export const categoryLabel = (cat: Category): string => CATEGORY_META[cat].label
