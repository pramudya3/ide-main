import { Svg, INK } from './base'
import type { IconProps } from './base'

export const Profil = ({ className }: IconProps) => (
  <Svg viewBox="0 0 48 48" className={className} title="Profil">
    {/* Head */}
    <circle cx="24" cy="24" r="16" fill="#FFF6EE" stroke={INK} strokeWidth="2.5" />
    {/* Hair tuft */}
    <path d="M24 8C24 4 28 5 27 8" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
    {/* Eyes */}
    <circle cx="18.5" cy="23" r="2" fill={INK} />
    <circle cx="29.5" cy="23" r="2" fill={INK} />
    {/* Rosy Cheeks */}
    <ellipse cx="15.5" cy="27" rx="2.5" ry="1.5" fill="#FFC7D3" />
    <ellipse cx="32.5" cy="27" rx="2.5" ry="1.5" fill="#FFC7D3" />
    {/* Happy Smile */}
    <path d="M21 28C22 30 26 30 27 28" stroke={INK} strokeWidth="2" strokeLinecap="round" />
  </Svg>
)
