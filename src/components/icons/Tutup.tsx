import { Svg, INK } from './base'
import type { IconProps } from './base'

export const Tutup = ({ className }: IconProps) => (
  <Svg className={className} title="Tutup" viewBox="0 0 24 24">
    <path d="M6 6 L18 18 M18 6 L6 18" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
  </Svg>
)
