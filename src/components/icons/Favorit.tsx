import { Svg } from './base'
import type { IconProps } from './base'

export const Favorit = ({ className }: IconProps) => (
  <Svg className={className} title="Favorit" viewBox="0 0 100 100">
    <path d="M50 78 C32 64 20 52 20 38 C20 28 28 22 38 22 C44 22 47 25 50 28 C53 25 56 22 62 22 C72 22 80 28 80 38 C80 52 68 64 50 78 Z" fill="#F47B87" />
    <path d="M50 12 V16 M50 84 V88 M14 50 H18 M82 50 H86 M24 24 L28 28 M72 72 L76 76 M24 76 L28 72 M72 28 L76 24" stroke="#F8C654" strokeWidth="4" strokeLinecap="round" />
  </Svg>
)
