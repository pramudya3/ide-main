import { INK, Svg } from './base'
import type { IconProps } from './base'

export const Bola = ({ className }: IconProps) => (
  <Svg className={className} title="Bola">
    <circle cx="24" cy="24" r="16" fill="#FFE28A" stroke={INK} strokeWidth="3" />
    <path d="M24 8c-5 4-7 10-6 16l-8 6c-2-3-2-8 0-12z" fill="#7FB3E8" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M24 8c5 4 7 10 6 16l8 6c2-3 2-8 0-12z" fill="#FFC7D3" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
    <circle cx="24" cy="22" r="4" fill="#FFF6EE" stroke={INK} strokeWidth="2" />
  </Svg>
)
