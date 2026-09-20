import { getChild, getDailyOffers, pushDailyOffer, getPlayedIdsLast7Days, getTodayPrefs, setTodayPrefs } from '../lib/storage'
import { eligibleActivities, ENERGY_META, SKILL_META, ACTIVITY_EMOJI } from '../data/activities'
import { dailyRecommendation, nextAlternative, filterByPrefs } from '../lib/recommend'
import { renderLayout } from '../components/layout'
import { refreshIcons } from '../lib/icons'
import { bucketLabel } from './onboarding'

const isoToday = () => new Date().toISOString().slice(0, 10)

const MOODS = [
  { v: 'ceria', label: 'Ceria', emoji: '😄' },
  { v: 'santai', label: 'Santai', emoji: '🙂' },
  { v: 'ngantuk', label: 'Ngantuk', emoji: '😴' },
  { v: 'rewel', label: 'Rewel', emoji: '😫' }
]
const DURATIONS = [{ v: '5', label: '≤ 5 menit' }, { v: '10', label: '≤ 10 menit' }, { v: '15', label: '≤ 15 menit' }, { v: 'bebas', label: 'Aja' }]
const LOCATIONS = [{ v: 'dalam', label: 'Di dalam' }, { v: 'luar', label: 'Di luar' }, { v: 'bebas', label: 'Aja' }]
const PREFERENCES = [{ v: 'tenang', label: 'Tenang' }, { v: 'aktif', label: 'Aktif' }, { v: 'bebas', label: 'Bebas' }]

const optionBtn = (group, value, label) => `
  <button type="button" data-checkin="${group}" data-value="${value}"
    class="checkin-option rounded-xl border-2 border-black bg-white px-3 py-2.5 min-h-[44px] text-sm font-semibold shadow-[3px_3px_0_#111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none">
    ${label}
  </button>`

const checkinCard = () => {
  const mood = MOODS.map((o) => optionBtn('mood', o.v, `${o.emoji} ${o.label}`)).join('')
  const dur = DURATIONS.map((o) => optionBtn('duration', o.v, o.label)).join('')
  const loc = LOCATIONS.map((o) => optionBtn('location', o.v, o.label)).join('')
  const pre = PREFERENCES.map((o) => optionBtn('preference', o.v, o.label)).join('')
  return `
    <div id="checkin-card" class="rounded-2xl border-2 border-black bg-white shadow-[4px_4px_0_#111] p-5">
      <h2 class="text-lg font-bold">Bagaimana suasana si kecil?</h2>
      <p class="text-sm text-black/60">Pilih yang paling mendekati — rekomendasi akan menyesuaikan.</p>
      <div class="mt-4 space-y-4">
        <div><p class="text-xs font-bold uppercase tracking-wide text-black/50 mb-1.5">Mood</p><div class="grid grid-cols-2 gap-2">${mood}</div></div>
        <div><p class="text-xs font-bold uppercase tracking-wide text-black/50 mb-1.5">Waktu main</p><div class="grid grid-cols-4 gap-2">${dur}</div></div>
        <div><p class="text-xs font-bold uppercase tracking-wide text-black/50 mb-1.5">Lokasi</p><div class="grid grid-cols-3 gap-2">${loc}</div></div>
        <div><p class="text-xs font-bold uppercase tracking-wide text-black/50 mb-1.5">Jenis</p><div class="grid grid-cols-3 gap-2">${pre}</div></div>
      </div>
      <button id="checkin-go" disabled
        class="mt-4 w-full rounded-xl border-2 border-black bg-[#FBCFE8] px-4 py-3 min-h-[48px] font-bold shadow-[4px_4px_0_#111] disabled:opacity-40 disabled:shadow-none">Lihat ide hari ini</button>
      <button id="checkin-skip" class="mt-2 w-full rounded-xl border-2 border-black bg-white px-4 py-2 min-h-[44px] text-sm font-semibold">Lewati</button>
    </div>`
}

const prefsSummary = (prefs) => {
  const m = MOODS.find((o) => o.v === prefs.mood)
  const d = DURATIONS.find((o) => o.v === prefs.duration)
  const l = LOCATIONS.find((o) => o.v === prefs.location)
  const p = PREFERENCES.find((o) => o.v === prefs.preference)
  return `${m?.emoji ?? ''} ${d?.label ?? ''} · ${l?.label ?? ''} · ${p?.label ?? ''}`.trim()
}

const todayPool = (isoNow) => {
  const child = getChild()
  if (!child?.bucket) return []
  const base = eligibleActivities(child.bucket)
  const prefs = getTodayPrefs(isoNow)
  return prefs ? filterByPrefs(base, prefs) : base
}

const pickToday = () => {
  const isoNow = isoToday()
  const playedIds = getPlayedIdsLast7Days(isoNow)
  const offeredIds = getDailyOffers(isoNow)
  return dailyRecommendation({ pool: todayPool(isoNow), playedIds, offeredIds, isoNow })
}

const skillChips = (skills) => skills
  .map((s) => `<span class="inline-block rounded-full border-2 border-black bg-white px-2.5 py-1 text-xs font-semibold">${SKILL_META[s]?.label ?? s}</span>`)
  .join(' ')

const cardFor = (activity, changed = false) => {
  if (!activity) {
    return `
      <div class="rounded-2xl border-2 border-black bg-white shadow-[4px_4px_0_#111] p-5 text-center">
        <p class="text-2xl">🌙</p>
        <p class="mt-2 font-bold">Semua aktivitas sudah dimainkan akhir-akhir ini.</p>
        <p class="mt-1 text-sm">Istirahat sebentar — besok ada ide baru!</p>
      </div>`
  }
  const hasAlt = !!nextAlternative({
    pool: todayPool(isoToday()),
    playedIds: getPlayedIdsLast7Days(isoToday()),
    offeredIds: getDailyOffers(isoToday()),
    isoNow: isoToday(),
    currentId: activity.id
  })
  return `
    <div data-activity="${activity.id}" class="rounded-2xl border-2 border-black bg-[#FACC15] shadow-[4px_4px_0_#111] p-5">
      <div class="text-4xl">${ACTIVITY_EMOJI[activity.id] ?? '🧸'}</div>
      <h2 class="mt-2 text-xl font-bold leading-tight">${activity.title}</h2>
      <div class="mt-1 flex flex-wrap items-center gap-2 text-sm font-medium">
        <span class="inline-flex items-center gap-1">
          <i data-lucide="Clock"></i> ${activity.durationMin} mnt
        </span>
        <span class="inline-flex items-center gap-1">
          <i data-lucide="Zap"></i> ${ENERGY_META[activity.energy]?.label ?? activity.energy}
        </span>
      </div>
      <div class="mt-3 flex flex-wrap gap-2">${skillChips(activity.skills)}</div>
      <div class="mt-4 flex gap-3">
        <a href="#/activity/${activity.id}"
          class="flex-1 rounded-xl border-2 border-black bg-[#FBCFE8] px-4 py-3 min-h-[48px] text-center font-bold shadow-[4px_4px_0_#111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none">
          Mulai bermain
        </a>
        ${changed || !hasAlt ? '' : `
        <button id="idea-btn"
          class="inline-flex items-center justify-center gap-1.5 rounded-xl border-2 border-black bg-white px-3 py-3 min-h-[48px] font-bold shadow-[4px_4px_0_#111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none">
          <i data-lucide="RefreshCw" class="w-5 h-5"></i>
          <span class="text-sm">Ide lain</span>
        </button>`}
      </div>
    </div>`
}

const changeIdea = (view) => {
  const isoNow = isoToday()
  const pool = todayPool(isoNow)
  const playedIds = getPlayedIdsLast7Days(isoNow)
  const offeredIds = getDailyOffers(isoNow)
  const current = view.querySelector('[data-activity]')?.dataset.activity
  const next = nextAlternative({ pool, playedIds, offeredIds, isoNow, currentId: current })
  if (next) pushDailyOffer(isoNow, next.id)
  view.innerHTML = cardFor(next, true)
  refreshIcons()
}

export const renderHome = () => {
  const child = getChild()
  const isoNow = isoToday()
  const prefs = getTodayPrefs(isoNow)
  const rec = pickToday()
  const played7 = getPlayedIdsLast7Days(isoNow).size
  const header = `
    <header class="mb-4">
      <p class="text-sm font-medium text-black/60">Selamat datang 👋</p>
      <h1 class="text-2xl font-bold">Hai, ${child.name}!</h1>
      <p class="text-sm font-medium">Umur ${bucketLabel(child.bucket)}</p>
    </header>`
  if (!prefs) {
    return renderLayout({ active: 'home', children: `${header}<p class="mb-2 text-sm font-semibold">Sebelum ide hari ini</p><div id="checkin-card-wrap">${checkinCard()}</div>` })
  }
  return renderLayout({
    active: 'home',
    children: `
      ${header}
      <div class="mb-2 flex items-center justify-between rounded-xl border-2 border-black bg-[#FCF4D4] px-3 py-2 text-sm font-semibold shadow-[3px_3px_0_#111]">
        <span data-prefs-summary>${prefsSummary(prefs)}</span>
        <button id="prefs-edit" class="rounded-lg border-2 border-black bg-white px-2 py-1 text-xs font-bold">Ubah</button>
      </div>
      <p class="mb-2 text-sm font-semibold">Ide untuk hari ini</p>
      <div id="idea-slot">${cardFor(rec)}</div>
      <div class="mt-4 flex items-center gap-2 rounded-xl border-2 border-black bg-white px-4 py-3 shadow-[4px_4px_0_#111] text-sm font-semibold">
        <i data-lucide="Sprout" class="w-5 h-5"></i>
        ${played7} aktivitas dimainkan 7 hari terakhir
      </div>`
  })
}

export const initHome = () => {
  const view = document.getElementById('idea-slot')
  if (view) {
    view.addEventListener('click', (e) => {
      if (e.target.closest('#idea-btn')) changeIdea(view)
    })
  }

  const isoNow = isoToday()
  const selected = {}

  const go = document.getElementById('checkin-go')
  const refreshGo = () => { go.disabled = !(selected.mood && selected.duration && selected.location && selected.preference) }
  document.querySelectorAll('[data-checkin]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selected[btn.dataset.checkin] = btn.dataset.value
      document.querySelectorAll(`[data-checkin="${btn.dataset.checkin}"]`).forEach((b) => b.classList.remove('bg-[#FACC15]'))
      btn.classList.add('bg-[#FACC15]')
      refreshGo()
    })
  })
  go?.addEventListener('click', () => {
    setTodayPrefs(isoNow, selected)
    location.reload()
  })
  document.getElementById('checkin-skip')?.addEventListener('click', () => {
    setTodayPrefs(isoNow, null)
    location.reload()
  })
  document.getElementById('prefs-edit')?.addEventListener('click', () => {
    setTodayPrefs(isoNow, null)
    location.reload()
  })
}