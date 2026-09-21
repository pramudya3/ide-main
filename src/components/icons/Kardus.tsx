import { Svg } from './base'
import type { IconProps } from './base'

export const Kardus = ({ className }: IconProps) => (
  <Svg className={className} title="Kardus" viewBox="0 0 100 100">
    <polygon points="50,22 79,35 50,48 21,35" fill="#E89F67" />
    <polygon points="21,35 50,48 50,80 21,66" fill="#C57A44" />
    <polygon points="50,48 79,35 79,66 50,80" fill="#E28F54" />
    <polygon points="46,24 54,28 44,43 36,39" fill="#8C4E23" opacity="0.8" />
  </Svg>
)
