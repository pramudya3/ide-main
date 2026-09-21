import { INK, Svg } from './base'
import type { IconProps } from './base'

export const Bantal = ({ className }: IconProps) => (
  <Svg className={className} title="Bantal">
    <rect x="8" y="14" width="32" height="20" rx="9" fill="#FFF6EE" stroke={INK} strokeWidth="2.5" />
    <circle cx="18" cy="24" r="1.6" fill={INK} />
    <circle cx="30" cy="24" r="1.6" fill={INK} />
  </Svg>
)
