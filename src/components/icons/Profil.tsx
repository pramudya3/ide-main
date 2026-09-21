import { Svg } from './base'
import type { IconProps } from './base'

export const Profil = ({ className }: IconProps) => (
  <Svg viewBox="0 0 100 100" className={className} title="Profil">
    <path d="M24 85 C24 64 35 60 50 60 C65 60 76 64 76 85 C76 88 74 90 70 90 H30 C26 90 24 88 24 85 Z" fill="#F4959E" />
    <ellipse cx="50" cy="44" rx="20" ry="24" fill="#F4959E" />
    <ellipse cx="50" cy="44" rx="13" ry="16" fill="#FCE5CF" />
    <path d="M45 80 Q50 76 55 80" stroke="#E27480" strokeWidth="2" strokeLinecap="round" fill="none" />
  </Svg>
)
