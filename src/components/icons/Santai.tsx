import { Svg } from './base'
import type { IconProps } from './base'

export const Santai = ({ className }: IconProps) => (
  <Svg className={className} title="Santai" viewBox="0 0 100 100">
    <path d="M26 86 C26 66 35 62 50 62 C65 62 74 66 74 86 C74 90 70 92 66 92 H34 C30 92 26 90 26 86 Z" fill="#7BB59E" />
    <ellipse cx="50" cy="48" rx="20" ry="22" fill="#7BB59E" />
    <ellipse cx="50" cy="49" rx="13" ry="14" fill="#FCE5CF" />
    <path d="M43 49 Q46 52 49 49" stroke="#48383B" strokeWidth="2" strokeLinecap="round" fill="none" />
    <path d="M51 49 Q54 52 57 49" stroke="#48383B" strokeWidth="2" strokeLinecap="round" fill="none" />
    <path d="M78 36 C86 36 90 44 80 48 C76 44 76 38 78 36 Z" fill="#71B779" />
  </Svg>
)
