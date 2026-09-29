import { Svg, INK } from './base'
import type { IconProps } from './base'

export const Kamera = ({ className }: IconProps) => (
  <Svg className={className} title="Kamera" viewBox="0 0 48 48">
    <rect x="6" y="14" width="36" height="26" rx="7" fill="#A8DFF7" stroke={INK} strokeWidth="2.5" />
    <path d="M16 14 L19 9 L29 9 L32 14" fill="#A8DFF7" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
    <circle cx="24" cy="27" r="8" fill="#FFF6EE" stroke={INK} strokeWidth="2.5" />
    <circle cx="24" cy="27" r="3" fill={INK} />
    <circle cx="36" cy="20" r="2" fill="#FED166" stroke={INK} strokeWidth="1.5" />
  </Svg>
)
