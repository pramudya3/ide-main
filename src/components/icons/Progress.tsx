import { Svg } from './base'
import type { IconProps } from './base'

export const Progress = ({ className }: IconProps) => (
  <Svg viewBox="0 0 100 100" className={className} title="Progress">
    <path d="M22 75 Q50 62 78 75 Q50 82 22 75 Z" fill="#9C6B53" />
    <path d="M50 72 V46" stroke="#75B86B" strokeWidth="5" strokeLinecap="round" />
    <path d="M49 52 C35 52 28 35 48 35 C50 43 50 49 49 52 Z" fill="#88C764" />
    <path d="M51 46 C65 46 76 25 56 31 C51 35 50 42 51 46 Z" fill="#75B86B" />
  </Svg>
)
