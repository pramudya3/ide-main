import { useState } from 'react'
import { AppShell } from '../components/AppShell'
import { Btn, Card, PageHeader, SectionLabel } from '../components/Ui'
import { ACTIVITIES, ACTIVITY_EMOJI, ENERGY_META, SKILL_META } from '../data/activities'
import { filterActivities } from '../lib/filter'
import { bucketLabel, BUCKETS, childBucket } from '../lib/child'
import type { Activity, Bucket } from '../lib/types'
import { isoToday } from '../store/store'
import { useChild } from '../store/useStore'

const Pill = ({ selected, onClick, label }: { selected: boolean; onClick: () => void; label: string }) => (
  <button type="button" onClick={onClick} className={`checkin-option${selected ? ' is-selected' : ''}`}>
    {label}
  </button>
)

const ResultCard = ({ a }: { a: Activity }) => (
  <a href={`#/activity/${a.id}`} className="card flex items-center gap-3 p-3 card-enter">
    <div className="emoji-kid text-3xl shrink-0">{ACTIVITY_EMOJI[a.id] ?? '🧸'}</div>
    <div className="flex-1 min-w-0">
      <p className="font-extrabold leading-tight">{a.title}</p>
      <p className="text-sm font-semibold text-ink/60">{a.durationMin} mnt · {ENERGY_META[a.energy]?.label ?? a.energy}</p>
      <div className="mt-1.5 flex flex-wrap gap-1.5">
        {a.skills.slice(0, 2).map((s) => (
          <span key={s} className="chip">{SKILL_META[s]?.label ?? s}</span>
        ))}
      </div>
    </div>
    <span className="text-ink/40 shrink-0 font-extrabold">›</span>
  </a>
)

export const Library = () => {
  const child = useChild()
  const defaultBucket = (child ? childBucket(child, isoToday()) : null) ?? ''
  const [bucket, setBucket] = useState<Bucket | ''>(defaultBucket)
  const [material, setMaterial] = useState('')
  const [duration, setDuration] = useState('')
  const [energy, setEnergy] = useState('')
  const [focus, setFocus] = useState('')

  const list = filterActivities(ACTIVITIES, {
    bucket: bucket || undefined,
    skill: focus || undefined,
    material: material || undefined,
    maxDuration: duration ? Number(duration) : undefined,
    energy: energy || undefined
  })

  const reset = () => {
    setBucket(defaultBucket)
    setMaterial('')
    setDuration('')
    setEnergy('')
    setFocus('')
  }

  return (
    <AppShell active="library">
      <PageHeader title="Cari aktivitas" subtitle="Telusuri semua ide sesuai kebutuhan." />
      <Card band="lav" className="mb-4">
        <SectionLabel>Usia</SectionLabel>
        <div className="flex flex-wrap gap-2 mt-1.5">
          {BUCKETS.map((b) => (
            <Pill key={b} label={bucketLabel(b)} selected={bucket === b} onClick={() => setBucket(b)} />
          ))}
          <Pill label="Semua" selected={bucket === ''} onClick={() => setBucket('')} />
        </div>
        <div className="mt-4 space-y-4">
          <div>
            <SectionLabel>Benda di rumah</SectionLabel>
            <div className="flex flex-wrap gap-2 mt-1.5">
              <Pill label="Tanpa alat" selected={material === 'none'} onClick={() => setMaterial('none')} />
              <Pill label="Kardus" selected={material === 'kardus'} onClick={() => setMaterial('kardus')} />
              <Pill label="Bola" selected={material === 'bola'} onClick={() => setMaterial('bola')} />
              <Pill label="Gelas" selected={material === 'gelas'} onClick={() => setMaterial('gelas')} />
              <Pill label="Kain" selected={material === 'kain'} onClick={() => setMaterial('kain')} />
              <Pill label="Semua" selected={material === ''} onClick={() => setMaterial('')} />
            </div>
          </div>
          <div>
            <SectionLabel>Durasi</SectionLabel>
            <div className="flex flex-wrap gap-2 mt-1.5">
              <Pill label="5 mnt" selected={duration === '5'} onClick={() => setDuration('5')} />
              <Pill label="10 mnt" selected={duration === '10'} onClick={() => setDuration('10')} />
              <Pill label="15 mnt" selected={duration === '15'} onClick={() => setDuration('15')} />
              <Pill label="Semua" selected={duration === ''} onClick={() => setDuration('')} />
            </div>
          </div>
          <div>
            <SectionLabel>Energi</SectionLabel>
            <div className="flex flex-wrap gap-2 mt-1.5">
              <Pill label="Tenang" selected={energy === 'calm'} onClick={() => setEnergy('calm')} />
              <Pill label="Santai" selected={energy === 'chill'} onClick={() => setEnergy('chill')} />
              <Pill label="Aktif" selected={energy === 'active'} onClick={() => setEnergy('active')} />
              <Pill label="Semua" selected={energy === ''} onClick={() => setEnergy('')} />
            </div>
          </div>
          <div>
            <SectionLabel>Fokus</SectionLabel>
            <div className="flex flex-wrap gap-2 mt-1.5">
              {Object.entries(SKILL_META).map(([v, meta]) => (
                <Pill key={v} label={meta.label} selected={focus === v} onClick={() => setFocus(v)} />
              ))}
              <Pill label="Semua" selected={focus === ''} onClick={() => setFocus('')} />
            </div>
          </div>
        </div>
      </Card>
      <p className="mb-2 text-sm font-extrabold uppercase tracking-wide text-ink/50">{list.length} aktivitas</p>
      <div className="space-y-3">
        {list.length ? (
          list.map((a) => <ResultCard key={a.id} a={a} />)
        ) : (
          <Card className="text-center">
            <p className="font-bold">Tidak ada aktivitas yang cocok</p>
            <p className="mt-1 text-sm text-ink/60">Coba ubah atau reset filter.</p>
            <Btn color="yellow" full className="mt-4" onClick={reset}>
              Atur ulang filter
            </Btn>
          </Card>
        )}
      </div>
    </AppShell>
  )
}
