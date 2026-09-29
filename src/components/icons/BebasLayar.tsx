import { INK, Svg } from './base'
import type { IconProps } from './base'

export const BebasLayar = ({ className }: IconProps) => (
  <Svg className={className} title="Bebas screen time">
    <rect x="15" y="8" width="18" height="32" rx="4" fill="#FFF6EE" stroke={INK} strokeWidth="3" />
    <circle cx="24" cy="34" r="1.5" fill={INK} />
    <line x1="10" y1="38" x2="38" y2="10" stroke="#D9535D" strokeWidth="3.5" strokeLinecap="round" />
  </Svg>
)
