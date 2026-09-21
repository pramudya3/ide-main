import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { AppShell } from '../components/AppShell'
import { Btn, Card, Field, PageHeader, SectionLabel } from '../components/Ui'
import { BUCKETS, bucketLabel } from '../lib/child'
import type { Bucket } from '../lib/types'
import { navigate } from '../router/useHashRoute'
import { addChild, clearAllData, exportBackupJSON, importBackupJSON, removeChild } from '../store/store'
import { useActiveChildren, useChildren } from '../store/useStore'

export const Profile = () => {
  const children = useChildren()
  const active = useActiveChildren()
  const fileRef = useRef<HTMLInputElement>(null)
  const [msg, setMsg] = useState('')
  const [msgOk, setMsgOk] = useState(true)
  const [showAdd, setShowAdd] = useState(false)
  const [name, setName] = useState('')
  const [bucket, setBucket] = useState<Bucket | null>(null)

  const showMsg = (text: string, ok: boolean) => {
    setMsg(text)
    setMsgOk(ok)
  }

  const onExport = () => {
    const blob = new Blob([exportBackupJSON()], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `idemain-backup-${new Date().toISOString().slice(0, 10)}.json`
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

  const submitAdd = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !bucket) {
      showMsg('Lengkap nama dan pilih umur ya, Bunda.', false)
      return
    }
    addChild({ name: name.trim(), bucket })
    setName('')
    setBucket(null)
    setShowAdd(false)
    showMsg('Anak berhasil ditambahkan.', true)
  }

  const onRemove = (id: string, childName: string) => {
    if (!window.confirm(`Hapus ${childName} beserta catatannya?`)) return
    const wasLast = children.length <= 1
    removeChild(id)
    if (wasLast) navigate('#/onboarding')
  }

  return (
    <AppShell active="profil">
      <PageHeader title="Profil" />
      <Card>
        <SectionLabel>Anak</SectionLabel>
        <ul className="mt-2 space-y-2">
          {children.map((c) => (
            <li key={c.id} className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-candy-yellow text-xl font-extrabold">
                {c.name[0]?.toUpperCase() ?? '?'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-extrabold leading-tight">{c.name}</p>
                <p className="text-sm font-semibold text-ink/60">
                  {bucketLabel(c.bucket)}
                  {active.some((a) => a.id === c.id) ? ' · Ikut main' : ''}
                </p>
              </div>
              <Btn
                color="white"
                className="px-3 min-h-[44px] text-sm text-red-600"
                onClick={() => onRemove(c.id, c.name)}
              >
                Hapus
              </Btn>
            </li>
          ))}
        </ul>
        {showAdd ? (
          <form onSubmit={submitAdd} className="mt-4 space-y-3 border-t-2 border-ink/10 pt-4">
            <Field label="Nama si kecil">
              <input
                id="profile-child-name"
                type="text"
                placeholder="mis. Dinda"
                className="input"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </Field>
            <div>
              <SectionLabel>Umur si kecil</SectionLabel>
              <div className="grid grid-cols-2 gap-2 mt-1.5">
                {BUCKETS.map((b) => (
                  <button
                    key={b}
                    type="button"
                    data-bucket={b}
                    onClick={() => setBucket(b)}
                    className={`checkin-option w-full font-bold${bucket === b ? ' is-selected' : ''}`}
                  >
                    {bucketLabel(b)}
                  </button>
                ))}
              </div>
            </div>
            <Btn color="pink" full type="submit">
              Simpan anak
            </Btn>
          </form>
        ) : (
          <Btn color="white" full className="mt-4" onClick={() => setShowAdd(true)}>
            Tambah anak
          </Btn>
        )}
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
        <Btn color="white" full className="justify-start text-left text-red-600" onClick={onReset}>
          Hapus semua data
        </Btn>
      </div>
      {msg ? <p className={`mt-3 text-sm font-semibold ${msgOk ? 'text-green-600' : 'text-red-600'}`}>{msg}</p> : null}
      <p className="mt-6 text-xs font-semibold text-ink/40">Data tersimpan hanya di perangkat ini. Unduh cadangan berkala untuk berjaga-jaga.</p>
    </AppShell>
  )
}
