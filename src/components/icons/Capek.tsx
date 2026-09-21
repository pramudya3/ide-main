import { Svg } from './base'
import type { IconProps } from './base'

export const Capek = ({ className }: IconProps) => (
  <Svg className={className} title="Capek" viewBox="0 0 100 100">
    <path d="M24 86 C24 66 34 62 50 62 C66 62 76 66 76 86 C76 90 72 92 68 92 H32 C28 92 24 90 24 86 Z" fill="#9F93CF" />
    <ellipse cx="50" cy="48" rx="20" ry="22" fill="#9F93CF" />
    <ellipse cx="50" cy="49" rx="13" ry="14" fill="#FCE5CF" />
    <path d="M43 48 Q46 51 49 48" stroke="#48383B" strokeWidth="2" strokeLinecap="round" fill="none" />
    <path d="M51 48 Q54 51 57 48" stroke="#48383B" strokeWidth="2" strokeLinecap="round" fill="none" />
    <path d="M74 20 A9 9 0 0 0 74 34 A7 7 0 0 1 74 20 Z" fill="#689EE8" />
  </Svg>
)
