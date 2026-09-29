import { useEffect, useState } from 'react'
import { AppShell } from '../components/AppShell'
import { SectionLabel } from '../components/Ui'
import { ACTIVITIES, ACTIVITY_EMOJI, CATEGORY_META, ENERGY_META, SKILL_META, categoryFor } from '../data/activities'
import { filterActivities } from '../lib/filter'
import { bucketLabel, BUCKETS } from '../lib/child'
import type { Activity, Bucket } from '../lib/types'

import { Gembok } from '../components/icons'
import { isActivityFree } from '../lib/pro'
import { useIsPro } from '../store/useStore'
import { PaywallModal } from '../components/PaywallModal'

const Pill = ({ selected, onClick, label }: { selected: boolean; onClick: () => void; label: string }) => (
  <button
    type="button"
    onClick={onClick}
    className={`checkin-option px-3.5 py-2 min-h-[44px] rounded-xl text-sm font-black transition-colors ${
      selected ? ' is-selected' : 'text-ink/75 bg-white'
    }`}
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
        className="card p-3.5 bg-white/85 border border-border-subtle rounded-2xl flex items-center gap-3.5 card-enter cursor-pointer hover:bg-amber-50/40 transition-colors"
      >
        <div className={`flex items-center justify-center w-14 h-14 rounded-2xl ${meta.tile} border border-ink/10 shrink-0 relative`}>
          <span className="emoji-kid text-3xl opacity-40 blur-[0.5px]">{ACTIVITY_EMOJI[a.id] ?? '🧸'}</span>
          <div className="absolute inset-0 flex items-center justify-center">
            <Gembok className="w-5 h-5 text-amber-900 drop-shadow-sm" />
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="font-black text-base leading-snug text-ink/80">{a.title}</p>
            <span className="px-2 py-0.5 rounded-full bg-candy-yellow/50 text-[10px] font-black uppercase text-amber-950">
              PRO
            </span>
          </div>
          <p className="text-xs font-bold text-ink/50 mt-1">
            {a.durationMin} mnt · {ENERGY_META[a.energy]?.label ?? a.energy}
          </p>
        </div>
        <span className="text-xs font-black text-amber-900 bg-candy-yellow px-2.5 py-1 rounded-xl shadow-xs shrink-0">
          Buka
        </span>
      </div>
    )
  }

  return (
    <a
      href={`#/activity/${a.id}`}
      className="card p-3.5 bg-white border border-border-subtle rounded-2xl flex items-center gap-3.5 card-enter hover:shadow-md transition-shadow"
    >
      <div className={`flex items-center justify-center w-14 h-14 rounded-2xl ${meta.tile} border border-ink/10 shrink-0`}>
        <span className="emoji-kid text-3xl drop-shadow-sm">{ACTIVITY_EMOJI[a.id] ?? '🧸'}</span>
      </div>
      <div className="flex-1 min-w-0">
        <p className={`text-xs font-black ${meta.text}`}>{meta.label}</p>
        <p className="font-black text-base leading-snug text-ink">{a.title}</p>
        <p className="text-xs font-extrabold text-ink/65 mt-1">
          {a.durationMin} mnt · {ENERGY_META[a.energy]?.label ?? a.energy}
        </p>
        <div className="mt-1.5 flex flex-wrap gap-1">
          {a.skills.slice(0, 2).map((s) => (
            <span key={s} className="chip bg-paper/60 border-border-subtle text-[11px] font-bold py-0.5 px-2">
              {SKILL_META[s]?.label ?? s}
            </span>
          ))}
        </div>
      </div>
      <span className="text-ink/40 shrink-0 font-black text-xl">›</span>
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
        <h1 className="text-2xl font-black text-ink">Cari aktivitas</h1>
        <p className="text-xs font-bold text-ink/50 mt-0.5">Telusuri seluruh {ACTIVITIES.length} ide bermain di rumah.</p>
      </header>

      {/* Search Input Bar */}
      <div className="relative mb-3">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-ink/40">
          <span className="text-base">🔍</span>
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Cari ide bermain... (cth: bola, tepuk, kardus)"
          className="w-full rounded-2xl border-1.5 border-border-subtle bg-white pl-10 pr-10 py-3 text-base font-bold text-ink placeholder:text-ink/35 placeholder:font-medium shadow-[0_2px_12px_rgba(0,0,0,0.03)] focus:outline-none focus:border-candy-yellow focus:ring-2 focus:ring-candy-yellow/40 transition-all"
        />
        {searchQuery ? (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            aria-label="Hapus pencarian"
            className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-ink/40 hover:text-ink text-sm font-black"
          >
            ✕
          </button>
        ) : null}
      </div>

      {/* Filter Toggle Button Bar */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <button
          type="button"
          onClick={() => setShowFilters((prev) => !prev)}
          className={`inline-flex items-center gap-2 px-4 py-2.5 min-h-[48px] rounded-2xl text-sm font-black border transition-all ${
            showFilters || activeFilterCount > 0
              ? 'bg-candy-yellow/40 border-amber-300 text-amber-950'
              : 'bg-white border-border-subtle text-ink/80'
          }`}
        >
          <span className="text-base">⚙️</span>
          <span>{showFilters ? 'Tutup Filter' : 'Filter Kategori'}</span>
          {activeFilterCount > 0 ? (
            <span className="w-5 h-5 rounded-full bg-amber-500 text-white flex items-center justify-center text-xs font-black">
              {activeFilterCount}
            </span>
          ) : null}
        </button>

        {activeFilterCount > 0 || searchQuery ? (
          <button
            type="button"
            onClick={reset}
            className="text-sm font-black text-red-600 hover:text-red-700 px-3 py-2"
          >
            Reset Semua
          </button>
        ) : null}
      </div>

      {/* Collapsible Filter Panel */}
      <div className={`${showFilters ? 'block' : 'hidden'} card p-4 bg-white border border-border-subtle rounded-3xl shadow-[0_4px_16px_rgba(0,0,0,0.04)] mb-4 card-enter`}>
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
        <p className="text-sm font-black uppercase tracking-wider text-ink/55">
          {list.length} aktivitas {searchQuery ? `untuk "${searchQuery}"` : 'tersedia'}
        </p>
      </div>

      <div className="space-y-3">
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
          <div className="card text-center p-8 bg-white border border-border-subtle rounded-3xl">
            <p className="text-4xl mb-2">🔍</p>
            <p className="font-black text-lg text-ink">Tidak ada aktivitas yang cocok</p>
            <p className="mt-1.5 text-sm font-bold text-ink/70">Coba ubah kata kunci pencarian atau reset filter.</p>
            <button
              type="button"
              className="btn btn-yellow mt-5 min-h-[48px] text-sm font-black px-6 rounded-2xl"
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
