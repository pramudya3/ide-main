import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Field, SectionLabel } from './Ui'
import { DatePicker } from './DatePicker'
import { useEscapeKey } from './useEscapeKey'
import { DurationPills, ItemsGrid } from './ChildDefaults'
import { birthDateRange, bucketForMonths, monthsBetween } from '../lib/child'
import { isoToday } from '../store/store'
import type { Child } from '../lib/types'

interface ChildModalProps {
  open: boolean
  child: Child | null
  onClose: () => void
  onSave: (data: {
    name: string
    birthDate: string
    defaultDuration?: string
    items?: string[]
  }) => void
}

const DEFAULT_DURATION = '10'

const toItemList = (value: unknown): string[] => (Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string') : [])

export const ChildModal = ({ open, child, onClose, onSave }: ChildModalProps) => {
  const [name, setName] = useState(child?.name ?? '')
  const [birthDate, setBirthDate] = useState(child?.birthDate ?? '')
  const [duration, setDuration] = useState(child?.defaultDuration ?? DEFAULT_DURATION)
  const [items, setItems] = useState<string[]>(toItemList(child?.items))
  const [error, setError] = useState('')
  useEscapeKey(open, onClose)

  useEffect(() => {
    if (!open) return
    setName(child?.name ?? '')
    setBirthDate(child?.birthDate ?? '')
    setDuration(child?.defaultDuration ?? DEFAULT_DURATION)
    setItems(toItemList(child?.items))
    setError('')
  }, [open, child])

  if (!open) return null

  const today = isoToday()
  const months = birthDate ? monthsBetween(birthDate, today) : null
  const bucket = months !== null ? bucketForMonths(months) : null

  const toggleItem = (v: string) =>
    setItems((prev) => (prev.includes(v) ? prev.filter((x) => x !== v) : [...prev, v]))

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim()) {
      setError('Tulis nama si kecil ya, Bunda.')
      return
    }
    if (!birthDate) {
      setError('Pilih tanggal lahir si kecil ya, Bunda.')
      return
    }
    if (!bucket) {
      setError('Umur si kecil belum masuk rentang 6 bulan – 5 tahun.')
      return
    }

    onSave({
      name: name.trim(),
      birthDate,
      defaultDuration: duration,
      items: items.length ? items : undefined
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40 backdrop-blur-xs overflow-y-auto">
      <div className="card p-5 bg-white border border-border-subtle rounded-3xl max-w-md w-full my-auto shadow-2xl card-enter max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between pb-3 border-b border-border-subtle shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{child ? '✏️' : '👶'}</span>
            <h3 className="text-lg font-black text-ink">
              {child ? 'Ubah Profil Anak' : 'Tambah Profil Anak'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-ink/40 hover:text-ink hover:bg-paper font-black text-base transition-colors"
            aria-label="Tutup"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="overflow-y-auto py-3 space-y-4 flex-1">
          {error ? (
            <div className="rounded-2xl border border-ink/15 bg-candy-pink/30 p-3 text-xs font-black text-ink">
              {error}
            </div>
          ) : null}

          <Field label="Siapa nama si kecil?">
            <input
              id="child-modal-name"
              type="text"
              placeholder="mis. Dinda"
              className="input"
              value={name}
              onChange={(e) => {
                setName(e.target.value)
                setError('')
              }}
            />
          </Field>

          <Field label="Kapan tanggal lahirnya?">
            <DatePicker
              id="child-modal-birthdate"
              min={birthDateRange(today).min}
              max={birthDateRange(today).max}
              value={birthDate}
              onChange={(val) => {
                setBirthDate(val)
                setError('')
              }}
            />
            {months !== null && months >= 0 ? (
              <p className="text-xs font-bold text-ink/60 mt-1">
                Usia saat ini: <span className="text-ink font-black">{months} bulan</span>
              </p>
            ) : null}
          </Field>

          <div>
            <SectionLabel>Waktu bermain bawaan</SectionLabel>
            <div className="mt-1.5">
              <DurationPills value={duration} onChange={setDuration} />
            </div>
          </div>

          <div>
            <SectionLabel>Benda di rumah</SectionLabel>
            <div className="mt-1.5">
              <ItemsGrid values={items} onToggle={toggleItem} />
            </div>
          </div>

          <div className="pt-2 flex gap-2.5 shrink-0">
            <button
              type="button"
              className="checkin-option flex-1 min-h-[48px] rounded-2xl text-sm font-extrabold"
              onClick={onClose}
            >
              Batal
            </button>
            <button
              type="submit"
              className="btn btn-yellow flex-1 min-h-[48px] rounded-2xl text-sm font-black"
            >
              {child ? 'Simpan' : 'Tambah'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
