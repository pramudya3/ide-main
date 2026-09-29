import { MOODS, MOOD_META } from '../lib/mood'
import type { MoodKey } from '../lib/mood'

export const ObservasiPicker = ({
  value,
  onChange
}: {
  value: MoodKey | null
  onChange: (mood: MoodKey) => void
}) => (
  <div>
    <p className="text-xs font-black uppercase tracking-wider text-ink/40">Bagaimana respons si kecil?</p>
    <div className="grid grid-cols-2 gap-2 mt-1.5">
      {MOODS.map((m) => (
        <button
          key={m}
          type="button"
          data-obs={m}
          onClick={() => onChange(m)}
          className={`checkin-option min-h-[56px] rounded-2xl text-sm font-extrabold flex flex-col items-center justify-center gap-0.5${value === m ? ' is-selected' : ''}`}
        >
          <span className="text-xl" aria-hidden="true">{MOOD_META[m].emoji}</span>
          <span>{MOOD_META[m].label}</span>
        </button>
      ))}
    </div>
  </div>
)
