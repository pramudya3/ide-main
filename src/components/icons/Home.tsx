import { Svg } from './base'
import type { IconProps } from './base'

export const Home = ({ className }: IconProps) => (
  <Svg viewBox="0 0 100 100" className={className} title="Home">
    <path d="M72 26 H66 V35 L72 30 Z" fill="#E28448" />
    <path d="M18 45 L50 20 L82 45 C83 46 82 48 80 48 H20 C18 48 17 46 18 45 Z" fill="#F8B153" stroke="#F8B153" strokeWidth="4" strokeLinejoin="round" />
    <rect x="25" y="46" width="50" height="38" rx="8" fill="#F9A4AC" />
    <rect x="42" y="60" width="16" height="24" rx="4" fill="#C54854" />
    <ellipse cx="24" cy="78" rx="10" ry="7" fill="#75B86B" />
    <ellipse cx="20" cy="79" rx="7" ry="5" fill="#5A9E52" />
  </Svg>
)
