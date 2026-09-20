import { setChild } from '../lib/storage'
import { renderLayout } from '../components/layout'

export const BUCKETS = ['6-9', '9-12', '12-18', '18-24']
export const bucketLabel = (bucket) => `${bucket.replace('-', '–')} bulan`

const rangeCard = (bucket) => `
  <button type="button" data-bucket="${bucket}" class="checkin-option w-full rounded-xl border-2 border-black bg-white px-4 py-3 min-h-[44px] font-bold shadow-[4px_4px_0_#111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none">
    ${bucketLabel(bucket)}
  </button>`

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
      <fieldset>
        <legend class="font-semibold">Umur si kecil</legend>
        <p class="text-sm text-black/60 mb-2">Pilih rentang yang paling dekat.</p>
        <div class="grid grid-cols-2 gap-3">${BUCKETS.map(rangeCard).join('')}</div>
      </fieldset>
      <p id="onboard-error" class="hidden text-sm font-semibold text-red-600"></p>
      <button type="submit"
        class="w-full rounded-xl border-2 border-black bg-[#FBCFE8] px-4 py-3 min-h-[48px] font-bold shadow-[4px_4px_0_#111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none">
        Mulai bermain
      </button>
    </form>
  `
})

export const initOnboarding = () => {
  const err = document.getElementById('onboard-error')
  let selected = null
  document.querySelectorAll('[data-bucket]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selected = btn.dataset.bucket
      document.querySelectorAll('[data-bucket]').forEach((b) => b.classList.remove('bg-[#FACC15]'))
      btn.classList.add('bg-[#FACC15]')
    })
  })
  document.getElementById('onboard-form').addEventListener('submit', (e) => {
    e.preventDefault()
    const name = document.getElementById('child-name').value.trim()
    if (!name || !selected) {
      err.textContent = 'Lengkap nama dan pilih umur ya, Bunda.'
      err.classList.remove('hidden')
      return
    }
    setChild({ name, bucket: selected })
    location.hash = '#/home'
  })
}