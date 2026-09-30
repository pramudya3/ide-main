import { useEffect, useState } from 'react'
import { AppShell } from '../components/AppShell'
import { ConfirmModal } from '../components/Ui'
import { ParentChild, Pengaturan, Semangat } from '../components/icons'
import { allLibraryActivities } from '../lib/filter'
import { bucketLabel, bucketForMonths, monthsBetween } from '../lib/child'
import { canAddChild } from '../lib/pro'
import { syncProFromCloud } from '../lib/proSync'
import { DURATIONS, HOME_ITEMS } from '../components/ChildDefaults'
import { ChildModal } from '../components/ChildModal'
import type { Child } from '../lib/types'
import { navigate } from '../router/useHashRoute'
import { addChild, clearAllData, clearWorkspace, getLocalDataAvailable, importLocalData, isoToday, removeChild, updateChild } from '../store/store'
import { useActiveChildren, useChildren, useConsent, useIsPro, useOutboxCount, useStorageError } from '../store/useStore'
import { PaywallModal } from '../components/PaywallModal'
import { InstallModal } from '../components/InstallModal'
import { useAuth } from '../store/useAuth'
import { deleteCloudDataForUser } from '../lib/supabase'
import { syncNow } from '../store/sync'
import { DATA_CONTACT_EMAIL } from '../data/legal'

export const Profile = () => {
  const { user, loginWithGoogle, logout, cachedAccount, isConfigured: hasSupabase } = useAuth()
  const isPro = useIsPro()
  const consent = useConsent()
  const [paywallOpen, setPaywallOpen] = useState(false)
  const [installOpen, setInstallOpen] = useState(false)
  const [localImportAvailable, setLocalImportAvailable] = useState(false)
  const [loginLoading, setLoginLoading] = useState(false)
  const outboxCount = useOutboxCount()
  const storageError = useStorageError()

  const children = useChildren()
  const active = useActiveChildren()
  const [msg, setMsg] = useState('')
  const [msgOk, setMsgOk] = useState(true)
  const [childModalOpen, setChildModalOpen] = useState(false)
  const [editingChild, setEditingChild] = useState<Child | null>(null)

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

  const openCreateModal = () => {
    if (!canAddChild(children.length, isPro)) {
      setPaywallOpen(true)
      return
    }
    setEditingChild(null)
    setChildModalOpen(true)
  }

  const openEditModal = (c: Child) => {
    setEditingChild(c)
    setChildModalOpen(true)
  }

  const handleSaveChild = (data: {
    name: string
    birthDate: string
    defaultDuration?: string
    items?: string[]
  }) => {
    const bucket = bucketForMonths(monthsBetween(data.birthDate, isoToday()))
    if (!bucket) {
      showMsg('Umur si kecil belum masuk rentang 6 bulan – 5 tahun.', false)
      return
    }

    if (editingChild) {
      updateChild(editingChild.id, {
        name: data.name,
        birthDate: data.birthDate,
        bucket,
        defaultDuration: data.defaultDuration,
        items: data.items
      })
      showMsg('Profil si kecil berhasil diperbarui.', true)
    } else {
      if (!canAddChild(children.length, isPro)) {
        setChildModalOpen(false)
        setEditingChild(null)
        setPaywallOpen(true)
        return
      }
      addChild({
        name: data.name,
        birthDate: data.birthDate,
        bucket,
        defaultDuration: data.defaultDuration,
        items: data.items
      })
      showMsg('Profil si kecil berhasil ditambahkan.', true)
    }

    setChildModalOpen(false)
    setEditingChild(null)
  }

  const onDeleteLocal = () => {
    setConfirmConfig({
      open: true,
      title: 'Hapus Data di HP Ini?',
      message: 'Profil anak dan riwayat bermain di HP ini akan dihapus. Data cadangan di akun Google Bunda (bila pernah masuk) tetap aman dan bisa dimuat ulang.',
      confirmText: 'Ya, Hapus',
      isDestructive: true,
      onConfirm: async () => {
        setConfirmConfig((prev) => ({ ...prev, open: false }))
        try {
          await clearAllData()
          navigate('#/onboarding')
        } catch {
          showMsg('Data lokal belum berhasil dihapus. Tutup tab lain lalu coba lagi.', false)
        }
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
      title: 'Hapus Seluruh Data Permanen?',
      message: 'Data anak, riwayat bermain, riwayat pembayaran, dan status Pro Bunda akan dihapus permanen dari cloud dan tidak bisa dikembalikan. Bunda juga akan keluar dari akun di HP ini.',
      confirmText: 'Ya, Lanjut',
      isDestructive: true,
      onConfirm: () => {
        setConfirmConfig({
          open: true,
          title: 'Terakhir: Yakin Hapus Semua?',
          message: 'Termasuk status Pro yang sudah dibeli. Akun Google Bunda sendiri tidak dihapus, hanya data Ide Main. Tekan Hapus Permanen untuk lanjut.',
          confirmText: 'Hapus Permanen',
          isDestructive: true,
          onConfirm: async () => {
            setConfirmConfig((prev) => ({ ...prev, open: false }))
            try {
              await deleteCloudDataForUser(uid)
            } catch {
              showMsg('Gagal menghapus data cloud. Coba lagi saat online.', false)
              return
            }
            try {
              await logout()
            } catch {
              showMsg('Data cloud sudah dihapus, tetapi sesi akun belum keluar. Coba lagi saat online.', false)
              return
            }
            await clearWorkspace(uid)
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
        if (typeof navigator !== 'undefined' && navigator.onLine === false) {
          setConfirmConfig((prev) => ({ ...prev, open: false }))
          showMsg('Sambungkan internet dulu untuk keluar. Data si kecil tetap aman di perangkat ini.', false)
          return
        }
        setConfirmConfig((prev) => ({ ...prev, open: false }))
        if (user) {
          const synced = await syncNow(user.id)
          if (!synced) {
            showMsg('Perubahan belum berhasil tersinkron. Sambungkan internet lalu coba lagi.', false)
            return
          }
        }
        try {
          await logout()
        } catch {
          showMsg('Gagal keluar dari akun. Coba lagi saat online.', false)
          return
        }
        if (user) await clearWorkspace(user.id)
        navigate('#/onboarding')
      }
    })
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
        removeChild(id)
        showMsg(`Profil ${childName} berhasil dihapus.`, true)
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

  useEffect(() => {
    if (user && sessionStorage.getItem('open_paywall_after_login') === 'true') {
      sessionStorage.removeItem('open_paywall_after_login')
      setLoginLoading(false)
      if (!isPro) setPaywallOpen(true)
    }
  }, [user, isPro])

  useEffect(() => {
    void syncProFromCloud(user?.id, isPro)
  }, [user?.id, isPro])

  useEffect(() => {
    if (!user) {
      setLocalImportAvailable(false)
      return
    }
    void getLocalDataAvailable().then(setLocalImportAvailable)
  }, [user])

  const handleImportLocal = async () => {
    try {
      const imported = await importLocalData(user?.id)
      setLocalImportAvailable(!imported)
      showMsg(imported ? 'Data dari perangkat berhasil dimasukkan ke akun.' : 'Tidak ada data lokal yang perlu diimpor.', imported)
    } catch {
      showMsg('Data lokal belum berhasil diimpor. Coba lagi.', false)
    }
  }

  const handleBuyPro = async () => {
    if (isPro || loginLoading) return
    if (hasSupabase && !user) {
      setLoginLoading(true)
      try {
        sessionStorage.setItem('open_paywall_after_login', 'true')
        await loginWithGoogle()
        setLoginLoading(false)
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
      <header className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-ink/10 bg-candy-lav/70" aria-hidden="true">
            <Pengaturan className="h-7 w-7 text-ink" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-black uppercase tracking-wide text-ink/50">Pengaturan Akun</p>
            <h1 className="truncate text-xl font-black text-ink">Profil</h1>
          </div>
        </div>
        {hasSupabase && user ? (
          (user.user_metadata?.avatar_url || user.user_metadata?.picture) ? (
            <img
              src={user.user_metadata.avatar_url || user.user_metadata.picture}
              alt={user.email || 'Avatar'}
              className="w-11 h-11 rounded-2xl border border-border-subtle object-cover shrink-0"
            />
          ) : (
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-2 border-ink bg-candy-yellow text-base font-black">
              {user.email?.slice(0, 1).toUpperCase() || 'B'}
            </div>
          )
        ) : (
          <span className="rounded-full border border-border-subtle bg-white px-3 py-1.5 text-xs font-black text-ink shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
            {children.length} anak
          </span>
        )}
      </header>

      {msg ? (
        <div
          className={`card mb-4 p-4 text-xs font-black card-enter ${
            msgOk ? 'bg-candy-mint/40 border-pine/15 text-pine-deep' : 'bg-candy-pink/30 text-ink'
          }`}
        >
          <span className="flex items-center justify-between gap-2">
            <span>{msg}</span>
            <button type="button" onClick={() => setMsg('')} aria-label="Tutup pesan" className="flex min-h-[44px] min-w-[44px] items-center justify-center text-sm font-black px-1">
              ✕
            </button>
          </span>
        </div>
      ) : null}

      {storageError ? (
        <div className="card mb-4 p-4 text-xs font-black bg-candy-pink/30 text-ink">
          {storageError}
        </div>
      ) : null}

      {user && outboxCount > 0 ? (
        <div className="card mb-4 p-4 text-xs font-black bg-candy-yellow/40 text-ink">
          {outboxCount} perubahan menunggu sinkronisasi. Data tetap tersimpan di perangkat.
        </div>
      ) : null}

      {user && localImportAvailable ? (
        <div className="card mb-4 p-5 bg-candy-mint/40">
          <p className="font-black text-sm text-ink">Ada data anak di perangkat ini</p>
          <p className="text-xs font-bold text-ink/60 mt-1 leading-relaxed">Masukkan data lokal ke akun ini agar bisa dicadangkan di perangkat lain?</p>
          <div className="flex gap-2 mt-3">
            <button type="button" className="btn btn-mint flex-1 min-h-[44px] text-xs" onClick={() => void handleImportLocal()}>
              Masukkan
            </button>
            <button type="button" className="btn btn-white flex-1 min-h-[44px] text-xs" onClick={() => setLocalImportAvailable(false)}>
              Nanti
            </button>
          </div>
        </div>
      ) : null}

      {/* Google Account Card - Hanya tampil jika user sudah masuk */}
      {hasSupabase && user ? (
        <div className="card mb-4 p-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              {(user.user_metadata?.avatar_url || user.user_metadata?.picture) ? (
                <img
                  src={user.user_metadata.avatar_url || user.user_metadata.picture}
                  alt={user.email || 'Avatar'}
                  className="w-12 h-12 rounded-2xl border border-border-subtle object-cover"
                />
              ) : (
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-ink bg-candy-yellow text-base font-black">
                  {user.email?.slice(0, 1).toUpperCase() || 'B'}
                </div>
              )}
              <div className="min-w-0">
                <p className="truncate font-black text-sm text-ink">
                  {user.user_metadata?.full_name || 'Akun Google'}
                </p>
                <p className="truncate text-xs font-bold text-ink/60">
                  {user.email}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onLogout}
              className="checkin-option px-3.5 min-h-[44px] text-xs font-extrabold rounded-2xl shrink-0"
            >
              Keluar
            </button>
          </div>
        </div>
      ) : null}

      <div className="card mb-4 p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-ink/10 bg-candy-yellow/40">
              <Semangat className="h-8 w-8" />
            </div>
            <div className="min-w-0">
              <p className="font-black text-base text-ink leading-snug">
                {isPro ? 'Versi Pro Aktif' : 'Versi Uji Coba (Gratis)'}
              </p>
              <p className="text-xs font-bold text-ink/60 mt-0.5">
                {isPro ? `Semua ${allLibraryActivities().length} ide bermain terbuka` : '12 ide pembuka gratis, siap hari ini'}
              </p>
            </div>
          </div>
          {isPro ? (
            <span className="shrink-0 rounded-full border border-pine/15 bg-candy-mint/40 px-3 py-1.5 text-xs font-black text-pine-deep">
              AKTIF
            </span>
          ) : (
            <button
              type="button"
              onClick={handleBuyPro}
              disabled={loginLoading}
              className="btn btn-yellow text-xs px-4 min-h-[44px] shrink-0 disabled:opacity-75"
            >
              {loginLoading ? 'Menghubungkan...' : hasSupabase && !user ? 'Masuk & Beli Pro' : 'Beli Pro'}
            </button>
          )}
        </div>

        {hasSupabase && !user && cachedAccount ? (
          <div className="mt-3.5 rounded-2xl border border-border-subtle bg-paper p-3.5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-candy-yellow text-sm font-black">
                {cachedAccount.email?.slice(0, 1).toUpperCase() || 'B'}
              </div>
              <div className="min-w-0">
                <p className="truncate font-black text-sm text-ink">
                  {cachedAccount.fullName || 'Akun Google'}
                </p>
                <p className="truncate text-xs font-bold text-ink/60">
                  {cachedAccount.email || 'Terakhir masuk di perangkat ini'}
                </p>
                <p className="text-[11px] font-bold text-ink/50 mt-0.5">
                  Sedang offline. Sambungkan internet untuk masuk kembali.
                </p>
              </div>
            </div>
          </div>
        ) : null}

        {!isPro && hasSupabase && !user ? (
          <div className="mt-3 pt-3 border-t border-border-subtle">
            <p className="text-xs font-bold text-ink/60 leading-relaxed">
              Untuk mengaktifkan fitur Pro dan menyimpan riwayat bermain selamanya, silakan masuk terlebih dahulu dengan akun Google Anda.
            </p>
          </div>
        ) : null}
      </div>

      <div className="card mb-4 p-5">
        <div className="flex items-center justify-between pb-3 mb-3 border-b-2 border-border-subtle gap-2">
          <div>
            <p className="text-xs font-black uppercase tracking-wide text-ink/50">Profil Anak</p>
            <h2 className="text-lg font-black text-ink">Data Si Kecil</h2>
          </div>
          {children.length > 0 ? (
            <button
              type="button"
              onClick={openCreateModal}
              className="btn btn-yellow text-xs px-3.5 min-h-[40px]"
            >
              + Tambah
            </button>
          ) : null}
        </div>

        {children.length === 0 ? (
          <div className="text-center py-6">
            <span className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border border-ink/10 bg-candy-sky/70">
              <ParentChild className="h-8 w-8 text-ink" />
            </span>
            <p className="text-base font-black text-ink">Belum ada profil si kecil</p>
            <p className="text-xs font-bold text-ink/60 mt-1 mb-4 leading-relaxed">
              Tambahkan data anak agar ide bermain bisa disesuaikan dengan usianya.
            </p>
            <button
              type="button"
              className="btn btn-yellow w-full min-h-[48px] text-sm"
              onClick={openCreateModal}
            >
              Tambah Anak
            </button>
          </div>
        ) : (
          <>
            <ul className="space-y-3">
              {children.map((c) => {
                const line = defaultsLine(c)
                return (
                  <li key={c.id} className="rounded-2xl border-2 border-ink/10 bg-paper p-3.5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-ink bg-candy-yellow text-lg font-black">
                        {c.name[0]?.toUpperCase() ?? '?'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <p className="text-base font-black leading-tight text-ink truncate">{c.name}</p>
                          {active.some((a) => a.id === c.id) ? (
                            <span className="rounded-full bg-candy-lime/60 border border-ink/10 px-2 py-0.5 text-[10px] font-black text-ink">
                              Ikut main
                            </span>
                          ) : null}
                        </div>
                        <p className="text-xs font-bold text-ink/60 mt-0.5">
                          {c.birthDate ? `Umur ${monthsBetween(c.birthDate, isoToday())} bulan` : bucketLabel(c.bucket)}
                          {active.some((a) => a.id === c.id) ? ' · Ikut main' : ''}
                        </p>
                        {line ? <p className="mt-1 text-xs font-bold text-ink/50">Bawaan: {line}</p> : null}
                        {line ? <p className="text-xs font-bold text-ink/50">Ide harian disaring sesuai bawaan ini.</p> : null}
                      </div>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <button
                        type="button"
                        className="checkin-option flex-1 min-h-[44px] text-xs font-extrabold rounded-xl"
                        onClick={() => openEditModal(c)}
                      >
                        Ubah
                      </button>
                      <button
                        type="button"
                        className="checkin-option px-3.5 min-h-[44px] text-xs font-extrabold text-ink/70 rounded-xl"
                        onClick={() => onRemove(c.id, c.name)}
                      >
                        Hapus
                      </button>
                    </div>
                  </li>
                )
              })}
            </ul>
          </>
        )}
      </div>

      <div
        className="card mb-4 p-5 cursor-pointer hover:border-ink transition-colors"
        role="button"
        tabIndex={0}
        onClick={() => setInstallOpen(true)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') setInstallOpen(true)
        }}
      >
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-ink/10 bg-candy-mint/60">
            <Pengaturan className="h-7 w-7 text-ink" />
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-base font-black text-ink">Pasang Aplikasi di HP</h2>
            <p className="mt-0.5 text-xs font-bold leading-relaxed text-ink/60">
              Buka cepat tanpa browser dan bisa dimainkan offline kapan saja.
            </p>
          </div>
        </div>
        <p className="mt-2 text-xs font-black text-pine-deep flex items-center gap-1">
          Cara pasang aplikasi di HP ›
        </p>
      </div>

      <div className="card mb-4 p-5">
        <div className="pb-3 mb-3 border-b-2 border-border-subtle">
          <p className="text-xs font-black uppercase tracking-wide text-ink/50">Keamanan</p>
          <h2 className="text-lg font-black text-ink">Data dan Privasi</h2>
        </div>
        <p className="text-xs font-bold leading-relaxed text-ink/60">
          Data tersimpan di perangkat ini{hasSupabase && user ? ' dan otomatis dicadangkan ke akun Google Bunda saat online' : ''}.
        </p>
        {consent ? (
          <p className="mt-1 text-xs font-bold text-ink/50">
            Persetujuan privasi v{consent.v} · {consent.at.slice(0, 10)}
          </p>
        ) : null}
        <details className="group mt-3 rounded-2xl border border-border-subtle bg-paper px-3.5">
          <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-2 py-2 text-xs font-extrabold text-ink/70 [&::-webkit-details-marker]:hidden">
            <span>Opsi lanjutan: hapus data</span>
            <span aria-hidden="true" className="text-ink/40 transition-transform group-open:rotate-90">›</span>
          </summary>
          <div className="pb-3.5 pt-1">
            <div className="flex gap-2">
              <button
                type="button"
                className="btn btn-white flex-1 min-h-[44px] text-xs text-ink/70"
                onClick={onDeleteLocal}
              >
                Hapus data perangkat
              </button>
            </div>
            {hasSupabase && user ? (
              <button
                type="button"
                onClick={onDeleteCloud}
                className="mt-2 w-full min-h-[44px] rounded-xl text-xs font-bold text-ink/70 underline"
              >
                Hapus data cloud permanen
              </button>
            ) : null}
          </div>
        </details>
        <div className="mt-3 pt-3 border-t border-border-subtle flex flex-wrap gap-x-4 gap-y-1 text-xs font-bold">
          <a href="#/privasi" className="underline text-ink/70 hover:text-ink">Kebijakan Privasi</a>
          <a href="#/syarat" className="underline text-ink/70 hover:text-ink">Syarat dan Ketentuan</a>
          <a href={`mailto:${DATA_CONTACT_EMAIL}`} className="underline text-ink/70 hover:text-ink">Hubungi {DATA_CONTACT_EMAIL}</a>
        </div>
      </div>

      <p className="mt-6 text-xs font-bold text-ink/50 leading-relaxed">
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

      <ChildModal
        key={editingChild ? `edit-${editingChild.id}` : 'create-new'}
        open={childModalOpen}
        child={editingChild}
        onClose={() => {
          setChildModalOpen(false)
          setEditingChild(null)
        }}
        onSave={handleSaveChild}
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
