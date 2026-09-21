import { INK, Svg } from './base'
import type { IconProps } from './base'

export const Balon = ({ className }: IconProps) => (
  <Svg className={className} title="Balon">
    <ellipse cx="24" cy="17" rx="11" ry="13" fill="#FFC7D3" stroke={INK} strokeWidth="2.5" />
    <path d="M22 29h4l-2 3z" fill="#FFC7D3" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    <path d="M24 32c-2 4 2 6 0 10" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
  </Svg>
)
