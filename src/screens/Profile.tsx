import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { AppShell } from '../components/AppShell'
import { Btn, Card, ConfirmModal, Field, PageHeader, SectionLabel } from '../components/Ui'
import { bucketLabel, bucketForMonths, birthDateRange, monthsBetween } from '../lib/child'
import { DURATIONS, DurationPills, HOME_ITEMS, ItemsGrid } from '../components/ChildDefaults'
import { DatePicker } from '../components/DatePicker'
import type { Child } from '../lib/types'
import { navigate } from '../router/useHashRoute'
import { addChild, clearAllData, exportBackupJSON, importBackupJSON, isoToday, removeChild, updateChild } from '../store/store'
import { useActiveChildren, useChildren, useConsent, useIsPro } from '../store/useStore'
import { PaywallModal } from '../components/PaywallModal'
import { InstallModal } from '../components/InstallModal'
import { useAuth } from '../store/useAuth'
import { deleteCloudDataForUser, withTimeout } from '../lib/supabase'
import { DATA_CONTACT_EMAIL } from '../data/legal'

export const Profile = () => {
  const { user, loginWithGoogle, logout, isConfigured: hasSupabase } = useAuth()
  const isPro = useIsPro()
  const consent = useConsent()
  const [paywallOpen, setPaywallOpen] = useState(false)
  const [installOpen, setInstallOpen] = useState(false)
  const fileRef = useRef<HTMLInputElement | null>(null)

  const children = useChildren()
  const active = useActiveChildren()
  const [msg, setMsg] = useState('')
  const [msgOk, setMsgOk] = useState(true)
  const [showAdd, setShowAdd] = useState(false)
  const [name, setName] = useState('')
  const [birthDate, setBirthDate] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editDuration, setEditDuration] = useState('10')
  const [editItems, setEditItems] = useState<string[]>([])

  const [confirmConfig, setConfirmConfig] = useState<{
    open: boolean
    title: string
    message: string
    confirmText: string
    isDestructive: boolean
    onConfirm: () => void
  }>({
    open: false,
    title: '',
    message: '',
    confirmText: 'Ya, Lanjutkan',
    isDestructive: false,
    onConfirm: () => {}
  })

  const showMsg = (text: string, ok: boolean) => {
    setMsg(text)
    setMsgOk(ok)
  }

  const onDownload = () => {
    try {
      const blob = new Blob([exportBackupJSON()], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'idemain-backup.json'
      document.body.appendChild(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
      showMsg('Data berhasil diunduh.', true)
    } catch {
      showMsg('Gagal mengunduh data.', false)
    }
  }

  const onRestore = () => {
    setConfirmConfig({
      open: true,
      title: 'Pulihkan dari Cadangan?',
      message: 'Data di perangkat ini akan diganti dengan isi berkas cadangan. Lanjut pilih berkas?',
      confirmText: 'Ya, Pilih Berkas',
      isDestructive: false,
      onConfirm: () => {
        setConfirmConfig((prev) => ({ ...prev, open: false }))
        fileRef.current?.click()
      }
    })
  }

  const onRestoreFile = async (file: File | undefined) => {
    if (!file) return
    try {
      const text = await file.text()
      const res = importBackupJSON(text)
      showMsg(res.ok ? 'Cadangan berhasil dipulihkan.' : (res.error ?? 'Gagal memulihkan cadangan.'), res.ok)
    } catch {
      showMsg('Gagal membaca berkas cadangan.', false)
    }
  }

  const onDeleteLocal = () => {
    setConfirmConfig({
      open: true,
      title: 'Hapus Data di Perangkat Ini?',
      message: 'Seluruh profil anak dan riwayat bermain di perangkat ini akan dihapus permanen. Cadangan cloud (bila pernah masuk Google) tidak ikut terhapus.',
      confirmText: 'Ya, Hapus',
      isDestructive: true,
      onConfirm: async () => {
        setConfirmConfig((prev) => ({ ...prev, open: false }))
        await clearAllData()
        navigate('#/onboarding')
      }
    })
  }

  const onDeleteCloud = () => {
    if (!hasSupabase || !user) {
      showMsg('Masuk dengan Google dulu untuk menghapus data cloud.', false)
      return
    }
    const uid = user.id
    setConfirmConfig({
      open: true,
      title: 'Hapus Akun dan Data Cloud?',
      message: 'Data anak, riwayat bermain, dan status Pro di cloud akan dihapus permanen dan tidak bisa dikembalikan. Lanjut?',
      confirmText: 'Ya, Lanjut',
      isDestructive: true,
      onConfirm: () => {
        setConfirmConfig({
          open: true,
          title: 'Terakhir: yakin dihapus semua?',
          message: 'Tekan Hapus Permanen untuk menghapus seluruh data cloud dan keluar dari akun.',
          confirmText: 'Hapus Permanen',
          isDestructive: true,
          onConfirm: async () => {
            setConfirmConfig((prev) => ({ ...prev, open: false }))
            try {
              await withTimeout(deleteCloudDataForUser(uid), 15000)
            } catch {
              showMsg('Gagal menghapus data cloud. Coba lagi saat online.', false)
              return
            }
            try {
              await withTimeout(logout(), 10000)
            } catch {
            }
            await clearAllData()
            navigate('#/onboarding')
          }
        })
      }
    })
  }
  const onLogout = () => {
    setConfirmConfig({
      open: true,
      title: 'Keluar dari Akun?',
      message: 'Data anak dan riwayat main Anda sudah tersimpan aman di akun Google ini. Perangkat ini akan dibersihkan dan kembali ke halaman awal.',
      confirmText: 'Ya, Keluar',
      isDestructive: false,
      onConfirm: async () => {
        setConfirmConfig((prev) => ({ ...prev, open: false }))
        try {
          await withTimeout(logout(), 10000)
        } catch {
        }
        await clearAllData()
        navigate('#/onboarding')
      }
    })
  }

  const submitAdd = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !birthDate) {
      showMsg('Lengkapi nama dan tanggal lahir ya, Bunda.', false)
      return
    }
    const bucket = bucketForMonths(monthsBetween(birthDate, isoToday()))
    if (!bucket) {
      showMsg('Umur si kecil belum masuk rentang 6–24 bulan.', false)
      return
    }
    addChild({ name: name.trim(), bucket, birthDate })
    setName('')
    setBirthDate('')
    setShowAdd(false)
    showMsg('Anak berhasil ditambahkan.', true)
  }

  const onRemove = (id: string, childName: string) => {
    setConfirmConfig({
      open: true,
      title: `Hapus Profil ${childName}?`,
      message: `Seluruh riwayat bermain dan catatan bersama ${childName} akan ikut terhapus.`,
      confirmText: 'Ya, Hapus Anak',
      isDestructive: true,
      onConfirm: () => {
        setConfirmConfig((prev) => ({ ...prev, open: false }))
        const wasLast = children.length <= 1
        removeChild(id)
        if (wasLast) navigate('#/onboarding')
      }
    })
  }

  const defaultsLine = (c: Child): string | null => {
    const parts: string[] = []
    const d = DURATIONS.find((x) => x.v === c.defaultDuration)
    if (d) parts.push(`maks. ${d.label}`)
    if (c.items?.length) parts.push(HOME_ITEMS.filter((i) => c.items!.includes(i.v)).map((i) => i.label).join(', '))
    return parts.length ? parts.join(' · ') : null
  }

  const startEdit = (c: Child) => {
    setEditingId(c.id)
    setEditDuration(c.defaultDuration ?? '10')
    setEditItems(c.items ?? [])
  }

  const saveEdit = (id: string) => {
    updateChild(id, { defaultDuration: editDuration, items: editItems })
    setEditingId(null)
    showMsg('Bawaan berhasil diubah.', true)
  }

  useEffect(() => {
    if (user && sessionStorage.getItem('open_paywall_after_login') === 'true') {
      sessionStorage.removeItem('open_paywall_after_login')
      setPaywallOpen(true)
    }
  }, [user])

  const [loginLoading, setLoginLoading] = useState(false)

  const handleBuyPro = async () => {
    if (loginLoading) return
    if (hasSupabase && !user) {
      setLoginLoading(true)
      try {
        sessionStorage.setItem('open_paywall_after_login', 'true')
        await loginWithGoogle()
      } catch (err: unknown) {
        try {
          sessionStorage.removeItem('open_paywall_after_login')
        } catch {}
        setLoginLoading(false)
        showMsg(err instanceof Error ? err.message : 'Gagal masuk dengan Google', false)
      }
      return
    }
    setPaywallOpen(true)
  }

  return (
    <AppShell active="profil">
      <PageHeader
        title="Profil"
        rightElement={
          hasSupabase && user ? (
            (user.user_metadata?.avatar_url || user.user_metadata?.picture) ? (
              <img
                src={user.user_metadata.avatar_url || user.user_metadata.picture}
                alt={user.email || 'Avatar'}
                className="w-10 h-10 rounded-full border-2 border-ink object-cover shadow-[2px_2px_0px_rgba(45,42,38,1)]"
              />
            ) : (
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-black bg-candy-peach border-2 border-ink shadow-[2px_2px_0px_rgba(45,42,38,1)]">
                {user.email?.slice(0, 1).toUpperCase() || '👤'}
              </div>
            )
          ) : null
        }
      />

      {/* Google Account Card - Hanya tampil jika user sudah masuk */}
      {hasSupabase && user ? (
        <div className="card mb-4 p-4 bg-white border border-border-subtle rounded-3xl shadow-[0_4px_16px_rgba(0,0,0,0.03)]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {(user.user_metadata?.avatar_url || user.user_metadata?.picture) ? (
                <img
                  src={user.user_metadata.avatar_url || user.user_metadata.picture}
                  alt={user.email || 'Avatar'}
                  className="w-10 h-10 rounded-full border-2 border-ink object-cover"
                />
              ) : (
                <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-xl bg-paper border border-border-subtle">
                  👤
                </div>
              )}
              <div>
                <p className="font-black text-sm text-ink">
                  {user.user_metadata?.full_name || 'Akun Google'}
                </p>
                <p className="text-xs font-bold text-ink/60">
                  {user.email}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onLogout}
              className="checkin-option px-3 py-1.5 text-xs font-bold rounded-xl"
            >
              Keluar
            </button>
          </div>
        </div>
      ) : null}

      {/* Pro Membership Card */}
      <div className="card mb-4 p-4 bg-white border border-border-subtle rounded-3xl shadow-[0_4px_16px_rgba(0,0,0,0.03)]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-xl bg-candy-yellow/40 border border-amber-200">
              {isPro ? '✨' : '🧸'}
            </div>
            <div>
              <p className="font-black text-base text-ink">
                {isPro ? 'Versi Pro Aktif' : 'Versi Uji Coba (Gratis)'}
              </p>
              <p className="text-xs font-bold text-ink/60 mt-0.5">
                {isPro ? 'Semua 250+ ide bermain terbuka' : 'Terbuka 2 ide bermain tiap umur'}
              </p>
            </div>
          </div>
          {isPro ? (
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-black">
              AKTIF
            </span>
          ) : (
            <button
              type="button"
              onClick={handleBuyPro}
              disabled={loginLoading}
              className="btn btn-yellow text-xs font-black px-3.5 py-1.5 rounded-xl shadow-xs shrink-0 flex items-center gap-1.5 disabled:opacity-75"
            >
              {loginLoading ? (
                <span className="w-3.5 h-3.5 rounded-full border-2 border-ink/20 border-t-ink animate-spin shrink-0" />
              ) : null}
              <span>{loginLoading ? 'Menghubungkan...' : hasSupabase && !user ? 'Masuk & Beli Pro' : 'Beli Pro'}</span>
            </button>
          )}
        </div>

        {!isPro && hasSupabase && !user ? (
          <div className="mt-2.5 pt-2.5 border-t border-border-subtle">
            <p className="text-[11px] font-bold text-ink/65 leading-relaxed">
              💡 Untuk mengaktifkan fitur Pro dan menyimpan riwayat bermain selamanya, silakan masuk terlebih dahulu dengan akun Google Anda.
            </p>
          </div>
        ) : null}
      </div>

      <Card>
        <SectionLabel>Data dan Privasi</SectionLabel>
        <p className="mt-1.5 text-sm font-medium leading-relaxed text-ink/70">
          Data tersimpan di perangkat ini{hasSupabase && user ? ' dan dicadangkan ke akun Google Bunda' : ''}. Bunda bisa mengunduh atau menghapusnya kapan saja.
        </p>
        {consent ? (
          <p className="mt-1 text-xs font-bold text-ink/50">
            Persetujuan privasi v{consent.v} · {consent.at.slice(0, 10)}
          </p>
        ) : null}
        <div className="mt-3 flex gap-2">
          <Btn color="white" className="flex-1 min-h-[44px] text-sm" onClick={onDownload}>
            Unduh data saya
          </Btn>
          <Btn color="white" className="flex-1 min-h-[44px] text-sm" onClick={onRestore}>
            Pulihkan cadangan
          </Btn>
        </div>
        <input
          ref={fileRef}
          type="file"
          accept=".json,application/json"
          className="hidden"
          aria-label="Pilih berkas cadangan"
          onChange={(e) => {
            void onRestoreFile(e.target.files?.[0])
            e.target.value = ''
          }}
        />
        <div className="mt-2 flex gap-2">
          <Btn color="white" className="flex-1 min-h-[44px] text-sm text-red-600" onClick={onDeleteLocal}>
            Hapus data perangkat
          </Btn>
        </div>
        {hasSupabase && user ? (
          <button
            type="button"
            onClick={onDeleteCloud}
            className="mt-2 w-full min-h-[44px] rounded-xl text-sm font-bold text-red-600 underline"
          >
            Hapus akun dan data cloud permanen
          </button>
        ) : null}
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs font-bold">
          <a href="#/privasi" className="underline text-ink/70">Kebijakan Privasi</a>
          <a href="#/syarat" className="underline text-ink/70">Syarat dan Ketentuan</a>
          <a href={`mailto:${DATA_CONTACT_EMAIL}`} className="underline text-ink/70">Hubungi {DATA_CONTACT_EMAIL}</a>
        </div>
      </Card>

      <Card>
        <SectionLabel>Anak</SectionLabel>
        <ul className="mt-2 space-y-3">
          {children.map((c) => {
            const line = defaultsLine(c)
            const editing = editingId === c.id
            return (
              <li key={c.id} className="rounded-2xl border-2 border-ink/10 p-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-candy-yellow text-xl font-extrabold">
                    {c.name[0]?.toUpperCase() ?? '?'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-lg font-black leading-tight text-ink">{c.name}</p>
                    <p className="text-sm font-bold text-ink/70 mt-0.5">
                      {c.birthDate ? `Umur ${monthsBetween(c.birthDate, isoToday())} bulan` : bucketLabel(c.bucket)}
                      {active.some((a) => a.id === c.id) ? ' · Ikut main' : ''}
                    </p>
                    {line ? <p className="text-xs font-semibold text-ink/50">Bawaan: {line}</p> : null}
                  </div>
                </div>
                {editing ? (
                  <div className="mt-3 space-y-3 border-t-2 border-ink/10 pt-3">
                    <div>
                      <SectionLabel>Waktu bermain</SectionLabel>
                      <div className="mt-1.5">
                        <DurationPills value={editDuration} onChange={setEditDuration} />
                      </div>
                    </div>
                    <div>
                      <SectionLabel>Benda di rumah</SectionLabel>
                      <div className="mt-1.5">
                        <ItemsGrid
                          values={editItems}
                          onToggle={(v) => setEditItems((prev) => (prev.includes(v) ? prev.filter((x) => x !== v) : [...prev, v]))}
                        />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Btn color="yellow" className="flex-1" onClick={() => saveEdit(c.id)}>
                        Simpan
                      </Btn>
                      <Btn color="white" className="px-3" onClick={() => setEditingId(null)}>
                        Batal
                      </Btn>
                    </div>
                  </div>
                ) : (
                  <div className="mt-2 flex gap-2">
                    <Btn color="white" className="flex-1 min-h-[44px] text-sm" onClick={() => startEdit(c)}>
                      Ubah bawaan
                    </Btn>
                    <Btn
                      color="white"
                      className="px-3 min-h-[44px] text-sm text-red-600"
                      onClick={() => onRemove(c.id, c.name)}
                    >
                      Hapus
                    </Btn>
                  </div>
                )}
              </li>
            )
          })}
        </ul>
        {showAdd ? (
          <form onSubmit={submitAdd} className="mt-4 space-y-3 border-t-2 border-ink/10 pt-4">
            <Field label="Siapa nama si kecil?">
              <input
                id="profile-child-name"
                type="text"
                placeholder="mis. Dinda"
                className="input"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </Field>
            <Field label="Kapan tanggal lahirnya?">
              <DatePicker
                id="profile-child-birthdate"
                min={birthDateRange(isoToday()).min}
                max={birthDateRange(isoToday()).max}
                value={birthDate}
                onChange={setBirthDate}
              />
            </Field>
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
      <div className="mt-4 space-y-2.5">
        <button
          type="button"
          onClick={() => setInstallOpen(true)}
          className="btn btn-white w-full min-h-[48px] rounded-2xl text-xs font-black flex items-center justify-between px-4 shadow-[0_2px_0px_rgba(45,42,38,1)] text-ink"
        >
          <span className="flex items-center gap-2">
            <span>📱</span>
            <span>Cara Pasang Aplikasi di HP</span>
          </span>
          <span className="text-ink/40">›</span>
        </button>
      </div>
      {msg ? <p className={`mt-3 text-sm font-semibold ${msgOk ? 'text-green-600' : 'text-red-600'}`}>{msg}</p> : null}
      <p className="mt-6 text-xs font-semibold text-ink/40">
        Data tersimpan di perangkat (bisa offline) dan otomatis tersinkronisasi ke akun Google Anda saat terhubung internet.
      </p>

      <ConfirmModal
        open={confirmConfig.open}
        title={confirmConfig.title}
        message={confirmConfig.message}
        confirmText={confirmConfig.confirmText}
        isDestructive={confirmConfig.isDestructive}
        onConfirm={confirmConfig.onConfirm}
        onCancel={() => setConfirmConfig((prev) => ({ ...prev, open: false }))}
      />

      <PaywallModal
        open={paywallOpen}
        onClose={() => setPaywallOpen(false)}
      />

      <InstallModal
        open={installOpen}
        onClose={() => setInstallOpen(false)}
      />
    </AppShell>
  )
}
