import { INK, Svg } from './base'
import type { IconProps } from './base'

export const Gelas = ({ className }: IconProps) => (
  <Svg className={className} title="Gelas">
    <ellipse cx="24" cy="10" rx="12" ry="4" fill="#D8EFFF" stroke={INK} strokeWidth="2.5" />
    <path d="M12 10v22c0 4 5 7 12 7s12-3 12-7V10" fill="#A8DFF7" stroke={INK} strokeWidth="2.5" />
    <line x1="17" y1="20" x2="17" y2="30" stroke="#FFF6EE" strokeWidth="3" strokeLinecap="round" />
  </Svg>
)
