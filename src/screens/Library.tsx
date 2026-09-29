import { useEffect, useState } from 'react'
import { AppShell } from '../components/AppShell'
import { SectionLabel } from '../components/Ui'
import { ACTIVITIES, ACTIVITY_EMOJI, CATEGORY_META, ENERGY_META, SKILL_META, categoryFor } from '../data/activities'
import { filterActivities } from '../lib/filter'
import { bucketLabel, BUCKETS } from '../lib/child'
import type { Activity, Bucket } from '../lib/types'

import { Cari, Chevron, Gembok } from '../components/icons'
import { isActivityFree } from '../lib/pro'
import { useIsPro } from '../store/useStore'
import { PaywallModal } from '../components/PaywallModal'

const Pill = ({ selected, onClick, label }: { selected: boolean; onClick: () => void; label: string }) => (
  <button
    type="button"
    onClick={onClick}
    className={`checkin-option px-3.5 py-2 min-h-[44px] rounded-xl text-sm font-extrabold${selected ? ' is-selected' : ''}`}
  >
    {label}
  </button>
)

const ResultCard = ({ a, isPro, onLockedClick }: { a: Activity; isPro: boolean; onLockedClick: () => void }) => {
  const free = isActivityFree(a.id, isPro)
  const meta = CATEGORY_META[categoryFor(a)]

  if (!free) {
    return (
      <div
        onClick={onLockedClick}
        className="rounded-2xl border border-border-subtle bg-white px-3 py-3 flex items-center gap-3 card-enter cursor-pointer"
      >
        <div className={`flex items-center justify-center w-14 h-14 rounded-2xl ${meta.tile} border border-ink/10 shrink-0 relative`}>
          <span className="emoji-kid text-3xl opacity-40 blur-[0.5px]">{ACTIVITY_EMOJI[a.id] ?? '🧸'}</span>
          <div className="absolute inset-0 flex items-center justify-center">
            <Gembok className="w-5 h-5 text-ink drop-shadow-sm" />
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="truncate text-sm font-black text-ink leading-snug">{a.title}</p>
            <span className="shrink-0 px-2 py-0.5 rounded-full bg-candy-yellow border border-ink/15 text-[10px] font-black uppercase text-ink">
              PRO
            </span>
          </div>
          <p className="text-xs font-bold text-ink/60 mt-0.5">
            {a.durationMin} mnt · {ENERGY_META[a.energy]?.label ?? a.energy}
          </p>
        </div>
        <span className="rounded-full bg-candy-yellow px-2.5 py-1 text-xs font-black text-ink shrink-0">
          Buka
        </span>
      </div>
    )
  }

  return (
    <a
      href={`#/activity/${a.id}`}
      className="rounded-2xl border border-border-subtle bg-white px-3 py-3 flex items-center gap-3 card-enter"
    >
      <div className={`flex items-center justify-center w-14 h-14 rounded-2xl ${meta.tile} border border-ink/10 shrink-0`}>
        <span className="emoji-kid text-3xl drop-shadow-sm">{ACTIVITY_EMOJI[a.id] ?? '🧸'}</span>
      </div>
      <div className="flex-1 min-w-0">
        <p className={`text-[11px] font-black ${meta.text}`}>{meta.label}</p>
        <p className="truncate text-sm font-black text-ink leading-snug">{a.title}</p>
        <p className="text-xs font-bold text-ink/60 mt-0.5">
          {a.durationMin} mnt · {ENERGY_META[a.energy]?.label ?? a.energy}
        </p>
        <div className="mt-1.5 flex flex-wrap gap-1">
          {a.skills.slice(0, 2).map((s) => (
            <span key={s} className="chip text-[11px] py-0.5 px-2">
              {SKILL_META[s]?.label ?? s}
            </span>
          ))}
        </div>
      </div>
      <Chevron className="w-4 h-4 text-ink/35 shrink-0" flip />
    </a>
  )
}

const cachedFilters: {
  searchQuery: string
  showFilters: boolean
  bucket: Bucket | ''
  material: string
  duration: string
  energy: string
  focus: string
} = { searchQuery: '', showFilters: false, bucket: '', material: '', duration: '', energy: '', focus: '' }

const PAGE_SIZE = 24

export const resetLibraryFilters = (): void => {
  cachedFilters.searchQuery = ''
  cachedFilters.showFilters = false
  cachedFilters.bucket = ''
  cachedFilters.material = ''
  cachedFilters.duration = ''
  cachedFilters.energy = ''
  cachedFilters.focus = ''
}

export const Library = () => {
  const isPro = useIsPro()
  const [paywallOpen, setPaywallOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState(cachedFilters.searchQuery)
  const [showFilters, setShowFilters] = useState(cachedFilters.showFilters)
  const [bucket, setBucket] = useState<Bucket | ''>(cachedFilters.bucket)
  const [material, setMaterial] = useState(cachedFilters.material)
  const [duration, setDuration] = useState(cachedFilters.duration)
  const [energy, setEnergy] = useState(cachedFilters.energy)
  const [focus, setFocus] = useState(cachedFilters.focus)
  const [visible, setVisible] = useState(PAGE_SIZE)

  useEffect(() => {
    try {
      const preset = sessionStorage.getItem('library_bucket_preset')
      sessionStorage.removeItem('library_bucket_preset')
      if (preset && (BUCKETS as string[]).includes(preset) && !cachedFilters.bucket) {
        setBucket(preset as Bucket)
      }
    } catch {}
  }, [])

  useEffect(() => {
    cachedFilters.searchQuery = searchQuery
    cachedFilters.showFilters = showFilters
    cachedFilters.bucket = bucket
    cachedFilters.material = material
    cachedFilters.duration = duration
    cachedFilters.energy = energy
    cachedFilters.focus = focus
  }, [searchQuery, showFilters, bucket, material, duration, energy, focus])

  const rawList = filterActivities(ACTIVITIES, {
    searchQuery: searchQuery || undefined,
    bucket: bucket || undefined,
    skill: focus || undefined,
    material: material || undefined,
    duration: duration ? Number(duration) : undefined,
    energy: energy || undefined
  })

  // Urutkan aktivitas: yang gratis (tersedia) di awal, disusul yang terkunci (PRO)
  const list = isPro
    ? rawList
    : [...rawList].sort((a, b) => {
        const freeA = isActivityFree(a.id, false) ? 0 : 1
        const freeB = isActivityFree(b.id, false) ? 0 : 1
        return freeA - freeB
      })

  useEffect(() => {
    setVisible(PAGE_SIZE)
  }, [searchQuery, bucket, material, duration, energy, focus])

  const baseList = filterActivities(ACTIVITIES, {
    searchQuery: searchQuery || undefined,
    bucket: bucket || undefined,
    material: material || undefined,
    duration: duration ? Number(duration) : undefined,
    energy: energy || undefined
  })

  const focusOptions = [...new Set(baseList.flatMap((a) => a.skills))].sort((a, b) =>
    (SKILL_META[a]?.label ?? a).localeCompare(SKILL_META[b]?.label ?? b, 'id')
  )

  const shown = list.slice(0, visible)

  const activeFilterCount = [
    bucket !== '',
    material !== '',
    duration !== '',
    energy !== '',
    focus !== ''
  ].filter(Boolean).length

  const reset = () => {
    setSearchQuery('')
    setBucket('')
    setMaterial('')
    setDuration('')
    setEnergy('')
    setFocus('')
  }

  return (
    <AppShell active="library">
      <header className="mb-4">
        <h1 className="text-2xl font-black text-ink tracking-tight leading-tight">Cari aktivitas</h1>
        <p className="text-xs font-bold text-ink/50 mt-1 leading-relaxed">Telusuri seluruh {ACTIVITIES.length} ide bermain di rumah.</p>
      </header>

      <div className="relative mb-3">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
          <Cari className="h-5 w-5" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Cari ide bermain... (cth: bola, tepuk, kardus)"
          className="input pl-10 pr-10"
        />
        {searchQuery ? (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            aria-label="Hapus pencarian"
            className="absolute inset-y-0 right-0 pr-2 flex items-center justify-center w-11 min-h-[44px] text-sm font-black text-ink/40"
          >
            ✕
          </button>
        ) : null}
      </div>

      <div className="flex items-center justify-between gap-2 mb-3">
        <button
          type="button"
          onClick={() => setShowFilters((prev) => !prev)}
          className={`checkin-option px-4 min-h-[48px] text-sm font-extrabold${showFilters || activeFilterCount > 0 ? ' is-selected' : ''}`}
        >
          <span>{showFilters ? 'Tutup Filter' : 'Filter Kategori'}</span>
          {activeFilterCount > 0 ? (
            <span className="ml-1.5 w-5 h-5 rounded-full bg-ink text-white flex items-center justify-center text-xs font-black">
              {activeFilterCount}
            </span>
          ) : null}
        </button>

        {activeFilterCount > 0 || searchQuery ? (
          <button
            type="button"
            onClick={reset}
            className="flex min-h-[44px] items-center text-xs font-black text-ink/60 underline px-2"
          >
            Reset Semua
          </button>
        ) : null}
      </div>

      <div className={`${showFilters ? 'block' : 'hidden'} card p-4 mb-4 card-enter`}>
        <div className="space-y-4">
          <div>
            <SectionLabel>Usia</SectionLabel>
            <div className="flex flex-wrap gap-2 mt-1.5">
              <Pill label="Semua" selected={bucket === ''} onClick={() => setBucket('')} />
              {BUCKETS.map((b) => (
                <Pill key={b} label={bucketLabel(b)} selected={bucket === b} onClick={() => setBucket(b)} />
              ))}
            </div>
          </div>

          <div>
            <SectionLabel>Benda di rumah</SectionLabel>
            <div className="flex flex-wrap gap-2 mt-1.5">
              <Pill label="Semua" selected={material === ''} onClick={() => setMaterial('')} />
              <Pill label="Tanpa alat" selected={material === 'none'} onClick={() => setMaterial('none')} />
              <Pill label="Kardus" selected={material === 'kardus'} onClick={() => setMaterial('kardus')} />
              <Pill label="Bola" selected={material === 'bola'} onClick={() => setMaterial('bola')} />
              <Pill label="Gelas" selected={material === 'gelas'} onClick={() => setMaterial('gelas')} />
              <Pill label="Kain" selected={material === 'kain'} onClick={() => setMaterial('kain')} />
            </div>
          </div>

          <div>
            <SectionLabel>Durasi</SectionLabel>
            <div className="flex flex-wrap gap-2 mt-1.5">
              <Pill label="Semua" selected={duration === ''} onClick={() => setDuration('')} />
              <Pill label="5 mnt" selected={duration === '5'} onClick={() => setDuration('5')} />
              <Pill label="10 mnt" selected={duration === '10'} onClick={() => setDuration('10')} />
              <Pill label="15 mnt" selected={duration === '15'} onClick={() => setDuration('15')} />
            </div>
          </div>

          <div>
            <SectionLabel>Energi</SectionLabel>
            <div className="flex flex-wrap gap-2 mt-1.5">
              <Pill label="Semua" selected={energy === ''} onClick={() => setEnergy('')} />
              <Pill label="Tenang" selected={energy === 'calm'} onClick={() => setEnergy('calm')} />
              <Pill label="Santai" selected={energy === 'chill'} onClick={() => setEnergy('chill')} />
              <Pill label="Aktif" selected={energy === 'active'} onClick={() => setEnergy('active')} />
            </div>
          </div>

          <div>
            <SectionLabel>Fokus</SectionLabel>
            <div data-focus-options className="flex flex-wrap gap-2 mt-1.5">
              <Pill label="Semua" selected={focus === ''} onClick={() => setFocus('')} />
              {focusOptions.map((v) => (
                <Pill key={v} label={SKILL_META[v]?.label ?? v} selected={focus === v} onClick={() => setFocus(v)} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mb-2.5">
        <p className="text-xs font-black uppercase tracking-wide text-ink/50">
          {list.length} aktivitas {searchQuery ? `untuk "${searchQuery}"` : 'tersedia'}
        </p>
      </div>

      <div className="space-y-2.5">
        {list.length ? (
          shown.map((a) => (
            <ResultCard
              key={a.id}
              a={a}
              isPro={isPro}
              onLockedClick={() => setPaywallOpen(true)}
            />
          ))
        ) : (
          <div className="card p-6 text-center card-enter">
            <span className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-2xl border border-ink/10 bg-candy-sky">
              <Cari className="h-8 w-8" />
            </span>
            <p className="text-base font-black text-ink">Tidak ada aktivitas yang cocok</p>
            <p className="mt-1 text-sm font-bold text-ink/60">Coba ubah kata kunci pencarian atau reset filter.</p>
            <button
              type="button"
              className="btn btn-yellow mt-4 min-h-[48px] text-sm"
              onClick={reset}
            >
              Atur ulang pencarian & filter
            </button>
          </div>
        )}
      </div>
      {visible < list.length ? (
        <button
          type="button"
          onClick={() => setVisible((v) => v + PAGE_SIZE)}
          className="btn btn-white btn-full mt-4 min-h-[48px] text-sm font-black"
        >
          Tampilkan {Math.min(PAGE_SIZE, list.length - visible)} lagi ({list.length - visible} tersisa)
        </button>
      ) : null}

      <PaywallModal
        open={paywallOpen}
        onClose={() => setPaywallOpen(false)}
      />
    </AppShell>
  )
}
