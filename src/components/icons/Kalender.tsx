import { Svg } from './base'
import type { IconProps } from './base'

export const Kalender = ({ className }: IconProps) => (
  <Svg className={className} title="Kalender" viewBox="0 0 100 100">
    <rect x="22" y="28" width="56" height="56" rx="10" fill="#FDF3E5" />
    <path d="M22 38 C22 32.48 26.48 28 32 28 H68 C73.52 28 78 32.48 78 38 V42 H22 Z" fill="#F4959E" />
    <rect x="30" y="20" width="6" height="12" rx="3" fill="#4B3A3E" />
    <rect x="64" y="20" width="6" height="12" rx="3" fill="#4B3A3E" />
    <polygon points="50,48 53.5,56 62,56.8 55.5,62.4 57.5,70.8 50,66.2 42.5,70.8 44.5,62.4 38,56.8 46.5,56" fill="#F8C654" />
  </Svg>
)
