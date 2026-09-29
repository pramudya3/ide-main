import { Svg, INK } from './base'
import type { IconProps } from './base'

export const WajahSedih = ({ className }: IconProps) => (
  <Svg className={className} title="Wajah sedih" viewBox="0 0 48 48">
    <circle cx="24" cy="24" r="21" fill="#FED166" stroke={INK} strokeWidth="2.5" />
    <circle cx="17" cy="20" r="2.4" fill={INK} />
    <circle cx="31" cy="20" r="2.4" fill={INK} />
    <path d="M16 33 Q24 27 32 33" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
    <path d="M33 26 C35 30 35 33 33 35 C31 33 31 30 33 26 Z" fill="#A8DFF7" />
  </Svg>
)
