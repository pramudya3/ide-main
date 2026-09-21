import { Svg } from './base'
import type { IconProps } from './base'

export const Durasi = ({ className }: IconProps) => (
  <Svg viewBox="0 0 100 100" className={className} title="Durasi">
    <circle cx="50" cy="50" r="34" fill="#F8C654" />
    <circle cx="50" cy="50" r="25" fill="#FFF8EE" />
    <path d="M50 34 V50 L60 56" stroke="#48383B" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </Svg>
)
