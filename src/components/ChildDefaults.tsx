import { Balok, Bola, Buku, Gelas, Kain, Kardus, Boneka, Sendok, TanpaAlat, Kertas, Balon, Plastik, Wadah, Bantal, Botol, Beras } from './icons'
import type { IconProps } from './icons'
import type { ComponentType } from 'react'

export const DURATIONS = [
  { v: '5', label: '5 menit' },
  { v: '10', label: '10 menit' },
  { v: '15', label: '15 menit' }
]

export const HOME_ITEMS: Array<{ v: string; label: string; Icon: ComponentType<IconProps> }> = [
  { v: 'bola', label: 'Bola', Icon: Bola },
  { v: 'kardus', label: 'Kardus', Icon: Kardus },
  { v: 'buku', label: 'Buku', Icon: Buku },
  { v: 'gelas', label: 'Gelas plastik', Icon: Gelas },
  { v: 'sendok', label: 'Sendok', Icon: Sendok },
  { v: 'kain', label: 'Kain', Icon: Kain },
  { v: 'boneka', label: 'Boneka', Icon: Boneka },
  { v: 'balok', label: 'Balok', Icon: Balok },
  { v: 'kertas', label: 'Kertas', Icon: Kertas },
  { v: 'balon', label: 'Balon', Icon: Balon },
  { v: 'plastik', label: 'Plastik', Icon: Plastik },
  { v: 'wadah', label: 'Wadah', Icon: Wadah },
  { v: 'bantal', label: 'Bantal', Icon: Bantal },
  { v: 'botol', label: 'Botol', Icon: Botol },
  { v: 'beras', label: 'Beras', Icon: Beras },
  { v: 'none', label: 'Tidak ada alat khusus', Icon: TanpaAlat }
]

export const DurationPills = ({ value, onChange }: { value: string | null; onChange: (v: string) => void }) => (
  <div className="space-y-3">
    {DURATIONS.map((o) => (
      <button
        key={o.v}
        type="button"
        data-duration={o.v}
        onClick={() => onChange(o.v)}
        className={`checkin-option w-full min-h-[58px] py-3 text-lg font-black${value === o.v ? ' is-selected' : ''}`}
      >
        {o.label}
      </button>
    ))}
  </div>
)

export const ItemsGrid = ({ values, onToggle }: { values: string[]; onToggle: (v: string) => void }) => (
  <div className="grid grid-cols-3 gap-2.5">
    {HOME_ITEMS.map(({ v, label, Icon }) => (
      <button
        key={v}
        type="button"
        data-item={v}
        onClick={() => onToggle(v)}
        className={`checkin-option flex min-h-[114px] flex-col items-center justify-center gap-2 py-3 px-1.5${values.includes(v) ? ' is-selected' : ''}`}
      >
        <Icon className="w-14 h-14" />
        <span className="text-sm font-extrabold leading-tight text-center">{label}</span>
      </button>
    ))}
  </div>
)

export const OnboardingBg = ({ children }: { children: React.ReactNode }) => (
  <div
    data-onboarding-bg
    className="relative -mx-4 -mt-4 px-4 pt-6 flex-1 flex min-h-0 flex-col overflow-hidden"
  >
    <img
      src="/img/onboarding-default.webp"
      alt=""
      aria-hidden="true"
      className="absolute inset-0 h-full w-full object-cover object-center pointer-events-none"
      decoding="async"
      width={768}
      height={1152}
    />
    <div className="relative flex flex-1 min-h-0 flex-col">{children}</div>
  </div>
)
