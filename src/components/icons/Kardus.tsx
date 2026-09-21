import { INK, Svg } from './base'
import type { IconProps } from './base'

export const Kardus = ({ className }: IconProps) => (
  <Svg className={className} title="Kardus">
    <path d="M8 18 24 10l16 8v16l-16 8-16-8z" fill="#D9A066" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M8 18l16 8 16-8M24 26v16" fill="none" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M8 18 4 14l16-8 4 4z" fill="#C68B4E" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
  </Svg>
)
