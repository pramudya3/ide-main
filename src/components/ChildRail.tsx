import { useCallback, useEffect, useRef, useState } from 'react'
import { Chevron, Plus } from './icons'
import { bucketLabel, childBucket } from '../lib/child'
import type { Child } from '../lib/types'

const GAP = 10

const reducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const ageOf = (child: Child, isoNow: string): string => bucketLabel(childBucket(child, isoNow) ?? child.bucket)

interface ChildRailProps {
  profiles: Child[]
  activeIds: string[]
  isoNow: string
  onToggle: (id: string) => void
  onAdd: () => void
}

export const ChildRail = ({ profiles, activeIds, isoNow, onToggle, onAdd }: ChildRailProps) => {
  const railRef = useRef<HTMLDivElement>(null)
  const [edge, setEdge] = useState({ start: true, end: true, over: false })
  const active = new Set(activeIds)
  const solo = profiles.length === 1
  const fixed = profiles.length > 2

  const measure = useCallback(() => {
    const rail = railRef.current
    if (!rail) return
    const max = Math.max(0, rail.scrollWidth - rail.clientWidth)
    setEdge({ start: rail.scrollLeft <= 1, end: rail.scrollLeft >= max - 1, over: max > 1 })
  }, [])

  useEffect(() => {
    const rail = railRef.current
    if (!rail) return
    measure()
    rail.addEventListener('scroll', measure, { passive: true })
    const ro = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure)
    ro?.observe(rail)
    return () => {
      rail.removeEventListener('scroll', measure)
      ro?.disconnect()
    }
  }, [measure, profiles.length])

  useEffect(() => {
    const on = railRef.current?.querySelector<HTMLElement>('[data-on="true"]')
    if (on && typeof on.scrollIntoView === 'function') on.scrollIntoView({ block: 'nearest', inline: 'center' })
  }, [profiles.length])

  const glide = (dir: 1 | -1) => {
    const rail = railRef.current
    if (!rail) return
    const step = (rail.querySelector<HTMLElement>('[data-child]')?.offsetWidth || 152) + GAP
    const max = Math.max(0, rail.scrollWidth - rail.clientWidth)
    const left = Math.min(Math.max(rail.scrollLeft + dir * step, 0), max)
    try {
      rail.scrollTo({ left, behavior: reducedMotion() ? 'auto' : 'smooth' })
    } catch {
      rail.scrollLeft = left
    }
  }

  return (
    <section data-testid="siapa-yang-main" aria-labelledby="siapa-yang-main-label" className="mt-5">
      <div className="mb-2.5 flex items-center justify-between gap-3">
        <h2 id="siapa-yang-main-label" className="text-xs font-black uppercase tracking-wide text-ink/75">
          Siapa yang main?
        </h2>
        {edge.over ? (
          <div className="flex shrink-0 items-center rounded-full border-[1.5px] border-ink/10 bg-white p-0.5 shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
            <button
              type="button"
              data-rail-prev
              aria-label="Geser ke anak sebelumnya"
              disabled={edge.start}
              onClick={() => glide(-1)}
              className="rail-step grid h-11 w-11 place-items-center rounded-full text-ink transition-colors enabled:hover:bg-paper disabled:opacity-30"
            >
              <Chevron className="h-4 w-4" />
            </button>
            <span aria-hidden="true" className="h-5 w-px shrink-0 bg-ink/10" />
            <button
              type="button"
              data-rail-next
              aria-label="Geser ke anak berikutnya"
              disabled={edge.end}
              onClick={() => glide(1)}
              className="rail-step grid h-11 w-11 place-items-center rounded-full text-ink transition-colors enabled:hover:bg-paper disabled:opacity-30"
            >
              <Chevron className="h-4 w-4" flip />
            </button>
          </div>
        ) : null}
      </div>

      <div data-rail ref={railRef} className="card-rail -mx-4 px-4">
        {profiles.map((child) => {
          const on = active.has(child.id)
          const state = on ? ' is-selected' : ''
          const body = (
            <>
              <span className="block truncate text-base font-black leading-tight text-ink">{child.name}</span>
              <span className="mt-1 block truncate text-xs font-bold leading-tight text-ink/80">
                {ageOf(child, isoNow)}
              </span>
            </>
          )
          if (solo) {
            return (
              <div
                key={child.id}
                data-child={child.id}
                data-on={on ? 'true' : 'false'}
                className={`child-card child-card-static${state}`}
              >
                {body}
                <span className="sr-only">Sedang bermain bersama</span>
              </div>
            )
          }
          return (
            <button
              key={child.id}
              type="button"
              data-child={child.id}
              data-on={on ? 'true' : 'false'}
              aria-pressed={on}
              onClick={() => onToggle(child.id)}
              className={`child-card${fixed ? ' child-card-fixed' : ''}${state}`}
            >
              {body}
            </button>
          )
        })}

        <button type="button" data-tambah-anak onClick={onAdd} className="child-add-card">
          <span aria-hidden="true">
            <Plus className="h-6 w-6" />
          </span>
          <span className="text-xs font-extrabold leading-tight text-ink/80">Tambah anak</span>
        </button>
      </div>
    </section>
  )
}
