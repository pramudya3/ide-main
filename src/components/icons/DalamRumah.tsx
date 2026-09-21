import { INK, Svg } from './base'
import type { IconProps } from './base'

export const DalamRumah = ({ className }: IconProps) => (
  <Svg className={className} title="Dalam rumah">
    <path d="M7 21 24 8l17 13" fill="#A8DFF7" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="13" y="20" width="22" height="17" rx="3" fill="#A8DFF7" stroke={INK} strokeWidth="3" />
    <rect x="20" y="25" width="8" height="8" fill="#FFF6EE" stroke={INK} strokeWidth="2" />
    <line x1="24" y1="25" x2="24" y2="33" stroke={INK} strokeWidth="1.5" />
    <line x1="20" y1="29" x2="28" y2="29" stroke={INK} strokeWidth="1.5" />
    <ellipse cx="37" cy="36" rx="6" ry="4.5" fill="#A8D5A2" stroke={INK} strokeWidth="2.5" />
  </Svg>
)
