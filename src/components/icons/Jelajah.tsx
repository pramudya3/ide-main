import { Svg, INK } from './base'
import type { IconProps } from './base'

export const Jelajah = ({ className }: IconProps) => (
  <Svg viewBox="0 0 48 48" className={className} title="Jelajah">
    {/* Left Page */}
    <path d="M7 16C12 14 18 15 24 18V38C18 35 12 34 7 36V16Z" fill="#A8DFF7" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
    {/* Right Page */}
    <path d="M41 16C36 14 30 15 24 18V38C30 35 36 34 41 36V16Z" fill="#FFF6EE" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
    {/* Spine line */}
    <path d="M24 18V38" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
    {/* Sparkle Star */}
    <path d="M33 19L34.2 22.3L37.5 23.5L34.2 24.7L33 28L31.8 24.7L28.5 23.5L31.8 22.3L33 19Z" fill="#FFE28A" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
    {/* Page decorative lines */}
    <path d="M12 22C15 21 18 21.5 20 23" stroke={INK} strokeWidth="2" strokeLinecap="round" />
    <path d="M12 28C15 27 18 27.5 20 29" stroke={INK} strokeWidth="2" strokeLinecap="round" />
  </Svg>
)
