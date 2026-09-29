import { Svg } from './base'
import type { IconProps } from './base'

export const Cari = ({ className }: IconProps) => (
  <Svg className={className} title="Cari" viewBox="0 0 48 48">
    <circle cx="21" cy="21" r="12" fill="none" stroke="#115E59" strokeWidth="4" />
    <path d="M30 30 L41 41" stroke="#115E59" strokeWidth="4" strokeLinecap="round" />
    <path d="M10 8 L10 12 M8 10 L12 10" stroke="#F2B705" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M34 6 L34 9" stroke="#F2B705" strokeWidth="2.5" strokeLinecap="round" />
  </Svg>
)
