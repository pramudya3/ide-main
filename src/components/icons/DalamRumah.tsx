import { Svg } from './base'
import type { IconProps } from './base'

export const DalamRumah = ({ className }: IconProps) => (
  <Svg className={className} title="Dalam rumah" viewBox="0 0 100 100">
    <path d="M22 46 L50 24 L78 46 C79 47 78 49 76 49 H24 C22 49 21 47 22 46 Z" fill="#75B6E8" stroke="#75B6E8" strokeWidth="3" strokeLinejoin="round" />
    <rect x="64" y="24" width="7" height="12" rx="2" fill="#75B6E8" />
    <rect x="28" y="48" width="44" height="34" rx="6" fill="#75B6E8" />
    <g fill="#FFFFFF">
      <rect x="38" y="55" width="9" height="9" rx="2" />
      <rect x="49" y="55" width="9" height="9" rx="2" />
      <rect x="38" y="66" width="9" height="9" rx="2" />
      <rect x="49" y="66" width="9" height="9" rx="2" />
    </g>
    <ellipse cx="76" cy="80" rx="9" ry="6" fill="#75B86B" />
  </Svg>
)
