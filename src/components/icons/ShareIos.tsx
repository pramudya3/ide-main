import { Svg, INK } from './base'
import type { IconProps } from './base'

export const ShareIos = ({ className }: IconProps) => (
  <Svg viewBox="0 0 24 24" className={className} title="Bagikan">
    {/* Arrow Up */}
    <path
      d="M12 3v12m0-12l-4 4m4-4l4 4"
      stroke={INK}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    {/* Open Box */}
    <path
      d="M4 11v8a2 2 0 002 2h12a2 2 0 002-2v-8"
      stroke={INK}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </Svg>
)
