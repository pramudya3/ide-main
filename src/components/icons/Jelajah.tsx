import { INK, Svg } from './base'
import type { IconProps } from './base'

export const Jelajah = ({ className }: IconProps) => (
  <Svg className={className} title="Jelajah">
    <circle cx="20" cy="20" r="12" fill="#D8EFFF" stroke="#5B9BD5" strokeWidth="4" />
    <circle cx="20" cy="20" r="12" fill="none" stroke={INK} strokeWidth="1.5" opacity="0.25" />
    <line x1="29" y1="29" x2="39" y2="39" stroke="#5B9BD5" strokeWidth="7" strokeLinecap="round" />
    <line x1="29" y1="29" x2="39" y2="39" stroke={INK} strokeWidth="1.5" opacity="0.2" />
    <line x1="36" y1="8" x2="40" y2="13" stroke="#F2B705" strokeWidth="3" strokeLinecap="round" />
    <line x1="41" y1="17" x2="46" y2="19" stroke="#F2B705" strokeWidth="3" strokeLinecap="round" />
    <line x1="40" y1="26" x2="45" y2="29" stroke="#F2B705" strokeWidth="3" strokeLinecap="round" />
  </Svg>
)
