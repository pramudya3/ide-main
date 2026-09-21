import { Svg } from './base'
import type { IconProps } from './base'

export const Pengaturan = ({ className }: IconProps) => (
  <Svg className={className} title="Pengaturan" viewBox="0 0 100 100">
    <g fill="#A894CF">
      <rect x="43" y="16" width="14" height="68" rx="6" />
      <rect x="16" y="43" width="68" height="14" rx="6" />
      <rect x="43" y="16" width="14" height="68" rx="6" transform="rotate(45 50 50)" />
      <rect x="43" y="16" width="14" height="68" rx="6" transform="rotate(-45 50 50)" />
      <circle cx="50" cy="50" r="26" />
      <circle cx="50" cy="50" r="14" fill="#FFFFFF" />
    </g>
  </Svg>
)
