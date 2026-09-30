import { Svg } from './base'
import type { IconProps } from './base'

export const Centang = ({ className = 'text-ink' }: IconProps) => (
  <Svg className={className} title="Sudah" viewBox="0 0 16 16">
    <path d="M3 8.5 L6.5 12 L13 4.5" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
)
