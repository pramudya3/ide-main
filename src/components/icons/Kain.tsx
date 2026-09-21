import { INK, Svg } from './base'
import type { IconProps } from './base'

export const Kain = ({ className }: IconProps) => (
  <Svg className={className} title="Kain">
    <path d="M14 8h20l-3 32H17z" fill="#A8DFF7" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M14 16h22M15 24h20M16 32h18" stroke={INK} strokeWidth="1.8" opacity="0.45" />
  </Svg>
)
