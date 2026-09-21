import { Svg } from './base'
import type { IconProps } from './base'

export const Aktif = ({ className }: IconProps) => (
  <Svg className={className} title="Aktif" viewBox="0 0 100 100">
    <path d="M28 86 C28 66 36 62 50 62 C64 62 72 66 72 86 C72 90 68 92 64 92 H36 C32 92 28 90 28 86 Z" fill="#F47B87" />
    <ellipse cx="50" cy="46" rx="18" ry="20" fill="#F47B87" />
    <ellipse cx="50" cy="46" rx="12" ry="14" fill="#FCE5CF" />
    <path d="M30 68 L22 62 C20 60 22 57 24 58 L32 64 Z" fill="#F47B87" />
    <circle cx="21" cy="60" r="4" fill="#FCE5CF" />
    <path d="M70 68 L78 62 C80 60 78 57 76 58 L68 64 Z" fill="#F47B87" />
    <circle cx="79" cy="60" r="4" fill="#FCE5CF" />
    <path d="M22 36 L16 32 M80 34 L86 38 M18 48 L14 50 M82 48 L86 50" stroke="#F8C654" strokeWidth="3" strokeLinecap="round" />
  </Svg>
)
