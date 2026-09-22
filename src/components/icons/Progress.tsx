import { Svg, INK } from './base'
import type { IconProps } from './base'

export const Progress = ({ className }: IconProps) => (
  <Svg viewBox="0 0 48 48" className={className} title="Progress">
    {/* Flower Pot */}
    <path d="M16 30L18 40C18.3 41.5 19.5 42 21 42H27C28.5 42 29.7 41.5 30 40L32 30H16Z" fill="#FFC7A6" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
    <rect x="14" y="27" width="20" height="4" rx="2" fill="#FFE28A" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    {/* Stem */}
    <path d="M24 27V15" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
    {/* Left Leaf */}
    <path d="M24 20C17 20 15 13 24 14" fill="#BAF0DD" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    {/* Right Leaf */}
    <path d="M24 16C31 16 33 9 24 10" fill="#D7F5A8" stroke={INK} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
)
