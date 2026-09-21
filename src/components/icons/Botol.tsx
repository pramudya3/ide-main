import { INK, Svg } from './base'
import type { IconProps } from './base'

export const Botol = ({ className }: IconProps) => (
  <Svg className={className} title="Botol">
    <rect x="20" y="6" width="8" height="6" rx="2" fill="#E2CCFF" stroke={INK} strokeWidth="2.5" />
    <path d="M20 12c0 4-6 6-6 12v12h20V24c0-6-6-8-6-12z" fill="#A8DFF7" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
    <line x1="17" y1="24" x2="17" y2="32" stroke="#FFF6EE" strokeWidth="2.5" strokeLinecap="round" />
  </Svg>
)
