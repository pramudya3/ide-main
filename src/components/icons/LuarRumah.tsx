import { INK, Svg } from './base'
import type { IconProps } from './base'

export const LuarRumah = ({ className }: IconProps) => (
  <Svg className={className} title="Luar rumah">
    <circle cx="24" cy="17" r="12" fill="#8CCB7E" stroke={INK} strokeWidth="2.5" />
    <rect x="21" y="24" width="6" height="13" rx="2" fill="#A9805E" stroke={INK} strokeWidth="2.5" />
    <ellipse cx="12" cy="37" rx="5" ry="3.5" fill="#A8D5A2" stroke={INK} strokeWidth="2" />
    <ellipse cx="36" cy="37" rx="5" ry="3.5" fill="#A8D5A2" stroke={INK} strokeWidth="2" />
  </Svg>
)
