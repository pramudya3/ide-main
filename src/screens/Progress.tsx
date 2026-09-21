import { AppShell } from '../components/AppShell'
import { Btn, Card, PageHeader } from '../components/Ui'
import { ACTIVITIES } from '../data/activities'
import { countSkillPlays } from '../lib/skillStats'
import { getMonthlyPlayDates, getMonthlyPlayRecords, isoToday } from '../store/store'
import { useChild, useLastPlayedId } from '../store/useStore'
import { shareActivity } from './share'

const stageFor = (count: number): { emoji: string; label: string } => {
  if (count >= 30) return { emoji: '🌸', label: 'Taman Mekar' }
  if (count >= 14) return { emoji: '🌳', label: 'Taman Rindang' }
  if (count >= 7) return { emoji: '🌿', label: 'Taman Tumbuh' }
  return { emoji: '🌱', label: 'Taman Benih' }
}

export const Progress = () => {
  const child = useChild()
  const lastPlayedId = useLastPlayedId()
  const isoNow = isoToday()
  const count = getMonthlyPlayDates(isoNow).size
  const stage = stageFor(count)
  const pct = Math.min(100, Math.round((count / 30) * 100))
  const lastPlayed = ACTIVITIES.find((a) => a.id === lastPlayedId) ?? null
  const focus = countSkillPlays(getMonthlyPlayRecords(isoNow))

  return (
    <AppShell active="progress">
      <PageHeader title="Progress" />
      {lastPlayed ? (
        <Card solid="pink" className="mb-4 card-enter">
          <p className="font-bold">Baru selesai main &ldquo;{lastPlayed.title}&rdquo;?</p>
          <Btn color="white" full className="mt-3" onClick={() => shareActivity(lastPlayed)}>
            Kirim ke Bunda lain
          </Btn>
        </Card>
      ) : null}
      <Card solid="mint" className="text-center">
        <p className="emoji-kid text-6xl">{stage.emoji}</p>
        <p className="mt-2 text-lg font-extrabold">{stage.label}</p>
        <p className="mt-1 text-sm font-semibold">{child?.name ?? 'Si kecil'} sudah bermain {count}× bulan ini.</p>
      </Card>
      <Card band="yellow" className="mt-4">
        <div className="flex justify-between text-sm font-bold">
          <span>Kebiasaan bermain</span><span>{count}/30 hari</span>
        </div>
        <div className="mt-2 h-5 rounded-full border-2 border-ink bg-white overflow-hidden">
          <div className="h-full bg-candy-yellow transition-all" style={{ width: `${pct}%` }}></div>
        </div>
        <p className="mt-3 text-sm font-semibold text-ink/60">
          Konsisten bermain itu yang penting. {pct >= 100 ? 'Bulan ini luar biasa!' : 'Semangat terus ya!'}
        </p>
      </Card>
      {focus.length ? (
        <Card band="lav" className="mt-4">
          <h2 className="text-lg font-extrabold">Fokus bulan ini</h2>
          <p className="text-sm text-ink/60">Rangkaian aktivitas yang paling sering dimainkan.</p>
          <ul className="mt-3 space-y-2">
            {focus.map((s) => (
              <li key={s.key} className="flex items-center justify-between text-sm font-semibold">
                <span>{s.label}</span>
                <span className="font-extrabold">{s.count}×</span>
              </li>
            ))}
          </ul>
        </Card>
      ) : null}
    </AppShell>
  )
}
