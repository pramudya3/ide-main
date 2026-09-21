import { Svg } from './base'
import type { IconProps } from './base'

export const Buku = ({ className }: IconProps) => (
  <Svg className={className} title="Buku" viewBox="0 0 100 100">
    <g transform="rotate(-10 50 50)">
      <rect x="28" y="24" width="48" height="56" rx="7" fill="#A894CF" />
      <path d="M28 24 H33 V80 H28 Z" fill="#8E78BA" />
      <rect x="36" y="24" width="37" height="5" fill="#EDE4F7" />
      <rect x="42" y="44" width="18" height="10" rx="4" fill="#F8C654" />
    </g>
  </Svg>
)
