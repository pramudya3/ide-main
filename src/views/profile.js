import { getChild, exportBackupJSON, importBackupJSON } from '../lib/storage'
import { computeAgeMonths } from '../data/activities'
import { renderLayout } from '../components/layout'

export const renderProfile = () => {
  const child = getChild()
  const months = computeAgeMonths(child.birthDate)
  return renderLayout({
    active: 'profil',
    children: `
      <header class="mb-4">
        <h1 class="text-2xl font-bold">Profil</h1>
      </header>
      <div class="rounded-2xl border-2 border-black bg-white shadow-[4px_4px_0_#111] p-5">
        <div class="flex items-center gap-4">
          <div class="flex h-14 w-14 items-center justify-center rounded-full border-2 border-black bg-[#FACC15] text-2xl font-bold">${child.name[0]?.toUpperCase() ?? '?'}</div>
          <div>
            <p class="text-lg font-bold">${child.name}</p>
            <p class="text-sm font-medium text-black/60">${months} bulan • lahir ${child.birthDate}</p>
          </div>
        </div>
      </div>
      <div class="mt-4 space-y-3">
        <button id="export-btn" class="w-full rounded-xl border-2 border-black bg-[#FCF4D4] px-4 py-3 min-h-[44px] text-left font-bold shadow-[4px_4px_0_#111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none">Export backup</button>
        <label class="block w-full cursor-pointer rounded-xl border-2 border-black bg-[#FCF4D4] px-4 py-3 min-h-[44px] font-bold shadow-[4px_4px_0_#111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none">
          Import backup
          <input id="import-file" type="file" accept="application/json,.json" class="hidden">
        </label>
        <a href="#/onboarding" class="block w-full rounded-xl border-2 border-black bg-white px-4 py-3 min-h-[44px] text-left font-bold shadow-[4px_4px_0_#111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none">Ubah data anak</a>
        <button id="reset-btn" class="w-full rounded-xl border-2 border-red-600 bg-white px-4 py-3 min-h-[44px] text-left font-bold text-red-600">Hapus semua data</button>
      </div>
      <p id="backup-msg" class="mt-3 hidden text-sm font-semibold"></p>
      <p class="mt-6 text-xs font-medium text-black/40">Data tersimpan hanya di perangkat ini. Ekspor berkala untuk berjaga-jaga.</p>
    `
  })
}

export const initProfile = () => {
  document.getElementById('export-btn')?.addEventListener('click', () => {
    const blob = new Blob([exportBackupJSON()], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `main-apa-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    showMsg('Backup berhasil diunduh.', 'text-green-600')
  })

  document.getElementById('import-file')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const res = importBackupJSON(String(reader.result))
      if (res.ok) {
        showMsg('Data berhasil diimpor.', 'text-green-600')
        location.hash = '#/home'
      } else {
        showMsg(res.error ?? 'Import gagal.', 'text-red-600')
        e.target.value = ''
      }
    }
    reader.readAsText(file)
  })

  document.getElementById('reset-btn')?.addEventListener('click', () => {
    if (!confirm('Hapus semua data di perangkat ini?')) return
    localStorage.clear()
    location.hash = '#/onboarding'
  })
}

const showMsg = (text, cls) => {
  const el = document.getElementById('backup-msg')
  el.textContent = text
  el.className = `mt-3 text-sm font-semibold ${cls}`
}