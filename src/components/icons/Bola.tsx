import { Svg } from './base'
import type { IconProps } from './base'

export const Bola = ({ className }: IconProps) => (
  <Svg className={className} title="Bola" viewBox="0 0 100 100">
    <defs>
      <clipPath id="ball-clip">
        <circle cx="50" cy="50" r="32" />
      </clipPath>
    </defs>
    <circle cx="50" cy="50" r="32" fill="#F8C654" />
    <g clipPath="url(#ball-clip)">
      <path d="M50 18 Q40 50 20 62 L18 30 Z" fill="#689EE8" />
      <path d="M50 18 Q62 48 52 82 L20 80 Z" fill="#5E97E2" />
      <path d="M50 18 Q70 46 80 62 L82 30 Z" fill="#F7ACB3" />
      <ellipse cx="50" cy="20" rx="10" ry="4" fill="#EBF2F7" />
    </g>
  </Svg>
)
