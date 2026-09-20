import { setChild } from '../lib/storage'
import { computeAgeMonths, ageBucketFor } from '../data/activities'
import { renderLayout } from '../components/layout'

export const renderOnboarding = () => renderLayout({
  hideNav: true,
  children: `
    <div class="rounded-2xl border-2 border-black bg-[#FACC15] shadow-[4px_4px_0_#111] p-5 mb-6">
      <h1 class="text-2xl font-bold">Hari Ini Main Apa?</h1>
      <p class="font-medium">Setiap hari, satu ide bermain untuk si kecil.</p>
    </div>
    <form id="onboard-form" class="space-y-4">
      <label class="block">
        <span class="font-semibold">Nama si kecil</span>
        <input id="child-name" required type="text" placeholder="mis. Raka"
          class="mt-1 w-full rounded-xl border-2 border-black bg-white px-3 py-2.5 min-h-[44px] font-medium focus:outline-none focus:ring-4 focus:ring-pink-300" />
      </label>
      <label class="block">
        <span class="font-semibold">Tanggal lahir</span>
        <input id="child-birth" required type="date"
          class="mt-1 w-full rounded-xl border-2 border-black bg-white px-3 py-2.5 min-h-[44px] font-medium focus:outline-none focus:ring-4 focus:ring-pink-300" />
      </label>
      <p id="onboard-error" class="hidden text-sm font-semibold text-red-600"></p>
      <button type="submit"
        class="w-full rounded-xl border-2 border-black bg-[#FBCFE8] px-4 py-3 min-h-[48px] font-bold shadow-[4px_4px_0_#111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none">
        Mulai bermain
      </button>
    </form>
  `
})

export const initOnboarding = () => {
  document.getElementById('onboard-form').addEventListener('submit', (e) => {
    e.preventDefault()
    const name = document.getElementById('child-name').value.trim()
    const birth = document.getElementById('child-birth').value
    const months = computeAgeMonths(birth)
    const bucket = ageBucketFor(months)
    const err = document.getElementById('onboard-error')
    if (!name || !birth) { err.textContent = 'Lengkap keduanya ya, Bunda.'; err.classList.remove('hidden'); return }
    if (!bucket || months < 6) {
      err.textContent = 'Aktivitas ini untuk anak 6–24 bulan. Mohon periksa tanggal lahirnya ya.'
      err.classList.remove('hidden')
      return
    }
    setChild({ name, birthDate: birth })
    location.hash = '#/home'
  })
}