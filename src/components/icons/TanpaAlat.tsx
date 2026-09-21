import { INK, Svg } from './base'
import type { IconProps } from './base'

export const TanpaAlat = ({ className }: IconProps) => (
  <Svg className={className} title="Tanpa alat khusus">
    <circle cx="24" cy="24" r="15" fill="#FFF6EE" stroke={INK} strokeWidth="3" />
    <line x1="14" y1="34" x2="34" y2="14" stroke="#D9535D" strokeWidth="4" strokeLinecap="round" />
  </Svg>
)
