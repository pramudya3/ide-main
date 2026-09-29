import { useEffect, useRef, useState } from 'react'
import { Btn, SectionLabel } from './Ui'
import { useEscapeKey } from './useEscapeKey'
import { Buku, ParentChild } from './icons'
import { CATEGORY_META } from '../data/activities'
import type { BankActivity } from '../data/bankActivities'
import { MOODS } from '../lib/mood'
import type { MoodKey } from '../lib/mood'
import { ObservasiPicker } from './ObservasiPicker'
import { addPlayRecord } from '../store/store'

export interface BankDetail {
  id: string
  title: string
  guide: string
  category: BankActivity['category']
  steps?: string[]
  script?: string[]
}

const cleanQuote = (text: string) => text.replace(/^["'“”«»\s]+|["'“”«»\s]+$/g, '').trim()
const formatGuide = (text: string) => {
  const trimmed = text.trim()
  if (!trimmed) return ''
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1)
}

export const BankModal = ({
  open,
  bank,
  onClose,
  onSaveNote
}: {
  open: boolean
  bank: BankDetail | null
  onClose: () => void
  onSaveNote?: (note: string, mood: MoodKey | null) => void
}) => {
  const noteRef = useRef<HTMLTextAreaElement>(null)
  const [mood, setMood] = useState<MoodKey | null>(null)
  const [error, setError] = useState('')
  useEscapeKey(open, onClose)

  useEffect(() => {
    if (open) {
      if (noteRef.current) noteRef.current.value = ''
      setMood(null)
      setError('')
    }
  }, [open, bank])

  if (!open || !bank) return null
  const meta = CATEGORY_META[bank.category]
  const validMood = mood && (MOODS as readonly string[]).includes(mood) ? mood : null

  const save = () => {
    if (!validMood) {
      setError('Pilih respons si kecil dulu ya, Bunda.')
      return
    }
    const note = noteRef.current?.value ?? ''
    if (onSaveNote) {
      onSaveNote(note, validMood)
    } else {
      addPlayRecord(bank.id, {
        source: 'bank',
        category: bank.category,
        title: bank.title,
        note,
        mood: validMood
      })
    }
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/50 backdrop-blur-xs overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="bank-modal-title"
    >
      <div
        data-testid="bank-modal"
        onClick={(e) => e.stopPropagation()}
        className="card p-5 max-w-md w-full my-auto card-enter max-h-[90vh] flex flex-col"
      >
        <div className="flex items-center justify-between pb-3 border-b-2 border-border-subtle shrink-0">
          <div className="flex items-center gap-2.5">
            <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-ink/10 ${meta.tile}`} aria-hidden="true">
              {bank.category === 'belajar' ? <Buku className="h-6 w-6" /> : <ParentChild className="h-6 w-6" />}
            </span>
            <p className={`text-xs font-black ${meta.text}`}>{meta.label}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="checkin-option w-11 min-h-[44px] rounded-xl p-0 text-lg font-black"
          >
            ✕
          </button>
        </div>
        <div className="pt-4 space-y-3 overflow-y-auto">
          <h3 id="bank-modal-title" className="text-lg font-black text-ink leading-snug">{bank.title}</h3>
          <p className="text-sm font-bold text-ink/80 leading-relaxed">{formatGuide(bank.guide)}</p>
          {bank.steps?.length ? (
            <div>
              <SectionLabel>Cara melakukan</SectionLabel>
              <ol className="mt-1.5 space-y-2">
                {bank.steps.map((s, i) => (
                  <li key={i} data-bank-step className="flex items-start gap-2.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-candy-yellow text-xs font-black text-ink">
                      {i + 1}
                    </span>
                    <span className="text-sm font-bold text-ink leading-relaxed pt-0.5">{s}</span>
                  </li>
                ))}
              </ol>
            </div>
          ) : null}
          {bank.script?.length ? (
            <div className="rounded-2xl bg-amber-50/70 border border-amber-200/60 px-4 py-2.5 space-y-1.5">
              {bank.script.map((s, i) => (
                <p key={i} className="text-sm font-bold text-amber-950 leading-relaxed">“{cleanQuote(s)}”</p>
              ))}
            </div>
          ) : null}
          <ObservasiPicker value={mood} onChange={setMood} />
          <div>
            <SectionLabel>Catatan tambahan · opsional</SectionLabel>
            <textarea
              ref={noteRef}
              id="bank-note"
              rows={2}
              placeholder="Tulis yang dilakukan si kecil..."
              className="input mt-1.5"
              maxLength={280}
            />
          </div>
          {error ? <p className="text-sm font-bold text-red-600">{error}</p> : null}
          <Btn color="yellow" full className="min-h-[52px]" onClick={save}>
            <span data-save-bank>✓ Selesai & Simpan</span>
          </Btn>
        </div>
      </div>
    </div>
  )
}
