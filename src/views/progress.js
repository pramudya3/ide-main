import { getChild, getMonthlyPlayDates } from '../lib/storage'
import { ACTIVITIES } from '../data/activities'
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

  return renderLayout({
    active: 'progress',
    children: `
      <header class="mb-4">
        <h1 class="text-2xl font-bold">Progress</h1>
      </header>
      ${lastPlayed ? `
      <div class="mb-4 rounded-2xl border-2 border-black bg-[#FCE7F3] shadow-[4px_4px_0_#111] p-4">
        <p class="font-bold">Baru selesai main "${lastPlayed.title}"?</p>
        <button id="share-played" class="mt-3 w-full rounded-xl border-2 border-black bg-[#FBCFE8] px-4 py-3 min-h-[48px] font-bold shadow-[4px_4px_0_#111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none">
          <i data-lucide="Share2" class="w-5 h-5 inline"></i> Kirim ke Bunda lain
        </button>
      </div>` : ''}
      <div class="rounded-2xl border-2 border-black bg-[#DCFCE7] shadow-[4px_4px_0_#111] p-5 text-center">
        <div class="text-6xl">${stage.emoji}</div>
        <p class="mt-2 font-bold">${stage.label}</p>
        <p class="mt-1 text-sm font-medium">${child.name} sudah bermain ${count}× bulan ini.</p>
      </div>
      <div class="mt-4 rounded-2xl border-2 border-black bg-white shadow-[4px_4px_0_#111] p-5">
        <div class="flex justify-between text-sm font-semibold">
          <span>Kebiasaan bermain</span><span>${count}/30 hari</span>
        </div>
        <div class="mt-2 h-5 rounded-full border-2 border-black bg-white overflow-hidden">
          <div class="h-full bg-[#FACC15] transition-all" style="width: ${pct}%"></div>
        </div>
        <p class="mt-3 text-sm font-medium text-black/60">
          Konsisten bermain itu yang penting. ${pct >= 100 ? 'Bulan ini luar biasa!' : 'Semangat terus ya!'}
        </p>
      </div>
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