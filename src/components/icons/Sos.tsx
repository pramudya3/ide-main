import { Svg } from './base'
import type { IconProps } from './base'

export const Sos = ({ className }: IconProps) => (
  <Svg className={className} title="SOS" viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="42" fill="#FFC7D3" />
    <path
      d="M50 72 C35 58 25 48 25 36 C25 27 32 21 40 21 C45 21 48 23 50 26 C52 23 55 21 60 21 C68 21 75 27 75 36 C75 48 65 58 50 72 Z"
      fill="#2D2A26"
    />
    <path
      d="M50 33 V47 M50 53 V55"
      stroke="#FFF6EE"
      strokeWidth="4"
      strokeLinecap="round"
    />
    <path
      d="M16 50 C16 31 31 16 50 16 M84 50 C84 69 69 84 50 84"
      stroke="#2D2A26"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeDasharray="6 8"
    />
  </Svg>
)
