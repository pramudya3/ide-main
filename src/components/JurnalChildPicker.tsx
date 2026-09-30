import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { BottomSheet } from './BottomSheet'
import { CentangBulatan, Chevron, Pengaturan } from './icons'
import { bucketLabel, childBucket } from '../lib/child'
import type { Child } from '../lib/types'

const GAP = 10

const reducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

interface PickerProps {
  profiles: Child[]
  selectedId: string
  isoNow: string
  onSelect: (id: string) => void
  onManage: () => void
}

const ageOf = (child: Child, isoNow: string): string => bucketLabel(childBucket(child, isoNow) ?? child.bucket)

const Body = ({ child, isoNow, compact }: { child: Child; isoNow: string; compact?: boolean }) => (
  <>
    <span className={`block truncate font-black leading-tight text-ink ${compact ? 'text-sm' : 'text-base'}`}>
      {child.name}
    </span>
    <span className="mt-0.5 block truncate text-xs font-bold leading-tight text-ink/75">{ageOf(child, isoNow)}</span>
  </>
)

export const JurnalChildPicker = ({ profiles, selectedId, isoNow, onSelect, onManage }: PickerProps) => {
  const [sheetOpen, setSheetOpen] = useState(false)
  const railRef = useRef<HTMLDivElement>(null)
  const [edge, setEdge] = useState({ start: true, end: true, over: false })
  const selected = profiles.find((child) => child.id === selectedId) ?? profiles[0] ?? null
  const solo = profiles.length === 1
  const rail = profiles.length > 2

  const measure = useCallback(() => {
    const node = railRef.current
    if (!node) return
    const max = Math.max(0, node.scrollWidth - node.clientWidth)
    setEdge({ start: node.scrollLeft <= 1, end: node.scrollLeft >= max - 1, over: max > 1 })
  }, [])

  useEffect(() => {
    const node = railRef.current
    if (!node) return
    measure()
    node.addEventListener('scroll', measure, { passive: true })
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure)
    observer?.observe(node)
    return () => {
      node.removeEventListener('scroll', measure)
      observer?.disconnect()
    }
  }, [measure, profiles.length])

  useEffect(() => {
    const node = railRef.current
    const on = node?.querySelector<HTMLElement>('[data-on="true"]')
    if (on && typeof on.scrollIntoView === 'function') on.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }, [selectedId, profiles.length])

  const glide = (dir: 1 | -1) => {
    const node = railRef.current
    if (!node) return
    const step = (node.querySelector<HTMLElement>('[data-child]')?.offsetWidth || 112) + GAP
    const max = Math.max(0, node.scrollWidth - node.clientWidth)
    const left = Math.min(Math.max(node.scrollLeft + dir * step, 0), max)
    try {
      node.scrollTo({ left, behavior: reducedMotion() ? 'auto' : 'smooth' })
    } catch {
      node.scrollLeft = left
    }
  }

  const moveByKeyboard = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End']
    if (!keys.includes(event.key)) return
    event.preventDefault()
    const last = profiles.length - 1
    const next =
      event.key === 'Home' ? 0 : event.key === 'End' ? last : event.key === 'ArrowRight' || event.key === 'ArrowDown'
        ? Math.min(index + 1, last)
        : Math.max(index - 1, 0)
    onSelect(profiles[next].id)
    const buttons = railRef.current?.querySelectorAll<HTMLElement>('[data-child]')
    buttons?.[next]?.focus()
  }

  if (!selected) return null

  if (solo) {
    return (
      <>
        <button
          type="button"
          data-child={selected.id}
          data-jurnal-anak
          onClick={() => setSheetOpen(true)}
          aria-haspopup="dialog"
          className="child-card mt-4 w-full flex-row items-center justify-between gap-3 pr-4"
        >
          <span className="min-w-0 flex-1">
            <Body child={selected} isoNow={isoNow} />
          </span>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border-subtle text-ink/45" aria-hidden="true">
            <Chevron className="h-4 w-4" flip />
          </span>
        </button>
        <PickerSheet
          open={sheetOpen}
          onClose={() => setSheetOpen(false)}
          profiles={profiles}
          selectedId={selected.id}
          isoNow={isoNow}
          onPick={(id) => {
            onSelect(id)
            setSheetOpen(false)
          }}
          onManage={onManage}
        />
      </>
    )
  }

  return (
    <>
      <div className="mt-4 flex items-center gap-2">
        <div
          data-rail
          ref={railRef}
          role="radiogroup"
          aria-label="Pilih anak"
          className={rail ? 'card-rail -mx-4 flex-1 px-4' : 'grid flex-1 grid-cols-2 gap-2.5'}
        >
          {profiles.map((child, index) => {
            const on = child.id === selected.id
            return (
              <button
                key={child.id}
                type="button"
                role="radio"
                aria-checked={on}
                data-child={child.id}
                data-on={on ? 'true' : 'false'}
                tabIndex={on ? 0 : -1}
                onClick={() => onSelect(child.id)}
                onKeyDown={(event) => moveByKeyboard(event, index)}
                className={`child-card ${on ? 'is-active' : ''}${rail ? ' child-card-others shrink-0' : ''}`}
              >
                <Body child={child} isoNow={isoNow} compact={rail} />
              </button>
            )
          })}
          {profiles.length >= 5 ? (
            <button
              type="button"
              data-jurnal-anak
              onClick={() => setSheetOpen(true)}
              aria-haspopup="dialog"
              className="child-add-card child-more-card"
            >
              <span className="text-xs font-extrabold leading-tight text-ink/80">Lainnya</span>
            </button>
          ) : null}
        </div>
        {edge.over ? (
          <div className="hidden shrink-0 flex-col gap-1 sm:flex">
            <button
              type="button"
              data-rail-prev
              aria-label="Geser ke anak sebelumnya"
              disabled={edge.start}
              onClick={() => glide(-1)}
              className="grid h-11 w-11 place-items-center rounded-full border-[1.5px] border-border-subtle bg-white text-ink transition-colors enabled:hover:bg-paper disabled:opacity-30"
            >
              <Chevron className="h-4 w-4" />
            </button>
            <button
              type="button"
              data-rail-next
              aria-label="Geser ke anak berikutnya"
              disabled={edge.end}
              onClick={() => glide(1)}
              className="grid h-11 w-11 place-items-center rounded-full border-[1.5px] border-border-subtle bg-white text-ink transition-colors enabled:hover:bg-paper disabled:opacity-30"
            >
              <Chevron className="h-4 w-4" flip />
            </button>
          </div>
        ) : null}
      </div>
      <PickerSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        profiles={profiles}
        selectedId={selected.id}
        isoNow={isoNow}
        onPick={(id) => {
          onSelect(id)
          setSheetOpen(false)
        }}
        onManage={onManage}
      />
    </>
  )
}

const PickerSheet = ({
  open,
  onClose,
  profiles,
  selectedId,
  isoNow,
  onPick,
  onManage
}: {
  open: boolean
  onClose: () => void
  profiles: Child[]
  selectedId: string
  isoNow: string
  onPick: (id: string) => void
  onManage: () => void
}) => (
  <BottomSheet open={open} title="Pilih Anak" onClose={onClose}>
    <ul role="radiogroup" aria-label="Pilih anak" className="space-y-2.5">
      {profiles.map((child) => {
        const on = child.id === selectedId
        return (
          <li key={child.id}>
            <button
              type="button"
              role="radio"
              aria-checked={on}
              data-sheet-child={child.id}
              onClick={() => onPick(child.id)}
              className={`checkin-option min-h-[60px] w-full rounded-2xl px-4 text-left ${on ? 'is-selected' : ''}`}
            >
              <span className="flex flex-1 items-center gap-3">
                <span className="min-w-0 flex-1">
                  <Body child={child} isoNow={isoNow} />
                </span>
                {on ? (
                  <CentangBulatan className="h-7 w-7 shrink-0" />
                ) : (
                  <span aria-hidden="true" className="h-7 w-7 shrink-0 rounded-full border-2 border-ink/25 bg-white" />
                )}
              </span>
            </button>
          </li>
        )
      })}
    </ul>
    <button
      type="button"
      data-kelola-anak
      onClick={() => {
        onManage()
        onClose()
      }}
      className="checkin-option mt-4 min-h-[52px] w-full rounded-2xl text-sm font-extrabold"
    >
      <Pengaturan className="h-5 w-5 shrink-0" />
      Kelola Profil Anak
    </button>
  </BottomSheet>
)
