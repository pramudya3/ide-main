import { INK, Svg } from './base'
import type { IconProps } from './base'

export const Boneka = ({ className }: IconProps) => (
  <Svg className={className} title="Boneka">
    <circle cx="24" cy="15" r="9" fill="#FFC7A6" stroke={INK} strokeWidth="2.5" />
    <circle cx="21" cy="14" r="1.4" fill={INK} />
    <circle cx="27" cy="14" r="1.4" fill={INK} />
    <path d="M21 19c2 1.5 4 1.5 6 0" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
    <rect x="17" y="24" width="14" height="13" rx="6" fill="#FFC7D3" stroke={INK} strokeWidth="2.5" />
    <circle cx="24" cy="30" r="2" fill="#FFF6EE" stroke={INK} strokeWidth="1.5" />
  </Svg>
)
