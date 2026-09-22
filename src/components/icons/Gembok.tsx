import { Svg, INK } from './base'
import type { IconProps } from './base'

export const Gembok = ({ className }: IconProps) => (
  <Svg viewBox="0 0 24 24" className={className} title="Gembok">
    <rect x="5" y="10" width="14" height="11" rx="2.5" fill="#FFE28A" stroke={INK} strokeWidth="2" />
    <path
      d="M8 10V6.5C8 4.567 9.79 3 12 3C14.21 3 16 4.567 16 6.5V10"
      fill="none"
      stroke={INK}
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle cx="12" cy="15" r="1.5" fill={INK} />
  </Svg>
)
