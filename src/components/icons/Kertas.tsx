import { INK, Svg } from './base'
import type { IconProps } from './base'

export const Kertas = ({ className }: IconProps) => (
  <Svg className={className} title="Kertas">
    <path d="M13 6h16l8 8v28H13z" fill="#FFF6EE" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M29 6v8h8" fill="#D8EFFF" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
    <line x1="18" y1="24" x2="32" y2="24" stroke={INK} strokeWidth="2" strokeLinecap="round" opacity="0.4" />
    <line x1="18" y1="30" x2="32" y2="30" stroke={INK} strokeWidth="2" strokeLinecap="round" opacity="0.4" />
  </Svg>
)
