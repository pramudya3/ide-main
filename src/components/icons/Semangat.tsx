import { Svg } from './base'
import type { IconProps } from './base'

export const Semangat = ({ className }: IconProps) => (
  <Svg className={className} title="Semangat" viewBox="0 0 100 100">
    <path d="M22 86 C22 66 32 62 50 62 C68 62 78 66 78 86 C78 90 74 92 70 92 H30 C26 92 22 90 22 86 Z" fill="#F4959E" />
    <ellipse cx="50" cy="48" rx="20" ry="22" fill="#F4959E" />
    <ellipse cx="50" cy="48" rx="13" ry="15" fill="#FCE5CF" />
    <g stroke="#F8B153" strokeWidth="3" strokeLinecap="round">
      <circle cx="78" cy="24" r="5" fill="#F8B153" />
      <line x1="78" y1="14" x2="78" y2="16" />
      <line x1="78" y1="32" x2="78" y2="34" />
      <line x1="68" y1="24" x2="70" y2="24" />
      <line x1="86" y1="24" x2="88" y2="24" />
      <line x1="71" y1="17" x2="73" y2="19" />
      <line x1="83" y1="29" x2="85" y2="31" />
      <line x1="71" y1="31" x2="73" y2="29" />
      <line x1="83" y1="19" x2="85" y2="17" />
    </g>
  </Svg>
)
