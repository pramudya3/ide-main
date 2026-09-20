import { getChild } from '../lib/storage'
import { ACTIVITIES, ENERGY_META, SKILL_META, ACTIVITY_EMOJI } from '../data/activities'
import { filterActivities } from '../lib/filter'
import { renderLayout } from '../components/layout'
import { refreshIcons } from '../lib/icons'
import { BUCKETS, bucketLabel } from './onboarding'

const DURATIONS = [
  { v: '5', label: '5 mnt', maxDuration: 5 },
  { v: '10', label: '10 mnt', maxDuration: 10 },
  { v: '15', label: '15 mnt', maxDuration: 15 }
]

const pill = (group, value, label, active) => `
  <button type="button" data-filter="${group}" data-value="${value}" class="checkin-option ${active ? 'is-selected' : ''}">
    ${label}
  </button>`

const filterGroup = (label, options, activeValue) => `
  <div>
    <p class="text-xs font-extrabold uppercase tracking-wide text-ink/50 mb-1.5">${label}</p>
    <div class="flex flex-wrap gap-2">${options.join('')}</div>
  </div>`

const resultCard = (a) => `
  <a href="#/activity/${a.id}" class="card flex items-center gap-3 p-3! card-enter">
    <div class="emoji-kid text-3xl shrink-0">${ACTIVITY_EMOJI[a.id] ?? '🧸'}</div>
    <div class="flex-1 min-w-0">
      <p class="font-extrabold leading-tight">${a.title}</p>
      <p class="text-sm font-semibold text-ink/60">${a.durationMin} mnt · ${ENERGY_META[a.energy]?.label ?? a.energy}</p>
      <div class="mt-1.5 flex flex-wrap gap-1.5">
        ${a.skills.slice(0, 2).map((s) => `<span class="chip">${SKILL_META[s]?.label ?? s}</span>`).join('')}
      </div>
    </div>
    <span class="text-2xl font-extrabold text-ink/50">›</span>
  </a>`

export const renderLibrary = () => {
  const child = getChild()
  const defaultBucket = child?.bucket ?? ''
  const bucketPills = [
    ...BUCKETS.map((b) => pill('bucket', b, bucketLabel(b), b === defaultBucket)),
    pill('bucket', '', 'Semua', !defaultBucket)
  ]
  const durationPills = [
    ...DURATIONS.map((o) => pill('duration', o.v, o.label, false)),
    pill('duration', '', 'Semua', true)
  ]
  const energyPills = [
    ...Object.entries(ENERGY_META).map(([v, meta]) => pill('energy', v, meta.label, false)),
    pill('energy', '', 'Semua', true)
  ]
  const focusPills = [
    ...Object.entries(SKILL_META).map(([v, meta]) => pill('focus', v, meta.label, false)),
    pill('focus', '', 'Semua', true)
  ]
  return renderLayout({
    active: 'library',
    children: `
      <header class="mb-4">
        <h1 class="text-3xl font-extrabold">Cari aktivitas</h1>
        <p class="text-sm font-semibold text-ink/60">Telusuri semua ide sesuai kebutuhan.</p>
      </header>
      <div id="library-root" class="card band-candy-lav mb-4!">
        ${filterGroup('Usia', bucketPills, defaultBucket)}
        <div class="mt-4 space-y-4">
          ${filterGroup('Durasi', durationPills, '')}
          ${filterGroup('Energi', energyPills, '')}
          ${filterGroup('Fokus', focusPills, '')}
        </div>
      </div>
      <p id="result-count" class="mb-2 text-sm font-extrabold uppercase tracking-wide text-ink/50"></p>
      <div id="results"></div>`
  })
}

export const initLibrary = () => {
  const root = document.getElementById('library-root')
  const results = document.getElementById('results')
  const count = document.getElementById('result-count')

  const render = () => {
    const f = {}
    root.querySelectorAll('[data-filter].is-selected').forEach((btn) => {
      if (btn.dataset.value !== '') f[btn.dataset.filter] = btn.dataset.value
    })
    const d = DURATIONS.find((o) => o.v === f.duration)
    const list = filterActivities(ACTIVITIES, {
      bucket: f.bucket || undefined,
      maxDuration: d?.maxDuration,
      energy: f.energy,
      skill: f.focus
    })
    count.textContent = `${list.length} aktivitas`
    results.innerHTML = list.length
      ? list.map(resultCard).join('')
      : `
        <div class="card text-center">
          <p class="font-bold">Tidak ada aktivitas yang cocok</p>
          <p class="mt-1 text-sm text-ink/60">Coba ubah atau reset filter.</p>
          <button id="reset-filters" class="btn btn-yellow btn-full mt-4!">Reset filter</button>
        </div>`
  }

  root.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]')
    if (!btn) return
    btn.parentElement.querySelectorAll('[data-filter]').forEach((b) => b.classList.remove('is-selected'))
    btn.classList.add('is-selected')
    render()
  })

  document.addEventListener('click', (e) => {
    if (!e.target.closest('#reset-filters')) return
    root.querySelectorAll('[data-filter]').forEach((b) => {
      const def = b.dataset.filter === 'bucket' && b.dataset.value === (getChild()?.bucket ?? '')
      b.classList.toggle('is-selected', def || b.dataset.value === '')
    })
    render()
  })

  render()
}