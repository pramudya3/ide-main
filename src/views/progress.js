import { getChild, getMonthlyPlayDates, getMonthlyPlayRecords } from '../lib/storage'
import { ACTIVITIES } from '../data/activities'
import { countSkillPlays } from '../lib/skillStats'
import { renderLayout } from '../components/layout'
import { shareActivity } from './share'

const stageFor = (count) => {
  if (count >= 30) return { emoji: '🌸', label: 'Taman Mekar' }
  if (count >= 14) return { emoji: '🌳', label: 'Taman Rindang' }
  if (count >= 7) return { emoji: '🌿', label: 'Taman Tumbuh' }
  return { emoji: '🌱', label: 'Taman Benih' }
}

export const renderProgress = () => {
  const child = getChild()
  const isoNow = new Date().toISOString().slice(0, 10)
  const count = getMonthlyPlayDates(isoNow).size
  const stage = stageFor(count)
  const pct = Math.min(100, Math.round((count / 30) * 100))
  const lastPlayed = ACTIVITIES.find((a) => a.id === localStorage.getItem('hima:lastPlayed'))
  const focus = countSkillPlays(getMonthlyPlayRecords(isoNow))
  const focusRows = focus.map((s) => `
    <li class="flex items-center justify-between text-sm font-semibold">
      <span>${s.label}</span>
      <span class="font-extrabold">${s.count}×</span>
    </li>`).join('')

  return renderLayout({
    active: 'progress',
    children: `
      <header class="mb-4">
        <h1 class="text-3xl font-extrabold">Progress</h1>
      </header>
      ${lastPlayed ? `
      <div class="card card-candy-pink mb-4! card-enter">
        <p class="font-bold">Baru selesai main "${lastPlayed.title}"?</p>
        <button id="share-played" class="btn btn-white btn-full mt-3!">
          <i data-lucide="Share2" class="w-5 h-5"></i> Kirim ke Bunda lain
        </button>
      </div>` : ''}
      <div class="card card-candy-mint card-enter text-center">
        <div class="emoji-kid text-6xl">${stage.emoji}</div>
        <p class="mt-2 text-lg font-extrabold">${stage.label}</p>
        <p class="mt-1 text-sm font-semibold">${child.name} sudah bermain ${count}× bulan ini.</p>
      </div>
      <div class="card band-candy-yellow mt-4! card-enter">
        <div class="flex justify-between text-sm font-bold">
          <span>Kebiasaan bermain</span><span>${count}/30 hari</span>
        </div>
        <div class="mt-2 h-5 rounded-full border-2 border-ink bg-white overflow-hidden">
          <div class="h-full bg-candy-yellow transition-all" style="width: ${pct}%"></div>
        </div>
        <p class="mt-3 text-sm font-semibold text-ink/60">
          Konsisten bermain itu yang penting. ${pct >= 100 ? 'Bulan ini luar biasa!' : 'Semangat terus ya!'}
        </p>
      </div>
      ${focusRows ? `
      <div class="card band-candy-lav mt-4! card-enter">
        <h2 class="text-lg font-extrabold">Fokus bulan ini</h2>
        <p class="text-sm text-ink/60">Sidean aktivitas yang paling sering dimainkan.</p>
        <ul class="mt-3 space-y-2">${focusRows}</ul>
      </div>` : ''}
    `
  })
}

export const initProgress = () => {
  document.getElementById('share-played')?.addEventListener('click', () => {
    const id = localStorage.getItem('hima:lastPlayed')
    const activity = ACTIVITIES.find((a) => a.id === id)
    if (activity) shareActivity(activity)
  })
}