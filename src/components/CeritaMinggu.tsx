import { Chevron } from './icons'
import type { JournalNote, PlayRecord } from '../lib/types'
import { activityMinutes, isManualRecord, recordTitle, weekOf, weekRangeLabel } from '../lib/journal'
import { moodDisplay } from '../lib/mood'

interface CeritaMingguProps {
  childName: string
  isoNow: string
  records: PlayRecord[]
  notes: JournalNote[]
  className?: string
}

export const CeritaMinggu = ({ childName, isoNow, records, notes, className = '' }: CeritaMingguProps) => {
  const week = weekOf(isoNow)
  const inWeek = new Set(week.map((day) => day.iso))
  const scoped = records.filter((record) => inWeek.has(record.date)).sort((a, b) => a.date.localeCompare(b.date))
  const weekNotes = notes.filter((note) => inWeek.has(note.date)).sort((a, b) => a.date.localeCompare(b.date))

  const days = new Set(scoped.map((record) => record.date)).size
  const minutes = scoped.reduce((total, record) => total + activityMinutes(record.activityId), 0)

  const titles: string[] = []
  for (const record of scoped) {
    const title = isManualRecord(record)
      ? record.title?.trim() || 'Aktivitas sendiri'
      : recordTitle(record)
    if (!titles.includes(title)) titles.push(title)
  }

  const latestNote = weekNotes[weekNotes.length - 1]?.text.trim()
  const latestRecordNote = [...scoped].reverse().find((record) => record.note?.trim())?.note?.trim()
  const cerita = latestNote || latestRecordNote
  const moodTerakhir = [...scoped].reverse().find((record) => record.mood)?.mood

  return (
    <section data-testid="ringkas-minggu" className={`card card-enter border-border-subtle bg-white p-4 ${className}`}>
      <div className="flex items-center gap-2">
        <p className="min-w-0 flex-1">
          <span className="block text-base font-black leading-tight text-ink">Cerita Minggu Ini</span>
          <span className="mt-0.5 block text-xs font-bold text-ink/75">
            {childName} · {weekRangeLabel(week)}
          </span>
        </p>
        <a
          href="#/progress"
          data-testid="lihat-jurnal"
          className="flex min-h-[44px] shrink-0 items-center gap-0.5 text-xs font-black text-pine-deep"
        >
          Lihat jurnal
          <Chevron className="h-4 w-4 shrink-0" flip />
        </a>
      </div>

      {scoped.length ? (
        <>
          <p className="mt-2.5 text-sm font-black text-ink">
            {scoped.length} kali main di {days} hari · {minutes} menit
          </p>
          {titles.length ? (
            <div className="mt-2.5">
              <p className="text-[11px] font-black uppercase tracking-wide text-ink/75">Yang sering:main</p>
              <ul className="mt-1 space-y-1">
                {titles.slice(0, 3).map((title) => (
                  <li key={title} className="truncate text-xs font-bold text-ink/75">
                    {title}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {cerita || moodTerakhir ? (
            <p className="mt-2.5 rounded-2xl border border-border-subtle bg-paper/60 px-3 py-2 text-xs font-bold leading-relaxed text-ink/80">
              {cerita ? `Cerita Bunda: "${cerita}"` : moodDisplay(moodTerakhir)}
            </p>
          ) : null}
        </>
      ) : (
        <p className="mt-2.5 text-sm font-bold leading-relaxed text-ink/80">
          Belum ada main yang tercatat minggu ini. Mulai pelan-pelan juga penting ya, Bunda.
        </p>
      )}

      <p className="mt-2.5 text-[11px] font-bold leading-snug text-ink/75">
        Catatan pengamatan pribadi, bukan penilaian medis.
      </p>
    </section>
  )
}

