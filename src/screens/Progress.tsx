import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { AppShell } from '../components/AppShell'
import { JurnalChildPicker } from '../components/JurnalChildPicker'
import { MomenFoto } from '../components/MomenFoto'
import { MonthStrip } from '../components/MonthStrip'
import { BottomSheet } from '../components/BottomSheet'
import { SkillInfoModal } from '../components/SkillInfoModal'
import {
  Balok,
  Buku,
  Cari,
  Centang,
  Chevron,
  Durasi,
  Kalender,
  MainSekarang,
  ParentChild,
  Plus,
  ShareIos as Bagikan,
  Tunas
} from '../components/icons'
import { SKILL_DETAILS } from '../data/skillsGuide'
import { ACTIVITIES } from '../data/activities'
import { AREA_FILTERS, areaMeta } from '../data/areas'
import { milestonesForBucket, type Milestone } from '../data/milestones'
import { bucketLabel, childBucket } from '../lib/child'
import { countSkillPlays } from '../lib/skillStats'
import { moodDisplay } from '../lib/mood'
import {
  dayMonthLabel,
  journalEntries,
  logsByDate,
  logsForMonth,
  logsInRange,
  monthKey,
  monthRangeLabel,
  monthStart,
  positiveSeen,
  recordEmoji,
  recordMeta,
  recordTitle,
  recordsFor,
  stampLabel,
  weekOf
} from '../lib/journal'
import { rekapMingguan } from '../lib/laporan'
import { shareText } from './share'
import type { Bucket, Child, PlayRecord } from '../lib/types'
import { addJournalNote, deleteJournalNote, isoToday, setMilestoneCheck } from '../store/store'
import {
  useChildren,
  useDayPhotos,
  useHistory,
  useJournalNotes,
  useMilestoneChecks
} from '../store/useStore'

const TABS = [
  { key: 'aktivitas', label: 'Aktivitas' },
  { key: 'perkembangan', label: 'Perkembangan' }
] as const

type TabKey = (typeof TABS)[number]['key']

const SELECTED_KEY = 'jurnal_anak_terpilih'

const TIP_SET = [
  'Cukup 1–3 aktivitas sehari, sesuai suasana dan kondisi si kecil.',
  'Ulangi permainan yang disukai. Pengulangan yang sama justru membuat si kecil lebih nyaman.',
  'Catat satu hal kecil saja setiap hari — itu yang paling berguna untuk dilihat kembali.',
  'Kalau si kecil tidak tertarik, tidak apa-apa. Hari lain masih banyak.'
]

const tipsFor = (childId: string, iso: string): string => {
  let seed = 0
  const key = `${childId}|${iso}`
  for (let index = 0; index < key.length; index += 1) seed = (seed * 31 + key.charCodeAt(index)) % 9973
  return TIP_SET[seed % TIP_SET.length]
}

const readSelected = (): string => {
  try {
    return sessionStorage.getItem(SELECTED_KEY) ?? ''
  } catch {
    return ''
  }
}

const writeSelected = (id: string): void => {
  try {
    sessionStorage.setItem(SELECTED_KEY, id)
  } catch {
    /* penyimpanan tidak tersedia, pilihan berlaku selama layar terbuka */
  }
}

const setBucket = (iso: string, key: string): void => {
  try {
    sessionStorage.setItem(key, iso)
  } catch {
    /* abaikan, Koleksi tetap terbuka tanpa preset */
  }
}

const SectionHead = ({
  icon,
  title,
  caption,
  action
}: {
  icon: ReactNode
  title: string
  caption: string
  action?: { label: string; onClick: () => void; testId?: string }
}) => (
  <div className="flex items-start gap-2.5">
    <span className="mt-0.5 shrink-0" aria-hidden="true">
      {icon}
    </span>
    <div className="min-w-0 flex-1">
      <h2 className="text-base font-black leading-tight text-ink">{title}</h2>
      <p className="mt-0.5 text-xs font-bold leading-snug text-ink/75">{caption}</p>
    </div>
    {action ? (
      <button
        type="button"
        data-testid={action.testId}
        onClick={action.onClick}
        className="flex min-h-[44px] shrink-0 items-center gap-0.5 text-xs font-black text-pine-deep"
      >
        {action.label}
        <Chevron className="h-3.5 w-3.5" flip aria-hidden="true" />
      </button>
    ) : null}
  </div>
)

const QuietLink = ({
  label,
  onClick,
  testId
}: {
  label: string
  onClick: () => void
  testId?: string
}) => (
  <button
    type="button"
    data-testid={testId}
    onClick={onClick}
    className="flex min-h-[44px] w-full items-center justify-center gap-1 text-xs font-black text-pine-deep"
  >
    {label}
    <Chevron className="h-3.5 w-3.5" flip aria-hidden="true" />
  </button>
)

const ActivityRow = ({ record }: { record: PlayRecord }) => {
  const meta = recordMeta(record)
  const href = ACTIVITIES.some((a) => a.id === record.activityId) ? `#/activity/${record.activityId}` : null
  const mood = moodDisplay(record.mood)
  const note = record.note?.trim() ?? ''
  const body = (
    <>
      <span
        className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-3xl ring-1 ring-inset ring-ink/20 ${meta.tile}`}
      >
        <span className="emoji-kid">{recordEmoji(record)}</span>
      </span>
      <span className="min-w-0 flex-1">
        <span className={`block text-[11px] font-black leading-tight ${meta.text}`}>{meta.label}</span>
        <span data-judul-jurnal className="mt-0.5 block text-base font-black leading-snug text-ink line-clamp-2">
          {recordTitle(record)}
        </span>
        <span className="mt-1 block truncate text-xs font-bold text-ink/80">
          {mood ? `${mood} · ` : ''}Selesai
        </span>
        {note ? <span className="mt-0.5 block truncate text-xs font-bold text-ink/75">{note}</span> : null}
      </span>
      {href ? (
        <span aria-hidden="true" className="shrink-0 text-ink/45">
          <Chevron className="h-5 w-5" flip />
        </span>
      ) : null}
    </>
  )
  if (!href) return <li className="flex items-center gap-3 px-3.5 py-3">{body}</li>
  return (
    <li>
      <a
        href={href}
        className="flex min-h-[68px] items-center gap-3 px-3.5 py-3 transition-colors hover:bg-paper"
      >
        {body}
      </a>
    </li>
  )
}

const EmptyDay = ({
  childName,
  tip,
  onBrowse,
  isToday
}: {
  childName: string
  tip: string
  onBrowse: () => void
  isToday: boolean
}) => (
  <div data-testid="jurnal-kosong">
    <div className="bg-cream-soft">
      <img
        src="/img/jurnal-kosong.webp"
        alt=""
        width={760}
        height={453}
        decoding="async"
        className={`mx-auto w-auto ${isToday ? 'h-[210px]' : 'h-[150px]'}`}
      />
    </div>
    <div className="px-4 pb-4 pt-3.5">
      <h3 className="text-center text-lg font-black leading-tight text-ink">
        {isToday ? 'Belum ada aktivitas hari ini' : 'Belum ada catatan'}
      </h3>
      <p className="mx-auto mt-1.5 max-w-[30ch] text-center text-sm font-bold leading-relaxed text-ink/80">
        {isToday
          ? `Pilih satu ide saja, lalu mainlah bersama ${childName}. 5–10 menit sudah cukup.`
          : 'Tidak ada aktivitas yang tercatat pada tanggal ini.'}
      </p>
      {isToday ? (
        <button type="button" data-cari-ide onClick={onBrowse} className="btn btn-yellow btn-full mt-4 min-h-[52px]">
          <Cari className="h-5 w-5 shrink-0" />
          Cari Ide Aktivitas
        </button>
      ) : null}
    </div>
    <div className="flex items-start gap-2.5 border-t border-border-subtle bg-sage-soft px-4 py-3.5">
      <Tunas className="h-6 w-6 shrink-0" aria-hidden="true" />
      <div className="min-w-0">
        <h3 className="text-xs font-black uppercase tracking-wide text-ink/75">Tips untuk Bunda</h3>
        <p className="mt-0.5 text-xs font-bold leading-relaxed text-ink/85">{tip}</p>
      </div>
    </div>
  </div>
)

const DayPlate = ({
  child,
  date,
  isToday,
  dayRecords,
  tip,
  onBrowse,
  onPickIdea
}: {
  child: Child
  date: string
  isToday: boolean
  dayRecords: PlayRecord[]
  tip: string
  onBrowse: () => void
  onPickIdea: () => void
}) => {
  const done = dayRecords.length > 0
  return (
    <section data-testid="jurnal-hari" className="card-enter overflow-hidden rounded-3xl bg-sage-soft">
      <div className="flex items-start justify-between gap-3 px-4 pb-3 pt-3.5">
        <div className="min-w-0">
          <h2 className="text-lg font-black leading-tight text-ink">{isToday ? 'Hari Ini' : stampLabel(date)}</h2>
          <p className="mt-0.5 text-xs font-bold text-ink/75">
            {done ? 'Aktivitas yang diselesaikan' : isToday ? 'Belum ada yang tercatat' : 'Tidak ada catatan'}
          </p>
        </div>
        <span
          data-pil={done ? 'ada' : 'kosong'}
          className={`shrink-0 rounded-full border-2 px-2.5 py-0.5 text-xs font-black leading-tight ${
            done ? 'border-ink bg-candy-mint text-ink' : 'border-ink/20 bg-white/70 text-ink/75'
          }`}
        >
          {dayRecords.length} aktivitas selesai
        </span>
      </div>

      <div className="border-t border-white bg-white">
        {done ? (
          <ul className="divide-y divide-border-subtle">
            {dayRecords.map((record, index) => (
              <ActivityRow key={record.id ?? `${record.activityId}-${index}`} record={record} />
            ))}
          </ul>
        ) : (
          <EmptyDay childName={child.name} tip={tip} onBrowse={onBrowse} isToday={isToday} />
        )}

        <div className="border-t border-border-subtle">
          <MomenFoto
            childId={child.id}
            iso={date}
            photoAlt={`Momen ${child.name}`}
            saveTone="white"
            className="px-3.5 py-3"
          />
        </div>

        {isToday ? (
          <div className="border-t border-border-subtle">
            <button
              type="button"
              data-cari-ide-lain
              onClick={onPickIdea}
              className="flex min-h-[48px] w-full items-center gap-2.5 px-4 text-sm font-extrabold text-ink transition-colors active:bg-paper"
            >
              <span aria-hidden="true" className="shrink-0">
                <Cari className="h-6 w-6" />
              </span>
              <span className="min-w-0 flex-1 truncate">{done ? 'Cari ide lain' : 'Cari ide dari Koleksi'}</span>
              <span aria-hidden="true" className="shrink-0 text-pine-deep">
                <Chevron className="h-4 w-4" flip />
              </span>
            </button>
          </div>
        ) : null}
      </div>
    </section>
  )
}

const AktivitasTab = ({
  child,
  date,
  isToday,
  dayRecords,
  historyLogs,
  hasMoreHistory,
  expandedHistory,
  onBrowse,
  tip,
  onSelectDate,
  onToggleHistory,
  weekCount
}: {
  child: Child
  date: string
  isToday: boolean
  dayRecords: PlayRecord[]
  historyLogs: ReturnType<typeof logsForMonth>
  hasMoreHistory: boolean
  expandedHistory: boolean
  onBrowse: () => void
  tip: string
  onSelectDate: (iso: string) => void
  onToggleHistory: () => void
  weekCount: number
}) => (
  <div>
    <DayPlate
      child={child}
      date={date}
      isToday={isToday}
      dayRecords={dayRecords}
      tip={tip}
      onBrowse={onBrowse}
      onPickIdea={onBrowse}
    />

    {historyLogs.length ? (
      <section className="card card-enter-2 mt-3 p-4" aria-label="Riwayat sebelumnya">
        <SectionHead
          icon={<Kalender className="h-7 w-7" />}
          title="Riwayat Sebelumnya"
          caption={weekCount ? `${weekCount} aktivitas minggu ini` : 'Catatan hari-hari sebelumnya'}
          action={
            hasMoreHistory
              ? {
                  label: expandedHistory ? 'Ringkas' : 'Lihat semua',
                  onClick: onToggleHistory,
                  testId: 'lihat-semua-riwayat'
                }
              : undefined
          }
        />
        <ul className="mt-3 space-y-2.5">
          {historyLogs.map((log) => (
            <li key={log.date}>
              <button
                type="button"
                data-riwayat={log.date}
                onClick={() => onSelectDate(log.date)}
                className="flex min-h-[56px] w-full items-center gap-3 rounded-2xl border border-border-subtle bg-white p-3 text-left transition-colors hover:border-ink/25"
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-black leading-snug text-ink">{stampLabel(log.date)}</span>
                  <span className="mt-0.5 block text-xs font-bold text-ink/75">
                    {log.count} aktivitas · {log.minutes} menit
                  </span>
                </span>
                <span className="flex shrink-0 -space-x-1" aria-hidden="true">
                  {log.emojis.slice(0, 3).map((emoji, index) => (
                    <span
                      key={`${emoji}-${index}`}
                      className="grid h-8 w-8 place-items-center rounded-full border border-border-subtle bg-paper text-base"
                    >
                      {emoji}
                    </span>
                  ))}
                </span>
                <Chevron className="h-5 w-5 shrink-0 text-ink/40" flip aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </section>
    ) : null}
  </div>
)

const MilestoneRow = ({
  milestone,
  done,
  onToggle,
  onSkill
}: {
  milestone: Milestone
  done: boolean
  onToggle: () => void
  onSkill: () => void
}) => {
  const area = areaMeta(milestone.skill)
  return (
    <div className="flex items-center gap-2 rounded-2xl border border-border-subtle bg-white p-2.5">
      <button
        type="button"
        data-toggle-tonggak={milestone.id}
        onClick={onToggle}
        className="flex min-h-[44px] min-w-0 flex-1 items-center gap-2.5 text-left"
      >
        <span
          aria-hidden="true"
          className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-ink ${done ? 'bg-pine' : 'bg-white'}`}
        >
          {done ? <Centang className="h-3.5 w-3.5 text-white" /> : null}
        </span>
        <span className={`min-w-0 flex-1 text-xs font-bold leading-snug ${done ? 'text-ink' : 'text-ink/80'}`}>
          {milestone.text}
        </span>
      </button>
      <button
        type="button"
        data-area-tonggak={milestone.skill}
        onClick={onSkill}
        className={`shrink-0 rounded-full border border-ink/10 px-2 py-0.5 text-[11px] font-extrabold ${area.field} ${area.text}`}
      >
        {area.short}
      </button>
    </div>
  )
}

const FilterRail = ({ value, onChange }: { value: string; onChange: (key: string) => void }) => {
  const railRef = useRef<HTMLDivElement>(null)
  const [edge, setEdge] = useState({ awal: true, ujung: false })

  useEffect(() => {
    const node = railRef.current
    if (!node) return
    const measure = () => {
      const max = Math.max(0, node.scrollWidth - node.clientWidth)
      setEdge({ awal: node.scrollLeft <= 1, ujung: max < 2 || node.scrollLeft >= max - 1 })
    }
    measure()
    node.addEventListener('scroll', measure, { passive: true })
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure)
    observer?.observe(node)
    return () => {
      node.removeEventListener('scroll', measure)
      observer?.disconnect()
    }
  }, [])

  return (
    <div ref={railRef} data-awal={String(edge.awal)} data-ujung={String(edge.ujung)} className="filter-rail -mx-4 mt-3 overflow-x-auto px-4">
      <div role="group" aria-label="Saring menurut area" className="flex w-max gap-1.5 pb-1">
        {AREA_FILTERS.map((item) => (
          <button
            key={item.key}
            type="button"
            data-filter={item.key}
            aria-pressed={value === item.key}
            onClick={() => onChange(item.key)}
            className={`chip min-h-[36px] shrink-0 px-3 text-xs font-extrabold transition-colors ${
              value === item.key ? 'border-ink bg-white font-black shadow-[0_2px_0_0_var(--color-ink)]' : ''
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  )
}

const PerkembanganTab = ({
  child,
  ageLine,
  monthIso,
  monthCount,
  monthMinutes,
  activeDays,
  skills,
  skillMax,
  onSkill,
  seen,
  next,
  allSeen,
  onToggleAllSeen,
  filterKey,
  onFilter,
  milestones,
  totalMilestones,
  checks,
  expandedMilestones,
  onToggleMilestone,
  onToggleAllMilestones,
  entries,
  onAddNote,
  onDeleteNote,
  onShareWeek
}: {
  child: Child
  ageLine: string
  monthIso: string
  monthCount: number
  monthMinutes: number
  activeDays: number
  skills: ReturnType<typeof countSkillPlays>
  skillMax: number
  onSkill: (key: string) => void
  seen: Milestone[]
  next: Milestone[]
  allSeen: boolean
  onToggleAllSeen: () => void
  filterKey: string
  onFilter: (key: string) => void
  milestones: Milestone[]
  totalMilestones: number
  checks: Record<string, string>
  expandedMilestones: boolean
  onToggleMilestone: (id: string) => void
  onToggleAllMilestones: () => void
  entries: ReturnType<typeof journalEntries>
  onAddNote: () => void
  onDeleteNote: (id: string) => void
  onShareWeek: () => void
}) => {
  const stats = [
    { key: 'aktivitas', value: monthCount, label: 'aktivitas', Icon: MainSekarang },
    { key: 'menit', value: monthMinutes, label: 'menit bermain', Icon: Durasi },
    { key: 'hari', value: activeDays, label: 'hari aktif', Icon: Kalender }
  ]

  return (
    <div>
      <section data-testid="ringkasan-bulan" className="card-enter-1 mt-3 overflow-hidden rounded-3xl bg-sage-soft">
        <div className="flex items-center gap-2.5 px-4 pb-2.5 pt-3.5">
          <span aria-hidden="true" className="shrink-0">
            <Kalender className="h-7 w-7" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="text-base font-black leading-tight text-ink">Ringkasan Bulan Ini</h2>
            <p className="mt-0.5 text-xs font-bold text-ink/75">Periode {monthRangeLabel(monthIso)}</p>
          </div>
        </div>
        <ul className="grid grid-cols-3 border-t border-white">
          {stats.map(({ key, value, label, Icon }) => (
            <li key={key} className="border-r border-white px-2 py-3 text-center last:border-r-0">
              <Icon className="mx-auto mb-1 h-5 w-5" aria-hidden="true" />
              <p className="text-2xl font-black leading-none text-ink tabular-nums">{value}</p>
              <p className="mt-1 text-[11px] font-bold leading-tight text-ink/75">{label}</p>
            </li>
          ))}
        </ul>
        <div className="border-t border-white px-4 py-3">
          <button
            type="button"
            data-testid="bagikan-cerita"
            onClick={onShareWeek}
            className="btn btn-white flex min-h-[48px] w-full items-center justify-center gap-2 text-sm"
          >
            <Bagikan className="h-5 w-5 shrink-0" />
            Bagikan Cerita Minggu Ini
          </button>
          <p className="mt-2 text-center text-[11px] font-bold leading-snug text-ink/75">
            Ringkasan main dan cerita Bunda minggu ini, untuk mengevaluasi tumbuh kembang si kecil.
          </p>
        </div>
      </section>

      <section className="card card-enter-2 mt-3 p-4" aria-label="Area yang distimulasi">
        <SectionHead
          icon={<Buku className="h-7 w-7" />}
          title="Area yang Distimulasi"
          caption="Jumlah aktivitas per area bulan ini. Ketuk satu area untuk penjelasan."
        />
        {skills.length ? (
          <ul className="mt-3 space-y-2.5">
            {skills.map((skill) => {
              const area = areaMeta(skill.key)
              return (
                <li key={skill.key}>
                  <button
                    type="button"
                    data-area={skill.key}
                    onClick={() => onSkill(skill.key)}
                    className="flex w-full items-center gap-2.5 text-left"
                  >
                    <span
                      aria-hidden="true"
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl border border-ink/10 text-base ${area.field}`}
                    >
                      {SKILL_DETAILS[skill.key]?.emoji ?? '⭐'}
                    </span>
                    <span className="w-[5.25rem] shrink-0 truncate text-xs font-extrabold text-ink">{area.label}</span>
                    <span className="area-bar min-w-0 flex-1">
                      <span style={{ width: `${Math.max(8, Math.round((skill.count / skillMax) * 100))}%` }} />
                    </span>
                    <span className="w-9 shrink-0 text-right text-xs font-black text-ink tabular-nums">{skill.count}×</span>
                  </button>
                </li>
              )
            })}
          </ul>
        ) : (
          <p className="mt-3 rounded-2xl border border-dashed border-ink/20 px-3 py-3 text-xs font-bold leading-relaxed text-ink/75">
            Area yang distimulasi akan terlihat setelah {child.name} menyelesaikan beberapa aktivitas bulan ini.
          </p>
        )}
      </section>

      <section className="card card-enter-3 mt-3 p-4" aria-label="Hal yang mulai terlihat">
        <SectionHead
          icon={<Balok className="h-7 w-7" />}
          title="Hal yang Mulai Terlihat"
          caption="Berdasarkan catatan dan observasi Bunda"
          action={
            seen.length > 3
              ? {
                  label: allSeen ? 'Ringkas' : 'Lihat semua',
                  onClick: onToggleAllSeen,
                  testId: 'lihat-semua-terlihat'
                }
              : undefined
          }
        />
        {seen.length || next.length ? (
          <ul className="mt-3 space-y-2">
            {(allSeen ? seen : seen.slice(0, 3)).map((milestone) => (
              <li key={milestone.id} data-terlihat className="flex items-start gap-2.5">
                <span className="mt-px shrink-0" aria-hidden="true">
                  <Centang className="h-4 w-4 text-pine" />
                </span>
                <span className="text-xs font-bold leading-relaxed text-ink">{positiveSeen(milestone.text)}</span>
              </li>
            ))}
            {next.slice(0, 1).map((milestone) => (
              <li key={milestone.id} data-terlihat className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 rounded-full border-2 border-dashed border-ink/30"
                />
                <span className="text-xs font-bold leading-relaxed text-ink/75">{milestone.text}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 rounded-2xl border border-dashed border-ink/20 px-3 py-3 text-xs font-bold leading-relaxed text-ink/75">
            Belum ada tonggak untuk usia {ageLine}. Tandai yang sudah terlihat, ya.
          </p>
        )}
        <p className="mt-3 text-[11px] font-bold leading-relaxed text-ink/75">
          Bukan penilaian dokter. Bila ada yang dikhawatirkan, konsultasikan ke dokter anak ya, Bunda.
        </p>
      </section>

      <section data-testid="tonggak-perkembangan" className="card card-enter-4 mt-3 p-4" aria-label="Tonggak perkembangan">
        <div className="flex items-center gap-2.5">
          <span aria-hidden="true" className="shrink-0">
            <Tunas className="h-7 w-7" />
          </span>
          <h2 className="text-base font-black leading-tight text-ink">Tonggak Perkembangan</h2>
        </div>
        <p className="mt-1.5 flex items-start justify-between gap-2.5">
          <span className="text-xs font-bold leading-relaxed text-ink/75">
            Tandai yang sudah terlihat. Ini stimulasi, bukan target wajib.
          </span>
          <span className="chip shrink-0 whitespace-nowrap">{ageLine}</span>
        </p>

        <FilterRail value={filterKey} onChange={onFilter} />

        {milestones.length ? (
          <ul data-testid="milestone-list" className="mt-2 space-y-2">
            {milestones.map((milestone) => (
              <li key={milestone.id} data-tonggak={milestone.id}>
                <MilestoneRow
                  milestone={milestone}
                  done={checks[milestone.id] !== undefined}
                  onToggle={() => onToggleMilestone(milestone.id)}
                  onSkill={() => onSkill(milestone.skill)}
                />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 rounded-2xl border border-dashed border-ink/20 px-3 py-3 text-xs font-bold text-ink/75">
            Belum ada tonggak di area ini untuk usia {ageLine}.
          </p>
        )}

        {totalMilestones > milestones.length || expandedMilestones ? (
          <QuietLink
            label={expandedMilestones ? 'Ringkas lagi' : `Lihat semua tonggak (${totalMilestones})`}
            onClick={onToggleAllMilestones}
            testId="lihat-semua-tonggak"
          />
        ) : null}
      </section>

      <section className="card card-enter-4 mt-3 p-4" aria-label="Jurnal Bunda">
        <div className="flex items-start gap-2.5">
          <span aria-hidden="true" className="mt-0.5 shrink-0">
            <Buku className="h-7 w-7" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="text-base font-black leading-tight text-ink">Jurnal Bunda</h2>
            <p className="mt-0.5 text-xs font-bold leading-snug text-ink/75">
              Perjalanan, momen, dan hal menarik yang kamu lihat.
            </p>
          </div>
          <button
            type="button"
            data-tambah-catatan
            onClick={onAddNote}
            className="checkin-option flex min-h-[40px] shrink-0 items-center gap-1 rounded-xl px-3 text-xs font-extrabold"
          >
            <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
            Catat
          </button>
        </div>

        {entries.length ? (
          <ul className="linimasa mt-4 space-y-2.5">
            {entries.slice(0, 8).map((entry) => {
              const stamp = dayMonthLabel(entry.date)
              return (
                <li key={entry.key} data-kind={entry.kind} data-jurnal-entry>
                  <div className="flex items-center gap-2">
                    <span className="w-12 shrink-0 text-center">
                      <span className="block text-base font-black leading-none text-ink tabular-nums">
                        {stamp.day}
                      </span>
                      <span className="mt-0.5 block text-[11px] font-bold leading-none text-ink/75">
                        {stamp.month}
                      </span>
                    </span>
                    <div className="min-w-0 flex-1 rounded-2xl border border-border-subtle bg-white px-3 py-2.5">
                      <p className="text-xs font-bold leading-relaxed text-ink">{entry.text}</p>
                      <div className="mt-1.5 flex items-center gap-2">
                        <span className="chip px-2 py-0 text-[11px] font-extrabold">
                          {entry.kind === 'catatan' ? 'Catatan' : 'Momen'}
                        </span>
                        {entry.deletable ? (
                          <button
                            type="button"
                            data-hapus-catatan={entry.key}
                            onClick={() => onDeleteNote(entry.key)}
                            className="ml-auto text-[11px] font-black text-ink/75 underline underline-offset-2"
                          >
                            Hapus
                          </button>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        ) : (
          <p className="mt-3 rounded-2xl border border-dashed border-ink/20 px-3 py-3 text-xs font-bold leading-relaxed text-ink/75">
            Belum ada catatan untuk {child.name}. Tulis satu hal kecil yang kamu lihat hari ini.
          </p>
        )}
      </section>
    </div>
  )
}

export const Progress = () => {
  const isoNow = isoToday()
  const profiles = useChildren()
  const history = useHistory()
  const [tab, setTab] = useState<TabKey>('aktivitas')
  const [childId, setChildId] = useState(readSelected)
  const [selectedDate, setSelectedDate] = useState(isoNow)
  const [monthIso, setMonthIso] = useState(() => monthStart(isoNow))
  const [skillKey, setSkillKey] = useState<string | null>(null)
  const [areaFilter, setAreaFilter] = useState('semua')
  const [allMilestones, setAllMilestones] = useState(false)
  const [allSeen, setAllSeen] = useState(false)
  const [allHistory, setAllHistory] = useState(false)
  const [noteOpen, setNoteOpen] = useState(false)
  const [noteDraft, setNoteDraft] = useState('')

  useEffect(() => {
    if (!profiles.length || profiles.some((child) => child.id === childId)) return
    setChildId(profiles[0].id)
  }, [profiles, childId])

  const child = useMemo(() => profiles.find((c) => c.id === childId) ?? profiles[0] ?? null, [profiles, childId])
  const bucket: Bucket = child ? childBucket(child, isoNow) ?? child.bucket : '24-36'
  const ageLine = child ? bucketLabel(bucket) : ''

  const ownRecords = useMemo(() => (child ? recordsFor(history, child.id) : []), [history, child])
  const allLogs = useMemo(() => logsByDate(ownRecords), [ownRecords])
  const monthLogs = useMemo(() => logsForMonth(allLogs, monthIso), [allLogs, monthIso])
  const notes = useJournalNotes(child?.id ?? '')
  const photos = useDayPhotos(child?.id ?? '')
  const checks = useMilestoneChecks(child?.id ?? '')

  const week = useMemo(() => weekOf(selectedDate), [selectedDate])
  const weekLogs = useMemo(
    () => logsInRange(allLogs, week[0].iso, week[week.length - 1].iso),
    [allLogs, week]
  )
  const playedDates = useMemo(() => new Set(monthLogs.map((log) => log.date)), [monthLogs])

  const dayLog = useMemo(() => allLogs.find((log) => log.date === selectedDate) ?? null, [allLogs, selectedDate])
  const previousLogs = useMemo(() => allLogs.filter((log) => log.date < selectedDate), [allLogs, selectedDate])
  const shownHistory = allHistory ? previousLogs.slice(0, 12) : previousLogs.slice(0, 3)

  const monthCount = monthLogs.reduce((total, log) => total + log.count, 0)
  const monthMinutes = monthLogs.reduce((total, log) => total + log.minutes, 0)

  const skills = useMemo(
    () => countSkillPlays(ownRecords.filter((record) => monthKey(record.date) === monthKey(monthIso))),
    [ownRecords, monthIso]
  )
  const topSkills = skills.slice(0, 6)

  const milestones = useMemo(() => milestonesForBucket(bucket), [bucket])
  const seen = useMemo(
    () => milestones.filter((m) => checks[m.id] !== undefined).sort((a, b) => (checks[b.id] ?? '').localeCompare(checks[a.id] ?? '')),
    [milestones, checks]
  )
  const next = useMemo(() => milestones.filter((m) => checks[m.id] === undefined), [milestones, checks])

  const filter = AREA_FILTERS.find((item) => item.key === areaFilter) ?? AREA_FILTERS[0]
  const filteredMilestones = useMemo(
    () => (filter.match.length ? milestones.filter((m) => filter.match.includes(m.skill)) : milestones),
    [milestones, filter]
  )
  const shownMilestones = allMilestones ? filteredMilestones : filteredMilestones.slice(0, 5)

  const entries = useMemo(() => journalEntries(child?.id ?? '', notes, photos), [child?.id, notes, photos])

  const isToday = selectedDate === isoNow
  const tip = child ? tipsFor(child.id, selectedDate) : TIP_SET[0]

  const goToDate = (iso: string) => {
    setSelectedDate(iso)
    setMonthIso(monthStart(iso))
  }

  const browse = () => {
    if (child) setBucket(bucket, 'library_bucket_preset')
    location.hash = '#/library'
  }

  const saveNote = () => {
    if (!child || !noteDraft.trim()) return
    addJournalNote(child.id, noteDraft, selectedDate)
    setNoteDraft('')
    setNoteOpen(false)
  }

  if (!child) {
    return (
      <AppShell active="progress">
        <div className="card mt-8 py-8 text-center">
          <span className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-3xl border border-ink/10 bg-candy-sky">
            <ParentChild className="h-8 w-8" />
          </span>
          <p className="text-lg font-black text-ink">Belum ada profil anak.</p>
          <p className="mx-auto mt-1 max-w-[30ch] text-xs font-bold leading-relaxed text-ink/75">
            Tambahkan profil anak dulu supaya jurnal dan perkembangannya bisa dibaca.
          </p>
          <a href="#/profil" className="btn btn-yellow mt-4">
            Kelola Profil Anak
          </a>
        </div>
      </AppShell>
    )
  }

  return (
    <AppShell active="progress">
      <header>
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-ink/10 bg-candy-lime/70"
            aria-hidden="true"
          >
            <Tunas className="h-7 w-7 text-ink" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-black uppercase tracking-wide text-ink/75">Jurnal &amp; Progres</p>
            <h1 className="truncate text-xl font-black text-ink">Catatan Bermain</h1>
          </div>
        </div>
      </header>

      <JurnalChildPicker
        profiles={profiles}
        selectedId={child.id}
        isoNow={isoNow}
        onSelect={(id) => {
          setChildId(id)
          writeSelected(id)
          setAreaFilter('semua')
          setAllMilestones(false)
          setAllSeen(false)
        }}
        onManage={() => {
          location.hash = '#/profil'
        }}
      />

      <div className="tabswitch mt-4" role="tablist" aria-label="Tampilan jurnal">
        <span className="tabswitch-thumb" data-at={tab === 'perkembangan' ? '1' : '0'} aria-hidden="true" />
        {TABS.map((item) => (
          <button
            key={item.key}
            type="button"
            role="tab"
            id={`tab-${item.key}`}
            data-testid={`tab-${item.key}`}
            aria-selected={tab === item.key}
            aria-controls="jurnal-panel"
            tabIndex={tab === item.key ? 0 : -1}
            onClick={() => setTab(item.key)}
            onKeyDown={(event) => {
              if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
              event.preventDefault()
              const next = tab === 'aktivitas' ? 'perkembangan' : 'aktivitas'
              setTab(next)
              document.getElementById(`tab-${next}`)?.focus()
            }}
            className="tabswitch-btn"
          >
            {item.label}
          </button>
        ))}
      </div>

      <MonthStrip
        monthIso={monthIso}
        selectedDate={selectedDate}
        playedDates={playedDates}
        isoNow={isoNow}
        onSelect={goToDate}
        onMonthChange={(iso) => {
          const [y, m] = [Number(iso.slice(0, 4)), Number(iso.slice(5, 7))]
          const d = Number(selectedDate.slice(8, 10))
          const lastDay = new Date(y, m, 0).getDate()
          goToDate(`${y}-${String(m).padStart(2, '0')}-${String(Math.min(d, lastDay)).padStart(2, '0')}`)
        }}
      />

      <div id="jurnal-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="mt-4">
        {tab === 'aktivitas' ? (
          <AktivitasTab
            child={child}
            date={selectedDate}
            isToday={isToday}
            dayRecords={dayLog?.records ?? []}
            historyLogs={shownHistory}
            hasMoreHistory={previousLogs.length > shownHistory.length}
            expandedHistory={allHistory}
            onBrowse={browse}
            tip={tip}
            onSelectDate={goToDate}
            onToggleHistory={() => setAllHistory((value) => !value)}
            weekCount={weekLogs.reduce((total, log) => total + log.count, 0)}
          />
        ) : (
          <PerkembanganTab
            child={child}
            ageLine={ageLine}
            monthIso={monthIso}
            monthCount={monthCount}
            monthMinutes={monthMinutes}
            activeDays={monthLogs.length}
            skills={topSkills}
            skillMax={skills[0]?.count ?? 1}
            onSkill={setSkillKey}
            seen={seen}
            next={next}
            allSeen={allSeen}
            onToggleAllSeen={() => setAllSeen((value) => !value)}
            filterKey={areaFilter}
            onFilter={setAreaFilter}
            milestones={shownMilestones}
            totalMilestones={filteredMilestones.length}
            checks={checks}
            expandedMilestones={allMilestones}
            onToggleMilestone={(id) => setMilestoneCheck(child.id, id, checks[id] === undefined)}
            onToggleAllMilestones={() => setAllMilestones((value) => !value)}
            entries={entries}
            onAddNote={() => {
              setNoteDraft('')
              setNoteOpen(true)
            }}
            onDeleteNote={(id) => deleteJournalNote(child.id, id)}
            onShareWeek={() =>
              shareText(rekapMingguan(child.name, week, ownRecords, notes), 'Cerita Main Minggu Ini')
            }
          />
        )}
      </div>

      <SkillInfoModal skillKey={skillKey} onClose={() => setSkillKey(null)} />

      <BottomSheet
        open={noteOpen}
        title="Catatan untuk Jurnal"
        onClose={() => setNoteOpen(false)}
        footer={
          <div className="flex gap-2.5 pb-1">
            <button
              type="button"
              onClick={() => setNoteOpen(false)}
              className="checkin-option min-h-[48px] flex-1 rounded-2xl text-sm font-extrabold"
            >
              Batal
            </button>
            <button
              type="button"
              data-simpan-catatan
              onClick={saveNote}
              disabled={!noteDraft.trim()}
              className="btn btn-yellow min-h-[48px] flex-1 rounded-2xl text-sm font-black disabled:opacity-50"
            >
              Simpan
            </button>
          </div>
        }
      >
        <p className="text-xs font-bold leading-relaxed text-ink/75">
          Tulis hal kecil yang kamu lihat hari ini. Tanggalnya mengikuti tanggal yang sedang dibuka.
        </p>
        <textarea
          data-note-input
          value={noteDraft}
          onChange={(event) => setNoteDraft(event.target.value)}
          maxLength={300}
          rows={5}
          placeholder={`mis. ${child.name} mulai meniru bunyi kucing, meong!`}
          className="input mt-3 min-h-[120px] w-full resize-none leading-relaxed"
        />
        <p className="mt-1 text-right text-[11px] font-bold text-ink/75 tabular-nums">{noteDraft.length}/300</p>
      </BottomSheet>
    </AppShell>
  )
}
