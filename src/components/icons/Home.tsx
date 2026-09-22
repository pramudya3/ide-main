import { Svg, INK } from './base'
import type { IconProps } from './base'

export const Home = ({ className }: IconProps) => (
  <Svg viewBox="0 0 48 48" className={className} title="Home">
    {/* Chimney */}
    <path d="M33 13V20H37V13C37 12 36 11 35 11C34 11 33 12 33 13Z" fill="#F8B153" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
    <circle cx="35" cy="8" r="2" fill="#E2CCFF" />
    {/* House Body */}
    <rect x="11" y="22" width="26" height="19" rx="5" fill="#FFF6EE" stroke={INK} strokeWidth="2.5" />
    {/* Roof */}
    <path d="M8 23L22.1 11.2C23.2 10.3 24.8 10.3 25.9 11.2L40 23" fill="#FFC7A6" stroke={INK} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    {/* Door */}
    <path d="M20 41V31C20 28.8 21.8 27 24 27C26.2 27 28 28.8 28 31V41" fill="#FFE28A" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    {/* Door knob */}
    <circle cx="26.5" cy="34.5" r="1" fill={INK} />
  </Svg>
)
