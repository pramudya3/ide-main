import { useEffect, useRef } from 'react'
import { Btn, SectionLabel } from './Ui'
import { useEscapeKey } from './useEscapeKey'
import { CATEGORY_META } from '../data/activities'
import type { BankActivity } from '../data/bankActivities'
import { addPlayRecord } from '../store/store'

export const BankModal = ({
  open,
  bank,
  onClose
}: {
  open: boolean
  bank: BankActivity | null
  onClose: () => void
}) => {
  const noteRef = useRef<HTMLTextAreaElement>(null)
  useEscapeKey(open, onClose)

  useEffect(() => {
    if (open && noteRef.current) noteRef.current.value = ''
  }, [open, bank])

  if (!open || !bank) return null
  const meta = CATEGORY_META[bank.category]

  const save = () => {
    addPlayRecord(bank.id, {
      source: 'bank',
      category: bank.category,
      title: bank.title,
      note: noteRef.current?.value ?? ''
    })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40 backdrop-blur-xs overflow-y-auto">
      <div data-testid="bank-modal" className="card p-5 bg-white border border-border-subtle rounded-3xl max-w-md w-full my-auto shadow-2xl card-enter max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between pb-3 border-b border-border-subtle shrink-0">
          <p className={`text-xs font-black ${meta.text}`}>{meta.label}</p>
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
          <h3 className="text-lg font-black text-ink leading-snug">{bank.title}</h3>
          <p className="text-sm font-bold text-ink/80 leading-relaxed">{bank.guide}</p>
          <div>
            <SectionLabel>Catatan (opsional)</SectionLabel>
            <textarea
              ref={noteRef}
              id="bank-note"
              rows={2}
              placeholder="Tulis yang dilakukan si kecil..."
              className="input mt-1.5"
              maxLength={280}
            />
          </div>
          <Btn color="yellow" full className="min-h-[52px]" onClick={save}>
            <span data-save-bank>Simpan</span>
          </Btn>
        </div>
      </div>
    </div>
  )
}
