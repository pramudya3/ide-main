import { useRef, useState } from 'react'
import { AppShell } from '../components/AppShell'
import { Btn, Card, PageHeader } from '../components/Ui'
import { bucketLabel } from '../lib/child'
import { navigate } from '../router/useHashRoute'
import { clearAllData, exportBackupJSON, importBackupJSON } from '../store/store'
import { useChild } from '../store/useStore'

export const Profile = () => {
  const child = useChild()
  const fileRef = useRef<HTMLInputElement>(null)
  const [msg, setMsg] = useState('')
  const [msgOk, setMsgOk] = useState(true)

  const showMsg = (text: string, ok: boolean) => {
    setMsg(text)
    setMsgOk(ok)
  }

  const onExport = () => {
    const blob = new Blob([exportBackupJSON()], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `main-apa-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    showMsg('Cadangan berhasil diunduh.', true)
  }

  const onImportFile = (file: File | undefined) => {
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const res = importBackupJSON(String(reader.result))
      if (res.ok) {
        showMsg('Data berhasil diimpor.', true)
        navigate('#/home')
      } else {
        showMsg(res.error ?? 'Import gagal.', false)
        if (fileRef.current) fileRef.current.value = ''
      }
    }
    reader.readAsText(file)
  }

  const onReset = () => {
    if (!window.confirm('Hapus semua data di perangkat ini?')) return
    void clearAllData().then(() => navigate('#/onboarding'))
  }

  return (
    <AppShell active="profil">
      <PageHeader title="Profil" />
      <Card>
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-ink bg-candy-yellow text-2xl font-extrabold">
            {child?.name[0]?.toUpperCase() ?? '?'}
          </div>
          <div>
            <p className="text-lg font-extrabold">{child?.name ?? '—'}</p>
            <p className="text-sm font-semibold text-ink/60">{child ? bucketLabel(child.bucket) : '—'}</p>
          </div>
        </div>
      </Card>
      <div className="mt-4 space-y-3">
        <Btn color="yellow" full className="justify-start text-left" onClick={onExport}>
          Unduh cadangan
        </Btn>
        <Btn color="yellow" full className="justify-start text-left" onClick={() => fileRef.current?.click()}>
          Impor cadangan
        </Btn>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          className="hidden"
          onChange={(e) => onImportFile(e.target.files?.[0])}
        />
        <Btn color="white" full className="justify-start text-left" href="#/onboarding">
          Ubah data anak
        </Btn>
        <Btn color="white" full className="justify-start text-left text-red-600" onClick={onReset}>
          Hapus semua data
        </Btn>
      </div>
      {msg ? <p className={`mt-3 text-sm font-semibold ${msgOk ? 'text-green-600' : 'text-red-600'}`}>{msg}</p> : null}
      <p className="mt-6 text-xs font-semibold text-ink/40">Data tersimpan hanya di perangkat ini. Unduh cadangan berkala untuk berjaga-jaga.</p>
    </AppShell>
  )
}
