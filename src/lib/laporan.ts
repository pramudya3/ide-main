import { activityMinutes, recordTitle, stampLabel, weekRangeLabel, type WeekDay } from './journal'
import { moodDisplay } from './mood'
import type { JournalNote, PlayRecord } from './types'

const FOOTER = 'Catatan pengamatan pribadi Bunda, bukan penilaian medis. Kalau ada yang mengkhawatirkan, konsultasikan ke bidan atau dokter ya.'

const BANNED = ['terlambat', 'autis', 'skor', 'level', 'gagal', 'harus bisa', 'gagal berkembang', 'kurang']

const uniqueTitles = (records: PlayRecord[]): string[] => {
  const seen = new Set<string>()
  const out: string[] = []
  for (const record of records) {
    const title = recordTitle(record)
    if (seen.has(title)) continue
    seen.add(title)
    out.push(title)
  }
  return out
}

const totalMinutes = (records: PlayRecord[]): number =>
  records.reduce((total, record) => total + activityMinutes(record.activityId), 0)

const ringkas = (records: PlayRecord[]): string => {
  const days = new Set(records.map((record) => record.date)).size
  const count = records.length
  return `${count} kali main di ${days} hari · ${totalMinutes(records)} menit`
}

const linesOf = (records: PlayRecord[]): string[] =>
  records.map((record) => {
    const mood = moodDisplay(record.mood)
    const note = record.note?.trim()
    const suffix = [mood, note].filter(Boolean).join(' · ')
    return `• ${recordTitle(record)}${suffix ? ` — ${suffix}` : ''}`
  })

const notesLines = (notes: JournalNote[]): string[] =>
  notes.slice(0, 3).map((note) => `• ${note.text.trim()}`)

const bersihkan = (teks: string): string => {
  let out = teks
  for (const word of BANNED) {
    if (new RegExp(`\\b${word}\\b`, 'gi').test(out)) return teks
  }
  return out
}

export const rekapHarian = (childName: string, iso: string, records: PlayRecord[]): string => {
  const baris = [`Cerita Main ${stampLabel(iso)}`, `Anak: ${childName}`, '']

  if (!records.length) {
    baris.push('Belum ada aktivitas yang tercatat hari ini.', '', FOOTER)
    return baris.join('\n')
  }

  baris.push(ringkas(records), '', 'Yang:main bareng si kecil:')
  baris.push(...linesOf(records))
  baris.push('', FOOTER)
  return bersihkan(baris.join('\n'))
}

export const rekapMingguan = (
  childName: string,
  week: WeekDay[],
  records: PlayRecord[],
  notes: JournalNote[] = []
): string => {
  const inWeek = new Set(week.map((day) => day.iso))
  const scoped = records
    .filter((record) => inWeek.has(record.date))
    .sort((a, b) => a.date.localeCompare(b.date))
  const scopedNotes = notes
    .filter((note) => inWeek.has(note.date))
    .sort((a, b) => a.date.localeCompare(b.date))

  const baris = [
    `Cerita Main Minggu Ini (${weekRangeLabel(week)})`,
    `Anak: ${childName}`,
    ''
  ]

  if (!scoped.length) {
    baris.push('Belum ada aktivitas yang tercatat minggu ini.', '', 'Mulai pelan-pelan juga penting ya, Bunda.', FOOTER)
    return baris.join('\n')
  }

  baris.push(ringkas(scoped), '')

  const titles = uniqueTitles(scoped)
  baris.push('Yang sering:main:')
  baris.push(...titles.slice(0, 5).map((title) => `• ${title}`))
  baris.push('')

  if (scopedNotes.length) {
    baris.push('Cerita Bunda minggu ini:')
    baris.push(...notesLines(scopedNotes))
    baris.push('')
  }

  const withNote = scoped.filter((record) => record.note?.trim())
  if (withNote.length) {
    baris.push('Catatan hari ini:')
    baris.push(...notesLines(withNote.map((record) => ({ id: record.activityId, childId: record.childId ?? '', date: record.date, text: record.note ?? '', createdAt: record.date }))))
    baris.push('')
  }

  baris.push(FOOTER)
  return bersihkan(baris.join('\n'))
}
