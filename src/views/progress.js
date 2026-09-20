import { getChild, getMonthlyPlayDates } from '../lib/storage'
import { renderLayout } from '../components/layout'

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

  return renderLayout({
    active: 'progress',
    children: `
      <header class="mb-4">
        <h1 class="text-2xl font-bold">Progress</h1>
      </header>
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