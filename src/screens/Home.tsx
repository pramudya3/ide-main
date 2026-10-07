import { useEffect, useState } from 'react'
import { AppShell } from '../components/AppShell'
import { Btn, Card } from '../components/Ui'
import { DailyIdeaCard, type DailyIdea } from '../components/DailyIdeaCard'
import { ChildRail } from '../components/ChildRail'
import { CentangBulatan, Chevron, Kamera, ParentChild, WajahSedih } from '../components/icons'
import { ACTIVITIES, ACTIVITY_EMOJI, SKILL_META, eligibleActivities, categoryFor, type Category } from '../data/activities'
import { bucketLabel, childBucket, monthsBetween } from '../lib/child'
import { dailyTopByCategory, dailyBankTop, dailyList, applyDefaults, jointPool, nextAlternative, circadianSlotForHour, type CircadianSlotKey } from '../lib/recommend'
import { favoriteList, leastPlayedSkill, recordsInWeek, suggestBalanced, tipsFor, weeklySkills } from '../lib/homeInsights'
import { recordEmoji, recordTitle, shortDateLabel } from '../lib/journal'
import { SKILL_DETAILS } from '../data/skillsGuide'
import { bankForBucket, findBankActivity, type BankActivity } from '../data/bankActivities'
import { bankEmoji } from '../data/bankEmoji'
import { allLibraryActivities } from '../lib/filter'
import type { Activity, Bucket, PlayRecord } from '../lib/types'
import { getActiveChildren, getDailyOffers, getHistoryFor, getLastPlayedId, getPlayedIdsLast7Days, isoToday, pushDailyOffer, toggleActiveId, addChild } from '../store/store'
import { isActivityFree, PRO_PRICE_LABEL, canAddChild } from '../lib/pro'
import { useActiveChildren, useChildren, useHistory, useIsPro, useJournalNotes } from '../store/useStore'
import { MomenFoto } from '../components/MomenFoto'
import {
  AktivitasFavorit,
  AreaStimulasi,
  CobaMingguIni,
  MomenBerarti,
  QuoteTumbuh,
  RekomendasiLain,
  TipsBunda,
  skillLabel
} from '../components/HomeSections'
import { PaywallModal } from '../components/PaywallModal'
import { InstallModal, isStandalone } from '../components/InstallModal'
import { ChildModal } from '../components/ChildModal'
import { SosModal } from '../components/SosModal'
import { TipsModal } from '../components/TipsModal'
import { bucketForMonths } from '../lib/child'

const SLOT_ORDER: Category[] = ['belajar', 'bermain', 'mandiri']

const todayPool = (isPro: boolean, dateIso: string): { pool: Activity[]; relaxed: boolean; constrained: boolean } => {
  const active = getActiveChildren()
  if (!active.length) return { pool: [], relaxed: false, constrained: false }
  const iso = dateIso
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

const pickTodayTops = (isPro: boolean, activeKey: string, dateIso: string, slotKey?: CircadianSlotKey): Record<string, Activity | null> => {
  const isoNow = dateIso
  const { pool } = todayPool(isPro, dateIso)
  return dailyTopByCategory({ pool, playedIds: getPlayedIdsLast7Days(isoNow), offeredIds: getDailyOffers(isoNow), isoNow, activeKey, slotKey })
}

export const greetingForHour = (h: number): string => {
  if (h < 12) return 'Selamat pagi'
  if (h < 15) return 'Selamat siang'
  if (h < 18) return 'Selamat sore'
  return 'Selamat malam'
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
  const [dateIso, setDateIso] = useState<string>(() => isoToday())

  useEffect(() => {
    let mounted = true
    const timer = setInterval(() => {
      if (!mounted || typeof window === 'undefined') return
      const nowSlot = circadianSlotForHour(new Date().getHours())
      setSlot((prev) => (prev !== nowSlot ? nowSlot : prev))
      const nowDate = isoToday()
      setDateIso((prev) => (prev !== nowDate ? nowDate : prev))
    }, 60000)
    return () => {
      mounted = false
      clearInterval(timer)
    }
  }, [])

  const activeKey = active.map((c) => c.id).sort().join(',')
  const overrideKey = 'home_override_idea_' + dateIso + '_' + activeKey

  const [overrideId, setOverrideId] = useState<string | null>(() => {
    try {
      const key = active.map((c) => c.id).sort().join(',')
      return sessionStorage.getItem('home_override_idea_' + dateIso + '_' + key)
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
        const iso = dateIso
        const { pool: p } = todayPool(isPro, dateIso)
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
  const [tipsModalOpen, setTipsModalOpen] = useState(false)
  const [photoChildId, setPhotoChildId] = useState<string | null>(null)
  const photoOwner = photoChildId ?? active[0]?.id ?? ''
  const ownerNotes = useJournalNotes(photoOwner)

  useEffect(() => {
    const onScroll = () => {
      try {
        sessionStorage.setItem('home_last_scroll_y', String(window.scrollY))
      } catch {}
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(() => {
    try {
      const savedYStr = sessionStorage.getItem('home_scroll_y')
      const fallbackYStr = sessionStorage.getItem('home_last_scroll_y')
      const targetId = sessionStorage.getItem('home_scroll_target')

      sessionStorage.removeItem('home_scroll_y')
      sessionStorage.removeItem('home_last_scroll_y')
      sessionStorage.removeItem('home_scroll_target')

      const yVal = savedYStr !== null ? Number(savedYStr) : fallbackYStr !== null ? Number(fallbackYStr) : NaN
      if (!Number.isNaN(yVal) && yVal >= 0) {
        requestAnimationFrame(() => {
          window.scrollTo({ top: yVal, left: 0, behavior: 'instant' as ScrollBehavior })
          setTimeout(() => {
            if (Math.abs(window.scrollY - yVal) > 40) {
              window.scrollTo({ top: yVal, left: 0, behavior: 'instant' as ScrollBehavior })
            }
          }, 50)
        })
        return
      }

      if (targetId) {
        const el = document.querySelector(`[data-testid="${targetId}"]`)
        if (el) {
          requestAnimationFrame(() => {
            el.scrollIntoView({ behavior: 'instant', block: 'nearest' })
          })
        }
      }
    } catch {}
  }, [])

  const handleHomeClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const anchor = (e.target as HTMLElement).closest('a')
    if (!anchor) return
    const href = anchor.getAttribute('href')
    if (href && (href.startsWith('#/activity/') || href.startsWith('#/library') || href.startsWith('#/progress'))) {
      try {
        const section = anchor.closest('section')
        if (section?.getAttribute('data-testid')) {
          sessionStorage.setItem('home_scroll_target', section.getAttribute('data-testid')!)
        }
        sessionStorage.setItem('home_scroll_y', String(window.scrollY))
        sessionStorage.setItem('home_last_scroll_y', String(window.scrollY))
      } catch {}
    }
  }

  const tryAddChild = () => {
    if (!canAddChild(children.length, isPro)) {
      setPaywallOpen(true)
      return
    }
    setChildModalOpen(true)
  }

  const handleSaveChild = (data: {
    name: string
    birthDate: string
    defaultDuration?: string
    items?: string[]
  }) => {
    const bucket = bucketForMonths(monthsBetween(data.birthDate, dateIso))
    if (!bucket) return
    if (!canAddChild(children.length, isPro)) {
      setChildModalOpen(false)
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
          <Btn color="yellow" full onClick={tryAddChild}>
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

  const isoNow = dateIso
  const { relaxed, constrained: byDefaults } = todayPool(isPro, dateIso)
  const lastPlayedId = getLastPlayedId()
  const activeOverride = overrideId && overrideId !== lastPlayedId ? overrideId : null
  const activeIds = active.map((c) => c.id)
  const listKey = [...activeIds].sort().join(',')
  const tops = pickTodayTops(isPro, listKey, dateIso, slot)
  const overrideActivity = activeOverride ? (ACTIVITIES.find((a) => a.id === activeOverride) ?? null) : null
  const featured = overrideActivity ?? tops.bermain
  const todayRecords = getHistoryFor(activeIds).filter((r) => r.date === isoNow)
  const doneIds = new Set(todayRecords.map((r) => r.activityId))

  const isCategoryDone = (cat: 'bermain' | 'belajar' | 'mandiri'): boolean => {
    const act = cat === 'bermain' ? featured : tops[cat]
    if (act && doneIds.has(act.id)) return true
    if (todayRecords.some((r) => r.category === cat)) return true
    return todayRecords.some((r) => {
      const found = ACTIVITIES.find((a) => a.id === r.activityId)
      return found && categoryFor(found) === cat
    })
  }

  const doneCount = (['bermain', 'belajar', 'mandiri'] as const).filter(isCategoryDone).length
  const ageBuckets = active.map((c) => childBucket(c, isoNow)).filter((b): b is Bucket => !!b)
  const ageLine = [...new Set(ageBuckets.map((b) => bucketLabel(b)))].join(', ')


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

  const libraryTotal = allLibraryActivities().length

  const dailyIdeas: Record<Category, DailyIdea | null> = {
    bermain: featured
      ? {
          href: `#/activity/${featured.id}`,
          title: featured.title,
          meta: metaLine(featured),
          emoji: ACTIVITY_EMOJI[featured.id],
          done: doneIds.has(featured.id)
        }
      : null,
    belajar: bankTops.belajar
      ? {
          href: `#/activity/${bankTops.belajar.id}`,
          title: bankTops.belajar.title,
          meta: bankTops.belajar.guide,
          emoji: bankEmoji(bankTops.belajar.id),
          done: doneIds.has(bankTops.belajar.id)
        }
      : null,
    mandiri: bankTops.mandiri
      ? {
          href: `#/activity/${bankTops.mandiri.id}`,
          title: bankTops.mandiri.title,
          meta: bankTops.mandiri.guide,
          emoji: bankEmoji(bankTops.mandiri.id),
          done: doneIds.has(bankTops.mandiri.id)
        }
      : null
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

  const allRecords = getHistoryFor(activeIds)
  const weekScoped = recordsInWeek(allRecords, isoNow)
  const playedIds = getPlayedIdsLast7Days(isoNow)
  const offeredIds = getDailyOffers(isoNow)
  const shownTodayIds = new Set(
    [featured?.id, bankTops.belajar?.id, bankTops.mandiri?.id].filter((id): id is string => !!id)
  )
  const { pool: fullPool } = todayPool(isPro, dateIso)
  const lainPool = fullPool.filter((a) => !shownTodayIds.has(a.id))
  const lainList = dailyList({
    pool: lainPool.length ? lainPool : fullPool.filter((a) => !shownTodayIds.has(a.id)),
    playedIds,
    offeredIds,
    isoNow,
    activeKey: `${listKey}|lainnya`,
    count: 5
  })
  const rekomendasiLain = lainList.slice(0, 3).map((a) => ({
    href: `#/activity/${a.id}`,
    title: a.title,
    meta: `${a.durationMin} menit · ${skillLabel(a.skills[0])}`,
    emoji: ACTIVITY_EMOJI[a.id] ?? '🧸'
  }))

  const weekSkills = weeklySkills(allRecords, isoNow, 5)
  const weekSkillTotal = weekSkills.reduce((sum, s) => sum + s.count, 0)
  const areaItems = weekSkills.map((s) => ({
    key: s.key,
    label: s.label,
    count: s.count,
    pct: weekSkillTotal ? Math.max(5, Math.round((s.count / weekSkillTotal) * 100)) : 0,
    emoji: SKILL_DETAILS[s.key]?.emoji ?? '⭐'
  }))
  const weekCounts: Record<string, number> = {}
  for (const s of weekSkills) weekCounts[s.key] = s.count
  const topSkill = weekSkills[0]?.key ?? null
  const lowSkill = leastPlayedSkill(fullPool, weekCounts)
  const saran = lowSkill ? suggestBalanced(fullPool, shownTodayIds, weekCounts) : null

  const weekNoteCandidates: Array<{ date: string; text: string }> = []
  for (const note of ownerNotes) {
    if (note.text.trim()) weekNoteCandidates.push({ date: note.date, text: note.text.trim() })
  }
  for (const record of weekScoped) {
    if (record.note?.trim()) weekNoteCandidates.push({ date: record.date, text: record.note.trim() })
  }
  weekNoteCandidates.sort((a, b) => b.date.localeCompare(a.date))
  const momen = weekNoteCandidates[0] ?? null

  const favorit = favoriteList(allRecords, 3).map((fav) => {
    const probe: Pick<PlayRecord, 'date' | 'activityId'> = { date: isoNow, activityId: fav.activityId }
    return {
      href: ACTIVITIES.some((a) => a.id === fav.activityId) || findBankActivity(fav.activityId) ? `#/activity/${fav.activityId}` : null,
      title: recordTitle(probe as PlayRecord),
      count: fav.count,
      emoji: recordEmoji(probe as PlayRecord)
    }
  })

  const namaDepan = active[0]?.name ?? 'si kecil'
  const tipBunda = tipsFor(photoOwner, isoNow)

  return (
    <AppShell active="home" hideSos>
      <div onClick={handleHomeClick}>
        <section
          data-testid="greeting-card"
          className="relative mt-1 overflow-hidden rounded-3xl border border-border-subtle bg-cream-soft px-3.5 py-3.5"
          style={{
            backgroundImage: 'url(/img/beranda-sapaan.webp)',
            backgroundSize: '58% auto',
            backgroundPosition: 'right center',
            backgroundRepeat: 'no-repeat'
          }}
        >
          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <img
                src="/img/logo.webp"
                alt="Logo Ide Main"
                className="h-11 w-11 shrink-0 rounded-2xl border border-border-subtle bg-white object-cover"
                decoding="async"
                width={192}
                height={192}
              />
              <div className="min-w-0 flex-1">
                <p className="text-base font-black leading-tight text-ink">
                  {greetingForHour(new Date().getHours())}, Bunda!
                </p>
                <p className="mt-0.5 text-xs font-bold leading-snug text-ink/75">{dateLine(dateIso)}</p>
              </div>
            </div>
            <div className="mt-3 max-w-[62%]">
              <h1 className="text-2xl font-black leading-[1.15] tracking-tight text-balance text-ink">
                Stimulasi apa hari ini?
              </h1>
            </div>
          </div>
        </section>

        <ChildRail
          profiles={children}
          activeIds={active.map((c) => c.id)}
          isoNow={dateIso}
          onToggle={toggleActiveId}
          onAdd={tryAddChild}
        />

        <div id="idea-slot" className="mt-3">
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

        <div data-testid="daily-unit" className="overflow-hidden rounded-3xl bg-sage-soft">
          <div data-testid="daily-kepala" className="px-4 pt-3.5 pb-2">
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
              className="mt-3 flex items-center justify-between gap-2.5 border-t border-white pt-2.5"
            >
              <p className="min-w-0 truncate text-xs font-black text-ink/80">{doneCount} dari 3 aktivitas selesai</p>
              <span className="flex shrink-0 items-center gap-2" aria-hidden="true">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    data-titik={i}
                    className={`h-3.5 w-3.5 rounded-full transition-colors ${i < doneCount ? 'bg-pine' : 'bg-ink/15'}`}
                  />
                ))}
              </span>
            </div>
          </div>

          <div className="mt-1">
            {SLOT_ORDER.map((cat, i) => (
              <DailyIdeaCard
                key={cat}
                cat={cat}
                index={i}
                idea={dailyIdeas[cat]}
                onBrowse={() => presetLibraryCategory(cat)}
              />
            ))}
          </div>
        </div>

        <a
          href="#/progress"
          className="mt-1 flex min-h-[44px] items-center justify-center gap-1 text-xs font-black text-ink/75"
        >
          Lihat semua aktivitas hari ini
          <span aria-hidden="true">›</span>
        </a>
      </div>

      <RekomendasiLain name={namaDepan} items={rekomendasiLain} />

      <AreaStimulasi items={areaItems} childName={namaDepan} />

      <CobaMingguIni
        childName={namaDepan}
        topLabel={topSkill ? skillLabel(topSkill).toLowerCase() : 'gerak'}
        lowLabel={lowSkill ? skillLabel(lowSkill).toLowerCase() : 'bahasa'}
        href={saran ? `#/activity/${saran.id}` : null}
        title={saran ? saran.title : null}
      />

      <MomenBerarti
        text={momen ? momen.text.slice(0, 140) : null}
        date={momen ? shortDateLabel(momen.date) : null}
      />

      <AktivitasFavorit name={namaDepan} items={favorit} />

      <TipsBunda tip={tipBunda} onOpenAll={() => setTipsModalOpen(true)} />

      <QuoteTumbuh />

      <section data-testid="momen-hari-ini" aria-label="Momen hari ini" className="card card-enter border-border-subtle bg-white p-3.5 mt-3">
        <div className="flex items-center gap-2">
          <Kamera className="h-7 w-7 shrink-0" />
          <p className="flex-1 text-base font-black text-ink">Momen Hari Ini</p>
          <a href="#/progress" className="flex min-h-[44px] items-center gap-0.5 text-xs font-black text-pine-deep">
            Lihat jurnal
            <span aria-hidden="true">›</span>
          </a>
        </div>
        {children.length > 1 ? (
          <div className="mt-2 mb-1">
            <p className="text-xs font-black uppercase tracking-wide text-ink/50 mb-1.5">Momen siapa?</p>
            <div className="flex flex-wrap gap-2">
              {children.map((c) => {
                const on = c.id === photoOwner
                return (
                  <button
                    key={c.id}
                    type="button"
                    data-photo-child={c.id}
                    onClick={() => setPhotoChildId(c.id)}
                    className={`checkin-option px-3 min-h-[44px] text-sm font-extrabold${on ? ' is-selected' : ''}`}
                  >
                    {c.name}
                  </button>
                )
              })}
            </div>
          </div>
        ) : null}
        <MomenFoto
          childId={photoOwner}
          iso={isoNow}
          photoAlt="Momen hari ini"
          className="mt-2"
        />
        <p className="mt-2 text-xs font-bold text-ink/50">Abadikan momen kecil hari ini</p>
      </section>

      <button
        type="button"
        onClick={() => setSosOpen(true)}
        className="card card-enter mt-3 flex w-full min-h-[64px] items-center gap-3 border-border-subtle bg-candy-peach/30 p-3 text-left"
      >
        <WajahSedih className="h-10 w-10 shrink-0" />
        <span className="min-w-0 flex-1">
          <span className="block text-base font-black text-ink leading-snug">Si kecil sedang rewel?</span>
          <span className="mt-0.5 block text-xs font-bold text-ink/60">Temukan aktivitas yang bisa menenangkannya.</span>
        </span>
        <Chevron className="w-5 h-5 text-ink/50 shrink-0" flip />
      </button>

      {!isPro ? (
        <div className="card card-candy-yellow mt-3 flex items-center justify-between gap-3 p-3.5">
          <div className="min-w-0 flex-1">
            <span className="rounded-full border border-ink/10 bg-white px-2 py-0.5 text-xs font-black uppercase tracking-wider text-ink">
              PRO {PRO_PRICE_LABEL}
            </span>
            <p className="mt-1 text-sm font-black text-ink">Buka Seluruh {libraryTotal} Ide Bermain</p>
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
      </div>

      <PaywallModal
        open={paywallOpen}
        onClose={() => setPaywallOpen(false)}
      />

      <InstallModal
        open={installOpen}
        onClose={() => setInstallOpen(false)}
      />
      <SosModal open={sosOpen} onClose={() => setSosOpen(false)} />
      <TipsModal open={tipsModalOpen} onClose={() => setTipsModalOpen(false)} />
      <ChildModal
        open={childModalOpen}
        child={null}
        onClose={() => setChildModalOpen(false)}
        onSave={handleSaveChild}
      />
    </AppShell>
  )
}
