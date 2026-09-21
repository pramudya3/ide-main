import { Svg } from './base'
import type { IconProps } from './base'

export const Jelajah = ({ className }: IconProps) => (
  <Svg viewBox="0 0 100 100" className={className} title="Jelajah">
    <rect x="62" y="58" width="14" height="26" rx="7" transform="rotate(-45 69 71)" fill="#689EE8" />
    <circle cx="44" cy="44" r="26" fill="#689EE8" />
    <circle cx="44" cy="44" r="17" fill="#EAF6FF" />
    <ellipse cx="40" cy="38" rx="10" ry="8" fill="#FFFFFF" opacity="0.8" />
    <path d="M72 26 L76 22 M78 34 L84 34 M66 20 L66 14" stroke="#F8B153" strokeWidth="4" strokeLinecap="round" />
  </Svg>
)
