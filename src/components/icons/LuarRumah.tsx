import { Svg } from './base'
import type { IconProps } from './base'

export const LuarRumah = ({ className }: IconProps) => (
  <Svg className={className} title="Luar rumah" viewBox="0 0 100 100">
    <rect x="46" y="56" width="9" height="24" rx="4" fill="#9C6B53" />
    <path d="M47 62 L42 58" stroke="#9C6B53" strokeWidth="3" strokeLinecap="round" />
    <path d="M53 66 L59 62" stroke="#9C6B53" strokeWidth="3" strokeLinecap="round" />
    <ellipse cx="50" cy="46" rx="22" ry="24" fill="#71B779" />
    <circle cx="38" cy="48" r="12" fill="#71B779" />
    <circle cx="62" cy="48" r="12" fill="#71B779" />
    <ellipse cx="33" cy="80" rx="5" ry="3" fill="#75B86B" />
    <ellipse cx="67" cy="79" rx="6" ry="4" fill="#75B86B" />
  </Svg>
)
