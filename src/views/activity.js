import { ACTIVITIES, computeAgeMonths, ageBucketFor, ENERGY_META, SKILL_META, ACTIVITY_EMOJI } from '../data/activities'
import { addPlayRecord } from '../lib/storage'
import { renderLayout } from '../components/layout'
import { shareActivity } from './share'

const childBucket = () => ageBucketFor(computeAgeMonths(new Date().toISOString().slice(0, 10)))

export const renderActivity = (id) => {
  const activity = ACTIVITIES.find((a) => a.id === id)
  const bucket = childBucket()
  if (!activity || !bucket || !activity.ageBuckets.includes(bucket)) return null

  const meta = [
    { icon: 'Clock', text: `${activity.durationMin} menit` },
    { icon: 'Zap', text: ENERGY_META[activity.energy]?.label ?? activity.energy },
    { icon: 'MapPin', text: activity.location === 'outdoor' ? 'Di luar' : 'Di dalam' }
  ].map((m) => `
    <span class="inline-flex items-center gap-1.5 text-sm font-medium">
      <i data-lucide="${m.icon}" class="w-4 h-4"></i>${m.text}
    </span>`).join(' ')

  const materials = activity.materials.length
    ? activity.materials.map((m) => `<span class="inline-block rounded-full border-2 border-black bg-[#FBCFE8] px-2.5 py-1 text-xs font-semibold">${m}</span>`).join(' ')
    : '<span class="text-sm">Tanpa bahan</span>'

  const steps = activity.steps.map((s, i) => `
    <li class="flex gap-3">
      <span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-black bg-[#FACC15] text-sm font-bold">${i + 1}</span>
      <span class="font-medium">${s}</span>
    </li>`).join('')

  const skills = activity.skills.map((s) => `<span class="inline-block rounded-full border-2 border-black bg-white px-2.5 py-1 text-xs font-semibold">${SKILL_META[s]?.label ?? s}</span>`).join(' ')

  return renderLayout({
    active: 'home',
    children: `
      <a href="#/home" class="inline-flex items-center gap-1 text-sm font-semibold text-black/60">
        <i data-lucide="ArrowLeft" class="w-4 h-4"></i> Kembali
      </a>
      <div class="mt-3 rounded-2xl border-2 border-black bg-white shadow-[4px_4px_0_#111] p-5">
        <div class="text-4xl">${ACTIVITY_EMOJI[activity.id] ?? '🧸'}</div>
        <div class="mt-2 flex items-start justify-between gap-3">
          <h1 class="text-2xl font-bold leading-tight">${activity.title}</h1>
          <button data-share="${activity.id}"
            class="shrink-0 rounded-xl border-2 border-black bg-white p-2 text-black/60 shadow-[3px_3px_0_#111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none">
            <i data-lucide="Share2" class="w-5 h-5"></i>
            <span class="sr-only">Bagikan</span>
          </button>
        </div>
        <div class="mt-2 flex flex-wrap gap-3">${meta}</div>
        <div class="mt-4">
          <p class="text-xs font-bold uppercase tracking-wide text-black/50">Melatih</p>
          <div class="mt-1.5 flex flex-wrap gap-2">${skills}</div>
        </div>
        <div class="mt-4">
          <p class="text-xs font-bold uppercase tracking-wide text-black/50">Bahan</p>
          <div class="mt-1.5 flex flex-wrap gap-2">${materials}</div>
        </div>
      </div>
      <div class="mt-4 rounded-2xl border-2 border-black bg-[#FEF3C7] shadow-[4px_4px_0_#111] p-5">
        <h2 class="font-bold">Cara bermain</h2>
        <ol class="mt-2 space-y-2.5">${steps}</ol>
      </div>
      <div class="mt-4 rounded-2xl border-2 border-black bg-[#FCE7F3] shadow-[4px_4px_0_#111] p-5">
        <h2 class="font-bold">Yang bisa dikatakan</h2>
        <ul class="mt-2 space-y-1 text-sm font-medium">
          ${activity.parentScript.map((p) => `<li class="rounded-lg border-2 border-dashed border-black/40 px-3 py-1.5">${p}</li>`).join('')}
        </ul>
      </div>
      <div class="mt-4 rounded-2xl border-2 border-black bg-white shadow-[4px_4px_0_#111] p-5">
        <h2 class="font-bold">Kalau si kecil tidak mau</h2>
        <ul class="mt-2 list-disc space-y-1 pl-5 text-sm font-medium">
          ${activity.ifNotInterested.map((x) => `<li>${x}</li>`).join('')}
        </ul>
        ${activity.variation ? `<p class="mt-3 text-sm"><span class="font-bold">Variasi:</span> ${activity.variation}</p>` : ''}
      </div>
      <button id="done-btn" class="mt-5 w-full rounded-xl border-2 border-black bg-[#BBF7D0] px-4 py-3 min-h-[48px] font-bold shadow-[4px_4px_0_#111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none">
        Selesai bermain ✓
      </button>
    `
  })
}

export const initActivity = () => {
  document.getElementById('done-btn')?.addEventListener('click', () => {
    const id = parseRouteId()
    if (id) {
      addPlayRecord(id)
      localStorage.setItem('hima:lastPlayed', id)
    }
    location.hash = '#/progress'
  })
  document.querySelector('[data-share]')?.addEventListener('click', (e) => {
    const activity = ACTIVITIES.find((a) => a.id === e.currentTarget.dataset.share)
    if (activity) shareActivity(activity)
  })
}

const parseRouteId = () => location.hash.replace(/^#\/activity\//, '').split('?')[0]