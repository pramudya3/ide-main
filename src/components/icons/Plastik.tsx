import { INK, Svg } from './base'
import type { IconProps } from './base'

export const Plastik = ({ className }: IconProps) => (
  <Svg className={className} title="Plastik">
    <path d="M15 14h5v-4h8v4h5l3 24H12z" fill="#D8EFFF" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
    <ellipse cx="24" cy="28" rx="6" ry="7" fill="#A8DFF7" stroke={INK} strokeWidth="2" />
  </Svg>
)
