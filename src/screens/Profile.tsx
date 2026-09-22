import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { AppShell } from '../components/AppShell'
import { Btn, Card, ConfirmModal, Field, PageHeader, SectionLabel } from '../components/Ui'
import { bucketLabel, bucketForMonths, birthDateRange, monthsBetween } from '../lib/child'
import { DURATIONS, DurationPills, HOME_ITEMS, ItemsGrid } from '../components/ChildDefaults'
import { DatePicker } from '../components/DatePicker'
import type { Child } from '../lib/types'
import { navigate } from '../router/useHashRoute'
import { addChild, clearAllData, isoToday, removeChild, updateChild, setProStatus } from '../store/store'
import { useActiveChildren, useChildren, useIsPro, useProLicense } from '../store/useStore'
import { isLicenseValid } from '../lib/pro'
import { PaywallModal } from '../components/PaywallModal'
import { InstallModal } from '../components/InstallModal'
import { useAuth } from '../store/useAuth'
import { withTimeout } from '../lib/supabase'

export const Profile = () => {
  const { user, loginWithGoogle, logout, isConfigured: hasSupabase } = useAuth()
  const isPro = useIsPro()
  const proLicense = useProLicense()
  const [paywallOpen, setPaywallOpen] = useState(false)
  const [installOpen, setInstallOpen] = useState(false)
  const [inputLicense, setInputLicense] = useState('')
  const [showLicenseInput, setShowLicenseInput] = useState(false)
  const [showDangerZone, setShowDangerZone] = useState(false)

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

  const onReset = () => {
    setConfirmConfig({
      open: true,
      title: 'Hapus Semua Data?',
      message: 'Seluruh profil anak, preferensi, dan riwayat bermain akan dihapus permanen dari perangkat ini.',
      confirmText: 'Ya, Hapus Semua',
      isDestructive: true,
      onConfirm: () => {
        setConfirmConfig((prev) => ({ ...prev, open: false }))
        void clearAllData().then(() => navigate('#/onboarding'))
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

  useEffect(() => {
    const reset = () => setLoginLoading(false)
    const onVis = () => {
      if (document.visibilityState === 'visible') setLoginLoading(false)
    }
    window.addEventListener('focus', reset)
    document.addEventListener('visibilitychange', onVis)
    return () => {
      window.removeEventListener('focus', reset)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  const handleBuyPro = async () => {
    if (loginLoading) return
    if (hasSupabase && !user) {
      setLoginLoading(true)
      try {
        sessionStorage.setItem('open_paywall_after_login', 'true')
        await loginWithGoogle()
      } catch (err: unknown) {
        setLoginLoading(false)
        showMsg(err instanceof Error ? err.message : 'Gagal masuk dengan Google', false)
      }
      return
    }
    setPaywallOpen(true)
  }

  const handleRedeem = (e: FormEvent) => {
    e.preventDefault()
    if (!inputLicense.trim()) return
    if (isLicenseValid(inputLicense)) {
      setProStatus(true, inputLicense.trim().toUpperCase())
      showMsg('Alhamdulillah! Akses Pro berhasil diaktifkan.', true)
      setShowLicenseInput(false)
      setInputLicense('')
    } else {
      showMsg('Format kode akses tidak valid. Contoh: MAIN-ABCD-1234', false)
    }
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

        {isPro && proLicense ? (
          <div className="mt-3 pt-3 border-t border-border-subtle flex items-center justify-between text-xs">
            <span className="font-bold text-ink/50">Kode Lisensi:</span>
            <span className="font-mono font-black text-ink bg-paper px-2.5 py-1 rounded-lg border border-border-subtle">
              {proLicense}
            </span>
          </div>
        ) : null}

        {!isPro ? (
          <div className="mt-3 pt-3 border-t border-border-subtle">
            {!showLicenseInput ? (
              <button
                type="button"
                onClick={() => setShowLicenseInput(true)}
                className="text-xs font-black text-ink/60 hover:text-ink underline"
              >
                Punya kode voucher atau kartu akses?
              </button>
            ) : (
              <form onSubmit={handleRedeem} className="space-y-2 mt-2">
                <input
                  type="text"
                  placeholder="MAIN-XXXX-YYYY"
                  value={inputLicense}
                  onChange={(e) => setInputLicense(e.target.value)}
                  className="w-full rounded-xl border border-border-subtle px-3 py-2 text-xs font-bold uppercase placeholder:normal-case placeholder:text-ink/30 focus:outline-none focus:border-candy-yellow"
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="btn btn-yellow flex-1 py-1.5 min-h-[36px] text-xs font-black rounded-xl"
                  >
                    Aktifkan
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowLicenseInput(false)}
                    className="checkin-option px-3 py-1.5 min-h-[36px] text-xs font-bold rounded-xl"
                  >
                    Batal
                  </button>
                </div>
              </form>
            )}
          </div>
        ) : null}
      </div>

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

        <div className="card p-3 bg-white/60 border border-border-subtle rounded-2xl">
          <button
            type="button"
            onClick={() => setShowDangerZone((prev) => !prev)}
            className="w-full flex items-center justify-between text-xs font-bold text-ink/60 hover:text-ink"
          >
            <span>⚙️ Pengaturan Lanjutan</span>
            <span>{showDangerZone ? '▲' : '▼'}</span>
          </button>

          {showDangerZone ? (
            <div className="mt-3 pt-3 border-t border-border-subtle space-y-2 card-enter">
              <p className="text-[11px] font-medium text-ink/60 leading-relaxed">
                Hapus seluruh data anak dan riwayat main yang tersimpan di memori perangkat ini.
              </p>
              <button
                type="button"
                className="btn btn-white w-full min-h-[44px] rounded-xl text-xs font-black text-red-600 border-red-200 hover:bg-red-50"
                onClick={onReset}
              >
                Hapus Semua Data di Perangkat
              </button>
            </div>
          ) : null}
        </div>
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
