import { useEffect, useRef, useState } from 'react'
import { Kamera } from './icons'
import { compressPhoto } from '../lib/photo'
import { deleteDayPhoto, setDayPhoto } from '../store/store'
import { useDayPhoto } from '../store/useStore'

interface MomenFotoProps {
  childId: string
  iso: string
  photoAlt: string
  className?: string
  saveTone?: 'yellow' | 'white'
}

export const MomenFoto = ({ childId, iso, photoAlt, className, saveTone = 'yellow' }: MomenFotoProps) => {
  const photo = useDayPhoto(childId, iso)
  const [draft, setDraft] = useState(photo?.caption ?? '')
  const [error, setError] = useState('')
  const touched = useRef(false)

  useEffect(() => {
    if (!touched.current) setDraft(photo?.caption ?? '')
  }, [photo?.caption, photo?.dataUrl, childId, iso])

  const pick = (file: File | undefined) => {
    if (!file) return
    setError('')
    const reader = new FileReader()
    reader.onload = () => {
      void compressPhoto(String(reader.result ?? ''))
        .then((dataUrl) => setDayPhoto(childId, iso, { dataUrl }))
        .catch(() => setError('Foto tidak bisa dibaca. Coba foto lain ya, Bunda.'))
    }
    reader.onerror = () => setError('Foto tidak bisa dibaca. Coba foto lain ya, Bunda.')
    reader.readAsDataURL(file)
  }

  if (!photo) {
    return (
      <div className={className}>
        <label
          data-tambah-foto
          className="flex min-h-[84px] cursor-pointer items-center justify-center gap-2.5 rounded-2xl border-2 border-dashed border-ink/20 bg-paper px-4 transition-colors hover:border-ink/35"
        >
          <Kamera className="h-6 w-6 shrink-0 text-ink/70" aria-hidden="true" />
          <span className="text-sm font-extrabold text-ink">Tambah foto</span>
          <input type="file" accept="image/*" data-photo-input hidden onChange={(e) => pick(e.target.files?.[0])} />
        </label>
        {error ? (
          <p className="mt-2 rounded-2xl border border-ink/15 bg-candy-pink/30 px-3 py-2 text-xs font-bold text-ink">{error}</p>
        ) : null}
      </div>
    )
  }

  const saveCaption = () => {
    touched.current = false
    setDayPhoto(childId, iso, { caption: draft })
  }

  return (
    <figure data-momen className={className}>
      <img
        src={photo.dataUrl}
        alt={photo.caption ? `${photoAlt}: ${photo.caption}` : photoAlt}
        data-testid="momen-foto"
        className="w-full rounded-2xl border border-border-subtle object-cover"
        style={{ maxHeight: '15rem' }}
      />
      {photo.caption ? (
        <p data-caption-teks className="mt-2 text-sm font-bold leading-snug text-ink/85">
          {photo.caption}
        </p>
      ) : null}
      <div className="mt-2 flex gap-2">
        <input
          type="text"
          data-caption-input
          value={draft}
          onChange={(e) => {
            touched.current = true
            setDraft(e.target.value)
          }}
          placeholder="Tulis caption singkat..."
          maxLength={140}
          aria-label="Caption momen"
          className="input min-h-[44px] flex-1"
        />
        <button
          type="button"
          data-save-caption
          onClick={saveCaption}
          className={`btn min-h-[44px] shrink-0 px-4 text-sm ${saveTone === 'yellow' ? 'btn-yellow' : 'btn-white'}`}
        >
          Simpan
        </button>
      </div>
      <div className="mt-2 flex gap-2">
        <label
          data-ganti-foto
          className="checkin-option flex min-h-[44px] flex-1 cursor-pointer items-center justify-center px-3 text-sm font-extrabold"
        >
          Ganti foto
          <input type="file" accept="image/*" data-photo-input hidden onChange={(e) => pick(e.target.files?.[0])} />
        </label>
        <button
          type="button"
          data-del-photo
          onClick={() => deleteDayPhoto(childId, iso)}
          className="checkin-option min-h-[44px] px-4 text-sm font-extrabold"
        >
          Hapus
        </button>
      </div>
      {error ? (
        <p className="mt-2 rounded-2xl border border-ink/15 bg-candy-pink/30 px-3 py-2 text-xs font-bold text-ink">{error}</p>
      ) : null}
    </figure>
  )
}
