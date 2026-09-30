import { Svg } from './base'
import type { IconProps } from './base'

export const Plus = ({ className }: IconProps) => (
  <Svg className={className} title="Tambah" viewBox="0 0 16 16">
    <path
      d="M8 3.2v9.6M3.2 8h9.6"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
    />
  </Svg>
)
