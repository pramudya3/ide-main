import { useEffect, useState } from 'react'
import { AppShell } from '../components/AppShell'
import { Btn, Card } from '../components/Ui'
import { DailyIdeaCard } from '../components/DailyIdeaCard'
import { CentangBulatan, Chevron, Kalender, Kamera, ParentChild, Tunas, WajahSedih } from '../components/icons'
import { ACTIVITIES, ACTIVITY_EMOJI, SKILL_META, eligibleActivities, type Category } from '../data/activities'
import { bucketLabel, childBucket, monthsBetween } from '../lib/child'
import { dailyTopByCategory, dailyBankTop, applyDefaults, jointPool, nextAlternative, circadianSlotForHour, type CircadianSlotKey } from '../lib/recommend'
import { bankForBucket, findBankActivity, type BankActivity } from '../data/bankActivities'
import type { Activity, Bucket, Child } from '../lib/types'
import { compressPhoto } from '../lib/photo'
import { getActiveChildren, getDailyOffers, getHistoryFor, getLastPlayedId, getPlayedDatesInRange, getPlayedIdsLast7Days, getWeekDays, getWeeklyPlayRecords, isoToday, pushDailyOffer, toggleActiveId, addChild, addPlayRecord, setDayPhoto, deleteDayPhoto } from '../store/store'
import { isActivityFree, PRO_PRICE_LABEL } from '../lib/pro'
import { useActiveChildren, useChildren, useDayPhoto, useHistory, useIsPro } from '../store/useStore'
import { PaywallModal } from '../components/PaywallModal'
import { InstallModal, isStandalone } from '../components/InstallModal'
import { ChildModal } from '../components/ChildModal'
import { ManualModal } from '../components/ManualModal'
import { SosModal } from '../components/SosModal'
import { bucketForMonths } from '../lib/child'

const todayPool = (isPro: boolean): { pool: Activity[]; relaxed: boolean; constrained: boolean } => {
  const active = getActiveChildren()
  if (!active.length) return { pool: [], relaxed: false, constrained: false }
  const iso = isoToday()
  const buckets = active.map((c) => childBucket(c, iso)).filter((b): b is Bucket => !!b)
  if (!buckets.length) return { pool: [], relaxed: false, constrained: false }
  const { pool: joint, relaxed } = jointPool(buckets.map((b) => eligibleActivities(b)))
  let out = joint
  if (!isPro) {
    const freePool = out.filter((a) => isActivityFree(a.id, false))
    if (freePool.length) out = freePool
  }
  let byDefaults = false
  for (const c of active) {
    const narrowed = applyDefaults(out, { duration: c.defaultDuration, items: c.items })
    if (narrowed.constrained) byDefaults = true
    out = narrowed.pool
  }
  return { pool: out, relaxed, constrained: byDefaults }
}

const pickTodayTops = (isPro: boolean, activeKey: string, slotKey?: CircadianSlotKey): Record<string, Activity | null> => {
  const isoNow = isoToday()
  const { pool } = todayPool(isPro)
  return dailyTopByCategory({ pool, playedIds: getPlayedIdsLast7Days(isoNow), offeredIds: getDailyOffers(isoNow), isoNow, activeKey, slotKey })
}

export const greetingForHour = (h: number): string => {
  if (h < 12) return 'Selamat pagi'
  if (h < 15) return 'Selamat siang'
  if (h < 18) return 'Selamat sore'
  return 'Selamat malam'
}

const namesLine = (active: Child[]): string => {
  const names = active.map((c) => c.name).join(' & ')
  const ages = active.map((c) => (c.birthDate ? `${monthsBetween(c.birthDate, isoToday())} bulan` : bucketLabel(c.bucket)))
  return `${names} · Umur ${[...new Set(ages)].join(', ')}`
}

const dateLine = (iso: string): string =>
  new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(
    new Date(Number(iso.slice(0, 4)), Number(iso.slice(5, 7)) - 1, Number(iso.slice(8, 10)))
  )

const metaLine = (a: Activity): string => `${a.durationMin} menit · ${SKILL_META[a.skills[0]]?.label ?? a.skills[0]}`

export const Home = () => {
  const isPro = useIsPro()
  useHistory()
  const [paywallOpen, setPaywallOpen] = useState(false)
  const [installOpen, setInstallOpen] = useState(false)
  const [sosOpen, setSosOpen] = useState(false)
  const children = useChildren()
  const active = useActiveChildren()
  const [slot, setSlot] = useState<CircadianSlotKey>(() => circadianSlotForHour(new Date().getHours()))

  useEffect(() => {
    const timer = setInterval(() => {
      const nowSlot = circadianSlotForHour(new Date().getHours())
      setSlot((prev) => (prev !== nowSlot ? nowSlot : prev))
    }, 60000)
    return () => clearInterval(timer)
  }, [])

  const activeKey = active.map((c) => c.id).sort().join(',')
  const overrideKey = 'home_override_idea_' + isoToday() + '_' + activeKey

  const [overrideId, setOverrideId] = useState<string | null>(() => {
    try {
      const key = active.map((c) => c.id).sort().join(',')
      return sessionStorage.getItem('home_override_idea_' + isoToday() + '_' + key)
    } catch {
      return null
    }
  })

  useEffect(() => {
    try {
      setOverrideId(sessionStorage.getItem(overrideKey))
    } catch {}
  }, [overrideKey])

  useEffect(() => {
    try {
      const showGuide = sessionStorage.getItem('show_install_guide_after_onboarding')
      if (showGuide === 'true') {
        sessionStorage.removeItem('show_install_guide_after_onboarding')
        if (!isStandalone()) {
          setInstallOpen(true)
        }
      }

      const pickNext = sessionStorage.getItem('pick_next_play_idea')
      if (pickNext === 'true') {
        sessionStorage.removeItem('pick_next_play_idea')
        const iso = isoToday()
        const { pool: p } = todayPool(isPro)
        if (p.length) {
          const lastPlayed = getLastPlayedId()
          const next =
            nextAlternative({
              pool: p,
              playedIds: getPlayedIdsLast7Days(iso),
              offeredIds: getDailyOffers(iso),
              isoNow: iso,
              currentId: lastPlayed ?? undefined
            }) ||
            p.find((a) => a.id !== lastPlayed) ||
            p[0]
          if (next) {
            pushDailyOffer(iso, next.id)
            setOverrideId(next.id)
            try {
              sessionStorage.setItem(overrideKey, next.id)
            } catch {}
          }
        }
      }
    } catch {}
  }, [isPro])

  const [childModalOpen, setChildModalOpen] = useState(false)
  const [manualOpen, setManualOpen] = useState<{ open: boolean; category: Category | null }>({ open: false, category: null })
  const homeIso = isoToday()
  const photo = useDayPhoto(homeIso)
  const [captionDraft, setCaptionDraft] = useState(photo?.caption ?? '')
  const [photoError, setPhotoError] = useState('')

  const handleSaveChild = (data: {
    name: string
    birthDate: string
    defaultDuration?: string
    items?: string[]
  }) => {
    const bucket = bucketForMonths(monthsBetween(data.birthDate, isoToday()))
    if (!bucket) return
    addChild({
      name: data.name,
      birthDate: data.birthDate,
      bucket,
      defaultDuration: data.defaultDuration,
      items: data.items
    })
    setChildModalOpen(false)
  }

  if (!active.length) {
    return (
      <AppShell active="home">
        <Card className="text-center py-8">
          <span className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-3xl border border-ink/10 bg-candy-sky">
            <ParentChild className="h-8 w-8" />
          </span>
          <p className="text-lg font-black text-ink">Belum ada data si kecil.</p>
          <p className="text-xs font-bold text-ink/60 mt-1 mb-4">
            Tambahkan profil anak untuk mendapatkan rekomendasi bermain harian.
          </p>
          <Btn color="yellow" full onClick={() => setChildModalOpen(true)}>
            Tambah Anak
          </Btn>
        </Card>
        <ChildModal
          open={childModalOpen}
          child={null}
          onClose={() => setChildModalOpen(false)}
          onSave={handleSaveChild}
        />
      </AppShell>
    )
  }

  const isoNow = isoToday()
  const { relaxed, constrained: byDefaults } = todayPool(isPro)
  const lastPlayedId = getLastPlayedId()
  const activeOverride = overrideId && overrideId !== lastPlayedId ? overrideId : null
  const activeIds = active.map((c) => c.id)
  const listKey = [...activeIds].sort().join(',')
  const tops = pickTodayTops(isPro, listKey, slot)
  const overrideActivity = activeOverride ? (ACTIVITIES.find((a) => a.id === activeOverride) ?? null) : null
  const featured = overrideActivity ?? tops.bermain
  const todayRecords = getHistoryFor(activeIds).filter((r) => r.date === isoNow)
  const doneIds = new Set(todayRecords.map((r) => r.activityId))

  const isCategoryDone = (cat: 'bermain' | 'belajar' | 'mandiri'): boolean => {
    const act = cat === 'bermain' ? featured : tops[cat]
    if (act && doneIds.has(act.id)) return true
    return todayRecords.some((r) => r.category === cat)
  }

  const doneCount = (['bermain', 'belajar', 'mandiri'] as const).filter(isCategoryDone).length
  const currentSlot = slot
  const ageBuckets = active.map((c) => childBucket(c, isoNow)).filter((b): b is Bucket => !!b)
  const ageLine = [...new Set(ageBuckets.map((b) => bucketLabel(b)))].join(', ')
  const weeklyRecords = getWeeklyPlayRecords(isoNow, activeIds)
  const weeklyMinutes = weeklyRecords.reduce((total, r) => {
    const act = ACTIVITIES.find((a) => a.id === r.activityId)
    return total + (act?.durationMin ?? 5)
  }, 0)
  const weekDays = getWeekDays(isoNow)
  const playedDates = getPlayedDatesInRange(weekDays[0].iso, weekDays[6].iso, activeIds)

  const checkActivity = (cat: 'bermain' | 'belajar' | 'mandiri', actId: string) => {
    if (doneIds.has(actId)) return
    addPlayRecord(actId, { source: 'ide', category: cat })
  }

  const bankBucket = childBucket(active[0], isoNow) ?? active[0].bucket
  const bankPlayed = getPlayedIdsLast7Days(isoNow)
  const todayBank = (cat: 'belajar' | 'mandiri'): BankActivity | null => {
    const rec = todayRecords.find((r) => r.category === cat && r.source === 'bank')
    if (rec) {
      const found = findBankActivity(rec.activityId)
      if (found) return found
    }
    return dailyBankTop({ pool: bankForBucket(bankBucket, cat), playedIds: bankPlayed, isoNow, activeKey: listKey })
  }
  const bankTops: Record<'belajar' | 'mandiri', BankActivity | null> = {
    belajar: todayBank('belajar'),
    mandiri: todayBank('mandiri')
  }

  const checkBank = (cat: 'belajar' | 'mandiri', bank: BankActivity) => {
    if (doneIds.has(bank.id)) return
    addPlayRecord(bank.id, { source: 'bank', category: cat, title: bank.title })
  }

  const presetLibraryBucket = () => {
    try {
      sessionStorage.setItem('library_bucket_preset', bankBucket)
    } catch {}
  }

  const presetLibraryCategory = (cat: Category) => {
    presetLibraryBucket()
    try {
      sessionStorage.setItem('library_category_preset', cat)
    } catch {}
  }

  const checkFeatured = () => {
    if (!featured || doneIds.has(featured.id)) return
    checkActivity('bermain', featured.id)
  }

  const onPhotoFile = (file: File | undefined) => {
    if (!file) return
    setPhotoError('')
    const reader = new FileReader()
    reader.onload = () => {
      void compressPhoto(String(reader.result ?? ''))
        .then((dataUrl) => setDayPhoto(isoNow, { dataUrl }))
        .catch(() => setPhotoError('Foto tidak bisa dibaca. Coba foto lain ya, Bunda.'))
    }
    reader.onerror = () => setPhotoError('Foto tidak bisa dibaca. Coba foto lain ya, Bunda.')
    reader.readAsDataURL(file)
  }

  const saveCaption = () => {
    if (!photo) return
    setDayPhoto(isoNow, { caption: captionDraft })
  }

  return (
    <AppShell active="home" hideSos>
      <header className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-candy-yellow text-lg font-black"
        >
          {(active[0]?.name ?? 'B').charAt(0).toUpperCase()}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-base font-black text-ink">
            {greetingForHour(new Date().getHours())}, Bunda!
          </p>
          <p className="mt-0.5 text-xs font-bold text-ink/50">{dateLine(isoToday())}</p>
        </div>
        <img
          src="/img/logo.webp"
          alt="Logo Ide Main"
          className="w-11 h-11 rounded-2xl border border-border-subtle object-cover shrink-0 bg-white"
          decoding="async"
          width={192}
          height={192}
        />
      </header>

      <section className="relative mt-2 overflow-hidden rounded-3xl border border-border-subtle bg-gradient-to-br from-candy-sky/25 via-candy-lav/15 to-candy-peach/20 p-5">
        <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-candy-yellow/30" aria-hidden="true" />
        <div className="absolute -left-4 -bottom-4 h-16 w-16 rounded-full bg-candy-mint/30" aria-hidden="true" />
        <div className="relative z-10 max-w-[62%]">
          <h1 className="text-2xl font-black text-ink tracking-tight leading-tight">Main apa hari ini?</h1>
          <p className="text-xs font-bold text-ink/60 mt-1.5 leading-relaxed">Aktivitas untuk si kecil · {namesLine(active)}</p>
        </div>
        <img
          data-testid="hero-ilustrasi"
          src="/img/beranda-ibu-anak.webp"
          alt="Ibu bermain susun balok bersama si kecil"
          className="absolute right-2 bottom-0 w-32 rounded-t-2xl rounded-br-3xl object-cover"
          decoding="async"
          width={576}
          height={384}
        />
      </section>

      {children.length > 1 ? (
        <div className="mt-1 mb-3">
          <p className="text-xs font-black uppercase tracking-wide text-ink/60 mb-2">Siapa yang main?</p>
          <div className="flex flex-wrap gap-2">
            {children.map((c) => {
              const on = active.some((a) => a.id === c.id)
              return (
                <button
                  key={c.id}
                  type="button"
                  data-child={c.id}
                  onClick={() => toggleActiveId(c.id)}
                  className={`checkin-option px-3.5 min-h-[46px] text-sm font-extrabold${on ? ' is-selected' : ''}`}
                >
                  {c.name}
                </button>
              )
            })}
          </div>
        </div>
      ) : null}

      <div id="idea-slot" className="mt-1">
        {active.length > 1 ? (
          <p className="mb-2.5 inline-block rounded-full border-2 border-ink bg-candy-lime px-2.5 py-0.5 text-xs font-black">
            Main bersama: {active.map((a) => a.name).join(' & ')}
          </p>
        ) : null}
        {relaxed ? (
          <p className="mb-2.5 text-xs font-bold text-ink/75">
            Usia berjauhan — tidak ada yang pas untuk semuanya, ini gabungan. Dampingi sesuai umur masing-masing ya.
          </p>
        ) : null}

        <div className="rounded-3xl bg-sage-soft px-4 py-3.5">
          <div className="flex items-start gap-3">
            <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white">
              <CentangBulatan className="h-6 w-6" />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="text-base font-black leading-tight text-ink">Aktivitas Hari Ini</h2>
              {ageLine || byDefaults ? (
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {ageLine ? <span className="chip">{ageLine}</span> : null}
                  {byDefaults ? <span className="chip bg-candy-lime">Sesuai bawaan si kecil</span> : null}
                </div>
              ) : null}
            </div>
          </div>
          <div
            data-testid="daily-progress"
            role="img"
            aria-label={`${doneCount} dari 3 aktivitas selesai`}
            className="mt-3 flex items-center gap-2.5 border-t border-white pt-2.5"
          >
            <p className="shrink-0 text-xs font-black text-ink/80">{doneCount} dari 3 aktivitas selesai</p>
            <div className="h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-white/90" aria-hidden="true">
              <div
                className="h-full rounded-full bg-pine transition-all"
                style={{ width: `${Math.min(100, (doneCount / 3) * 100)}%` }}
              />
            </div>
          </div>
        </div>

        <div className="mt-2.5 space-y-2.5">
          <DailyIdeaCard
            cat="bermain"
            index={0}
            slot={currentSlot}
            bucket={bucketLabel(bankBucket)}
            idea={
              featured
                ? {
                    href: `#/activity/${featured.id}`,
                    title: featured.title,
                    meta: metaLine(featured),
                    emoji: ACTIVITY_EMOJI[featured.id],
                    done: doneIds.has(featured.id)
                  }
                : null
            }
            onDone={checkFeatured}
            onBrowse={() => presetLibraryCategory('bermain')}
            onManual={() => setManualOpen({ open: true, category: 'bermain' })}
          />

          {(['belajar', 'mandiri'] as const).map((cat, i) => {
            const bank = bankTops[cat]
            return (
              <DailyIdeaCard
                key={cat}
                cat={cat}
                index={i + 1}
                slot={currentSlot}
                bucket={bucketLabel(bankBucket)}
                idea={
                  bank
                    ? {
                        href: `#/activity/${bank.id}`,
                        title: bank.title,
                        meta: bank.guide,
                        done: doneIds.has(bank.id)
                      }
                    : null
                }
                onDone={() => {
                  if (bank) checkBank(cat, bank)
                }}
                onBrowse={() => presetLibraryCategory(cat)}
                onManual={() => setManualOpen({ open: true, category: cat })}
              />
            )
          })}
        </div>

        <a
          href="#/progress"
          className="mt-1 flex min-h-[44px] items-center justify-center gap-1 text-xs font-black text-ink/75"
        >
          Lihat semua aktivitas hari ini
          <span aria-hidden="true">›</span>
        </a>
      </div>

      <section data-testid="momen-hari-ini" aria-label="Momen hari ini" className="card card-enter border-border-subtle bg-white p-4 mt-4">
        <div className="flex items-center gap-2">
          <Kamera className="h-7 w-7 shrink-0" />
          <p className="flex-1 text-base font-black text-ink">Momen Hari Ini</p>
          <a href="#/progress" className="flex min-h-[44px] items-center gap-0.5 text-xs font-black text-pine-deep">
            Lihat jurnal
            <span aria-hidden="true">›</span>
          </a>
        </div>
        {photo ? (
          <div className="mt-2.5">
            <img
              src={photo.dataUrl}
              alt={photo.caption ? `Momen hari ini: ${photo.caption}` : 'Momen hari ini'}
              className="w-full max-h-64 object-cover rounded-2xl border border-border-subtle"
            />
            {photo.caption ? <p className="mt-2 text-sm font-bold text-ink/80">{photo.caption}</p> : null}
            <div className="mt-2.5 flex gap-2">
              <input
                type="text"
                data-caption-input
                value={captionDraft}
                onChange={(e) => setCaptionDraft(e.target.value)}
                placeholder="Tulis caption singkat..."
                maxLength={140}
                className="input flex-1"
              />
              <button type="button" data-save-caption onClick={saveCaption} className="btn btn-yellow min-h-[44px] px-4 text-sm shrink-0">
                Simpan
              </button>
            </div>
            <div className="mt-2 flex gap-2">
              <label className="checkin-option flex-1 text-center min-h-[44px] text-sm font-extrabold flex items-center justify-center cursor-pointer">
                Ganti foto
                <input type="file" accept="image/*" data-photo-input hidden onChange={(e) => onPhotoFile(e.target.files?.[0])} />
              </label>
              <button type="button" data-del-photo onClick={() => deleteDayPhoto(isoNow)} className="checkin-option min-h-[44px] px-4 text-sm font-extrabold">
                Hapus
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-2.5">
            <label className="flex min-h-[88px] cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border-2 border-dashed border-ink/25 bg-paper px-4 text-ink/60">
              <span className="text-xl font-black" aria-hidden="true">+</span>
              <span className="text-sm font-black">Tambah foto</span>
              <input type="file" accept="image/*" data-photo-input hidden onChange={(e) => onPhotoFile(e.target.files?.[0])} />
            </label>
            {photoError ? <p className="mt-2 rounded-2xl border border-ink/15 bg-candy-pink/30 px-3 py-2 text-xs font-black text-ink">{photoError}</p> : null}
          </div>
        )}
        <p className="mt-2.5 text-xs font-bold text-ink/50">Abadikan momen kecil hari ini</p>
      </section>

      <section aria-label="Minggu ini" className="card card-enter border-border-subtle bg-candy-lav/25 p-4 mt-4">
        <div className="flex items-center gap-2">
          <Kalender className="h-7 w-7 shrink-0" />
          <p className="flex-1 text-base font-black text-ink">Minggu Ini</p>
          <span className="rounded-full border border-border-subtle bg-white px-2.5 py-1 text-xs font-black text-ink/75">
            Konsisten itu hebat!
          </span>
        </div>
        <div className="mt-3 flex items-center gap-3">
          <Tunas className="h-12 w-12 shrink-0" />
          <div className="min-w-0">
            <p className="text-lg font-black text-ink leading-none">{weeklyRecords.length}×</p>
            <p className="mt-1 text-xs font-bold text-ink/75">Bermain</p>
          </div>
          <span className="h-10 w-px bg-ink/10 shrink-0" aria-hidden="true" />
          <div className="min-w-0 flex-1">
            <p className="text-lg font-black text-ink leading-none">{weeklyMinutes} <span className="text-sm">menit</span></p>
            <p className="mt-1 text-xs font-bold text-ink/75">Bersama</p>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between" role="img" aria-label={`${playedDates.size} dari 7 hari bermain minggu ini`}>
          {weekDays.map((d) => {
            const done = playedDates.has(d.iso)
            return (
              <span key={d.iso} className="flex flex-col items-center gap-1">
                <span className={`h-3.5 w-3.5 rounded-full ${done ? 'bg-pine' : 'bg-ink/15'}`} aria-hidden="true" />
                <span className="text-xs font-black text-ink/75">{d.dayName.charAt(0)}</span>
              </span>
            )
          })}
        </div>
      </section>

      <button
        type="button"
        onClick={() => setSosOpen(true)}
        className="card card-enter mt-4 flex w-full min-h-[72px] items-center gap-3 border-border-subtle bg-candy-peach/30 p-4 text-left"
      >
        <WajahSedih className="h-11 w-11 shrink-0" />
        <span className="min-w-0 flex-1">
          <span className="block text-base font-black text-ink leading-snug">Si kecil sedang rewel?</span>
          <span className="mt-0.5 block text-xs font-bold text-ink/60">Temukan aktivitas yang bisa menenangkannya.</span>
        </span>
        <Chevron className="w-5 h-5 text-ink/50 shrink-0" flip />
      </button>

      {!isPro ? (
        <div className="card card-candy-yellow mt-4 flex items-center justify-between gap-3 p-4">
          <div className="min-w-0 flex-1">
            <span className="rounded-full border border-ink/10 bg-white px-2 py-0.5 text-xs font-black uppercase tracking-wider text-ink">
              PRO {PRO_PRICE_LABEL}
            </span>
            <p className="mt-1 text-sm font-black text-ink">Buka Seluruh {ACTIVITIES.length} Ide Bermain</p>
            <p className="mt-0.5 text-xs font-bold text-ink/65">Sekali beli aktif selamanya tanpa langganan.</p>
          </div>
          <button
            type="button"
            onClick={() => setPaywallOpen(true)}
            className="btn btn-white shrink-0 rounded-xl px-3.5 py-2 text-xs"
          >
            Upgrade
          </button>
        </div>
      ) : null}

      <PaywallModal
        open={paywallOpen}
        onClose={() => setPaywallOpen(false)}
      />

      <InstallModal
        open={installOpen}
        onClose={() => setInstallOpen(false)}
      />
      <SosModal open={sosOpen} onClose={() => setSosOpen(false)} />
      <ManualModal
        open={manualOpen.open}
        category={manualOpen.category}
        onClose={() => setManualOpen({ open: false, category: null })}
      />
    </AppShell>
  )
}
