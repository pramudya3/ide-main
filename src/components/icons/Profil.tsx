import { INK, Svg } from './base'
import type { IconProps } from './base'

export const Profil = ({ className }: IconProps) => (
  <Svg className={className} title="Profil">
    <path d="M24 5c-8 0-12 6-12 14 0 5-2 8-5 11-1.5 1.5-.5 4 1.5 4h31c2 0 3-2.5 1.5-4-3-3-5-6-5-11 0-8-4-14-12-14z" fill="#F2A7B8" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
    <ellipse cx="24" cy="20" rx="8" ry="9" fill="#FFE9D6" stroke={INK} strokeWidth="2" />
  </Svg>
)
