import { Svg } from './base'
import type { IconProps } from './base'

export const Gelas = ({ className }: IconProps) => (
  <Svg className={className} title="Gelas" viewBox="0 0 100 100">
    <ellipse cx="50" cy="30" rx="20" ry="6" fill="#9ADBF5" />
    <path d="M30 30 L36 78 Q50 84 64 78 L70 30 Z" fill="#80C9E8" />
    <ellipse cx="50" cy="30" rx="18" ry="4" fill="#BDE9FA" />
    <path d="M35 36 L39 74 Q44 76 48 76 L44 36 Z" fill="#FFFFFF" opacity="0.3" />
  </Svg>
)
