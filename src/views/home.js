import { getChild, getDailyOffers, pushDailyOffer, getPlayedIdsLast7Days } from '../lib/storage'
import { computeAgeMonths, ageBucketFor, eligibleActivities, ENERGY_META, SKILL_META, ACTIVITY_EMOJI } from '../data/activities'
import { dailyRecommendation, nextAlternative } from '../lib/recommend'
import { renderLayout } from '../components/layout'
import { refreshIcons } from '../lib/icons'

const isoToday = () => new Date().toISOString().slice(0, 10)

const pickToday = () => {
  const child = getChild()
  const isoNow = isoToday()
  const bucket = ageBucketFor(computeAgeMonths(child.birthDate))
  const pool = bucket ? eligibleActivities(bucket) : []
  const playedIds = getPlayedIdsLast7Days(isoNow)
  const offeredIds = getDailyOffers(isoNow)
  return dailyRecommendation({ pool, playedIds, offeredIds, isoNow })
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
    pool: eligibleActivities(ageBucketFor(computeAgeMonths(getChild().birthDate))),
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
          class="rounded-xl border-2 border-black bg-white px-3 min-h-[48px] font-bold shadow-[4px_4px_0_#111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none">
          <i data-lucide="RefreshCw" class="w-5 h-5"></i>
          <span class="sr-only">Ide lain</span>
        </button>`}
      </div>
    </div>`
}

const changeIdea = (view) => {
  const child = getChild()
  const isoNow = isoToday()
  const bucket = ageBucketFor(computeAgeMonths(child.birthDate))
  const pool = bucket ? eligibleActivities(bucket) : []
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
  const rec = pickToday()
  const isoNow = isoToday()
  const playedThisMonth = getPlayedIdsLast7Days(isoNow).size
  const months = computeAgeMonths(child.birthDate)
  return renderLayout({
    active: 'home',
    children: `
      <header class="mb-4">
        <p class="text-sm font-medium text-black/60">Selamat datang 👋</p>
        <h1 class="text-2xl font-bold">Hai, ${child.name}!</h1>
        <p class="text-sm font-medium">Umur ${months} bulan</p>
      </header>
      <p class="mb-2 text-sm font-semibold">Ide untuk hari ini</p>
      <div id="idea-slot">${cardFor(rec)}</div>
      <div class="mt-4 flex items-center gap-2 rounded-xl border-2 border-black bg-white px-4 py-3 shadow-[4px_4px_0_#111] text-sm font-semibold">
        <i data-lucide="Sprout" class="w-5 h-5"></i>
        ${playedThisMonth} aktivitas dimainkan 7 hari terakhir
      </div>
    `
  })
}

export const initHome = () => {
  const view = document.getElementById('idea-slot')
  if (!view) return
  view.addEventListener('click', (e) => {
    if (e.target.closest('#idea-btn')) changeIdea(view)
  })
}