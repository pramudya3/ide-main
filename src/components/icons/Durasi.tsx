import { INK, Svg } from './base'
import type { IconProps } from './base'

export const Durasi = ({ className }: IconProps) => (
  <Svg className={className} title="Durasi">
    <circle cx="24" cy="24" r="16" fill="#FFE28A" stroke={INK} strokeWidth="3" />
    <circle cx="24" cy="24" r="11" fill="#FFF6EE" stroke={INK} strokeWidth="2" />
    <line x1="24" y1="24" x2="24" y2="15" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    <line x1="24" y1="24" x2="30" y2="27" stroke={INK} strokeWidth="3" strokeLinecap="round" />
  </Svg>
)
