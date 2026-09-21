import { INK, Svg } from './base'
import type { IconProps } from './base'

export const Home = ({ className }: IconProps) => (
  <Svg className={className} title="Home">
    <path d="M6 22 24 7l18 15" fill="#FFE28A" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="12" y="21" width="24" height="18" rx="3" fill="#FFC7D3" stroke={INK} strokeWidth="3" />
    <rect x="27" y="13" width="5" height="9" fill="#E07856" stroke={INK} strokeWidth="2.5" />
    <rect x="20" y="29" width="8" height="10" rx="1.5" fill="#D9535D" stroke={INK} strokeWidth="2.5" />
    <ellipse cx="10" cy="37" rx="6" ry="4.5" fill="#A8D5A2" stroke={INK} strokeWidth="2.5" />
  </Svg>
)
