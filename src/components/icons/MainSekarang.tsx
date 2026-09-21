import { INK, Svg } from './base'
import type { IconProps } from './base'

export const MainSekarang = ({ className }: IconProps) => (
  <Svg className={className} title="Main sekarang">
    <circle cx="24" cy="24" r="17" fill="#7FBF8E" stroke={INK} strokeWidth="3" />
    <path d="M20 16.5v15l12-7.5z" fill="#FFF6EE" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
  </Svg>
)
