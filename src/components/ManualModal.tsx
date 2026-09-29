import { useEffect, useRef, useState } from 'react'
import { Btn, SectionLabel } from './Ui'
import { useEscapeKey } from './useEscapeKey'
import { CATEGORIES, CATEGORY_META } from '../data/activities'
import type { Category } from '../data/activities'
import { MANUAL_TEMPLATES, manualTemplatesByCategory } from '../data/manualTemplates'
import { guideFor } from '../data/manualGuides'
import { MOODS } from '../lib/mood'
import type { MoodKey } from '../lib/mood'
import { ObservasiPicker } from './ObservasiPicker'
import { addPlayRecord } from '../store/store'
import { useActiveChildren } from '../store/useStore'
import { childBucket } from '../lib/child'
import { isoToday } from '../store/store'

export const ManualModal = ({
  open,
  category,
  onClose
}: {
  open: boolean
  category: Category | null
  onClose: () => void
}) => {
  const [cat, setCat] = useState<Category | null>(category)
  const [selected, setSelected] = useState<string | null>(null)
  const [mood, setMood] = useState<MoodKey | null>(null)
  const [error, setError] = useState('')
  const titleRef = useRef<HTMLInputElement>(null)
  const noteRef = useRef<HTMLTextAreaElement>(null)
  useEscapeKey(open, onClose)
  const activeChildren = useActiveChildren()
  const bucket = activeChildren.length ? childBucket(activeChildren[0], isoToday()) : null
  const guide = selected && bucket ? guideFor(selected, bucket) : null

  const copyGuide = () => {
    if (!guide || !noteRef.current) return
    const last = guide.text.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean).pop() ?? ''
    noteRef.current.value = last ? `${last}.` : ''
  }

  useEffect(() => {
    if (open) {
      setCat(category)
      setSelected(null)
      setMood(null)
      setError('')
    }
  }, [category, open])

  if (!open) return null

  const templates = cat ? manualTemplatesByCategory(cat) : MANUAL_TEMPLATES

  const save = () => {
    const template = templates.find((t) => t.id === selected) ?? null
    const freeTitle = titleRef.current?.value.trim() ?? ''
    const title = template?.title ?? freeTitle
    const validMood = mood && (MOODS as readonly string[]).includes(mood) ? mood : null
    if (!cat || !title) {
      setError('Pilih salah satu template atau tulis sendiri ya, Bunda.')
      return
    }
    if (!validMood) {
      setError('Pilih respons si kecil dulu ya, Bunda.')
      return
    }
    addPlayRecord(template ? `manual:${template.id}` : 'manual:bebas', {
      source: 'manual',
      category: cat === 'bermain' ? 'bermain' : cat,
      title,
      note: noteRef.current?.value ?? '',
      mood: validMood
    })
    onClose()
  }

  const activePrompt = templates.find((t) => t.id === selected)?.prompt ?? 'Ada momen apa hari ini?'

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40 backdrop-blur-xs overflow-y-auto">
      <div className="card p-5 bg-white border border-border-subtle rounded-3xl max-w-md w-full my-auto shadow-2xl card-enter max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between pb-3 border-b border-border-subtle shrink-0">
          <h3 className="text-lg font-black text-ink">Tambah Aktivitas</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="checkin-option w-11 min-h-[44px] rounded-xl p-0 text-lg font-black"
          >
            ✕
          </button>
        </div>
        <div className="pt-4 space-y-4 overflow-y-auto">
          <div>
            <SectionLabel>Kategori</SectionLabel>
            <div className="flex flex-wrap gap-2 mt-1.5">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => {
                    setCat(c)
                    setSelected(null)
                  }}
                  className={`checkin-option px-3.5 min-h-[46px] text-sm font-extrabold${cat === c ? ' is-selected' : ''}`}
                >
                  {CATEGORY_META[c].label}
                </button>
              ))}
            </div>
          </div>
          {templates.length ? (
            <div>
              <SectionLabel>Template</SectionLabel>
              <div className="flex flex-wrap gap-2 mt-1.5">
                {templates.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    data-template={t.id}
                    onClick={() => setSelected(t.id)}
                    className={`checkin-option px-3.5 min-h-[46px] text-sm font-extrabold${selected === t.id ? ' is-selected' : ''}`}
                  >
                    {t.title}
                  </button>
                ))}
              </div>
            </div>
          ) : null}
          <div>
            <SectionLabel>{templates.length ? 'Atau tulis sendiri' : 'Tulis aktivitasnya sendiri'}</SectionLabel>
            <input
              ref={titleRef}
              type="text"
              placeholder="mis. Menyiram tanaman"
              className="input mt-1.5"
              maxLength={80}
            />
          </div>
          <ObservasiPicker value={mood} onChange={setMood} />
          <div>
            <SectionLabel>Catatan tambahan · opsional</SectionLabel>
            <p className="text-xs font-bold text-ink/60 mt-1">{activePrompt}</p>
            {guide ? (
              <div data-testid="manual-guide" className="mt-2 rounded-2xl bg-candy-sky/40 border border-ink/10 px-3.5 py-2.5">
                <p className="text-sm font-bold text-ink leading-relaxed">{guide.text}</p>
                <button
                  type="button"
                  data-salin-catatan
                  onClick={copyGuide}
                  className="mt-2 text-xs font-black text-sky-900 underline"
                >
                  Salin ke catatan
                </button>
              </div>
            ) : null}
            <textarea
              ref={noteRef}
              id="manual-note"
              rows={2}
              placeholder="Tulis catatan singkat..."
              className="input mt-1.5"
              maxLength={280}
            />
          </div>
          {error ? <p className="text-sm font-bold text-red-600">{error}</p> : null}
          <Btn color="yellow" full className="min-h-[52px]" onClick={save}>
            <span data-save-manual>✓ Selesai & Simpan</span>
          </Btn>
        </div>
      </div>
    </div>
  )
}
