import { Svg } from './base'
import type { IconProps } from './base'

export const CentangBulatan = ({ className }: IconProps) => (
  <Svg className={className} title="Selesai" viewBox="0 0 48 48">
    <circle cx="24" cy="24" r="22" fill="#0F766E" />
    <path d="M15 24 L22 31 L34 18" fill="none" stroke="#FFF6EE" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
)
