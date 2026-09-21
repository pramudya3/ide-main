import { Svg } from './base'
import type { IconProps } from './base'

export const ParentChild = ({ className }: IconProps) => (
  <Svg className={className} title="Orang tua dan anak" viewBox="0 0 100 100">
    <path d="M20 86 C20 62 34 54 48 54 C58 54 62 58 64 66 C58 70 54 78 52 86 Z" fill="#F4959E" />
    <ellipse cx="44" cy="44" rx="18" ry="22" fill="#F4959E" />
    <ellipse cx="46" cy="44" rx="11" ry="14" fill="#FCE5CF" />
    <path d="M62 86 C62 76 67 72 74 72 C81 72 86 76 86 86 Z" fill="#F8C654" />
    <circle cx="74" cy="62" r="11" fill="#FCE5CF" />
    <path d="M68 56 C70 52 78 50 82 56 C80 54 74 54 68 56 Z" fill="#6B4B38" />
    <path d="M72 32 C70 29 67 31 67 33 C67 36 71 39 74 41 C77 39 81 36 81 33 C81 31 78 29 76 32 L74 34 Z" fill="#F4959E" />
  </Svg>
)
