import { getChild, exportBackupJSON, importBackupJSON } from '../lib/storage'
import { renderLayout } from '../components/layout'
import { bucketLabel } from './onboarding'

export const renderProfile = () => {
  const child = getChild()
  return renderLayout({
    active: 'profil',
    children: `
      <header class="mb-4">
        <h1 class="text-3xl font-extrabold">Profil</h1>
      </header>
      <div class="card card-enter">
        <div class="flex items-center gap-4">
          <div class="flex h-14 w-14 items-center justify-center rounded-full border-2 border-ink bg-candy-yellow text-2xl font-extrabold">${child.name[0]?.toUpperCase() ?? '?'}</div>
          <div>
            <p class="text-lg font-extrabold">${child.name}</p>
            <p class="text-sm font-semibold text-ink/60">${bucketLabel(child.bucket)}</p>
          </div>
        </div>
      </div>
      <div class="mt-4 space-y-3">
        <button id="export-btn" class="btn btn-yellow btn-full justify-start text-left">Export backup</button>
        <label class="btn btn-yellow btn-full justify-start text-left cursor-pointer">
          Import backup
          <input id="import-file" type="file" accept="application/json,.json" class="hidden">
        </label>
        <a href="#/onboarding" class="btn btn-white btn-full justify-start text-left">Ubah data anak</a>
        <button id="reset-btn" class="btn btn-white btn-full justify-start text-left text-red-600">Hapus semua data</button>
      </div>
      <p id="backup-msg" class="mt-3 hidden text-sm font-semibold"></p>
      <p class="mt-6 text-xs font-semibold text-ink/40">Data tersimpan hanya di perangkat ini. Ekspor berkala untuk berjaga-jaga.</p>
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