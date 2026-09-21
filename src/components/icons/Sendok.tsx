import { INK, Svg } from './base'
import type { IconProps } from './base'

export const Sendok = ({ className }: IconProps) => (
  <Svg className={className} title="Sendok">
    <ellipse cx="17" cy="14" rx="7" ry="9" transform="rotate(-20 17 14)" fill="#D8EFFF" stroke={INK} strokeWidth="2.5" />
    <rect x="21" y="22" width="5" height="17" rx="2.5" transform="rotate(-20 23 30)" fill="#A8DFF7" stroke={INK} strokeWidth="2.5" />
  </Svg>
)
