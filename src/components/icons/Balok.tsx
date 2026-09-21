import { INK, Svg } from './base'
import type { IconProps } from './base'

export const Balok = ({ className }: IconProps) => (
  <Svg className={className} title="Balok">
    <rect x="8" y="26" width="14" height="12" rx="1.5" fill="#A8DFF7" stroke={INK} strokeWidth="2.5" />
    <rect x="26" y="26" width="14" height="12" rx="1.5" fill="#E2CCFF" stroke={INK} strokeWidth="2.5" />
    <rect x="17" y="11" width="14" height="12" rx="1.5" fill="#FFE28A" stroke={INK} strokeWidth="2.5" />
  </Svg>
)
