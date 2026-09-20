import { setChild } from '../lib/storage'
import { renderLayout } from '../components/layout'

export const BUCKETS = ['6-9', '9-12', '12-18', '18-24']
export const bucketLabel = (bucket) => `${bucket.replace('-', '–')} bulan`

const rangeCard = (bucket) => `
  <button type="button" data-bucket="${bucket}" class="checkin-option w-full font-bold">
    ${bucketLabel(bucket)}
  </button>`

export const renderOnboarding = () => renderLayout({
  hideNav: true,
  children: `
    <div class="card card-candy-yellow mb-6">
      <h1 class="text-3xl font-extrabold">Hari Ini Main Apa? 🧸</h1>
      <p class="mt-1 font-semibold">Setiap hari, satu ide bermain untuk si kecil.</p>
    </div>
    <form id="onboard-form" class="space-y-4">
      <label class="block">
        <span class="font-semibold">Nama si kecil</span>
        <input id="child-name" required type="text" placeholder="mis. Raka" class="input mt-1" />
      </label>
      <fieldset>
        <legend class="font-semibold">Umur si kecil</legend>
        <p class="text-sm text-ink/60 mb-2">Pilih rentang yang paling dekat.</p>
        <div class="grid grid-cols-2 gap-3">${BUCKETS.map(rangeCard).join('')}</div>
      </fieldset>
      <p id="onboard-error" class="hidden text-sm font-bold text-red-600"></p>
      <button type="submit" class="btn btn-pink btn-full">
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
      document.querySelectorAll('[data-bucket]').forEach((b) => b.classList.remove('is-selected'))
      btn.classList.add('is-selected')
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