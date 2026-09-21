import { INK, Svg } from './base'
import type { IconProps } from './base'

export const Progress = ({ className }: IconProps) => (
  <Svg className={className} title="Progress">
    <ellipse cx="24" cy="38" rx="14" ry="5" fill="#A9805E" stroke={INK} strokeWidth="2.5" />
    <line x1="24" y1="37" x2="24" y2="20" stroke="#5FA860" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M24 26C18 26 13 22 11 15c8 0 12 4 13 11z" fill="#8CCB7E" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M24 22c0-7 4-12 12-13-1 8-5 12-12 13z" fill="#8CCB7E" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
  </Svg>
)
