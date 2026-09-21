import { INK, Svg } from './base'
import type { IconProps } from './base'

export const Buku = ({ className }: IconProps) => (
  <Svg className={className} title="Buku">
    <rect x="12" y="7" width="24" height="34" rx="3" transform="rotate(6 24 24)" fill="#B9A7E8" stroke={INK} strokeWidth="2.5" />
    <rect x="19" y="17" width="12" height="6" rx="1.5" transform="rotate(6 24 24)" fill="#FFE28A" stroke={INK} strokeWidth="2" />
  </Svg>
)
