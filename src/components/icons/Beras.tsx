import { INK, Svg } from './base'
import type { IconProps } from './base'

export const Beras = ({ className }: IconProps) => (
  <Svg className={className} title="Beras">
    <path d="M9 21h30c0 9-7 15-15 15S9 30 9 21z" fill="#A8DFF7" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
    <ellipse cx="24" cy="21" rx="15" ry="5" fill="#FFF6EE" stroke={INK} strokeWidth="2.5" />
    <circle cx="18" cy="20" r="1.6" fill="#F2B705" />
    <circle cx="24" cy="19" r="1.6" fill="#F2B705" />
    <circle cx="30" cy="20" r="1.6" fill="#F2B705" />
    <circle cx="21" cy="22" r="1.6" fill="#F2B705" />
    <circle cx="27" cy="22" r="1.6" fill="#F2B705" />
  </Svg>
)
