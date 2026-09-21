import { INK, Svg } from './base'
import type { IconProps } from './base'

export const Wadah = ({ className }: IconProps) => (
  <Svg className={className} title="Wadah">
    <rect x="10" y="10" width="28" height="6" rx="3" fill="#E2CCFF" stroke={INK} strokeWidth="2.5" />
    <path d="M13 16h22l-3 22H16z" fill="#D8EFFF" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
  </Svg>
)
