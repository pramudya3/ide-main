import { Svg } from './base'
import type { IconProps } from './base'

export const Tunas = ({ className }: IconProps) => (
  <Svg className={className} title="Tunas" viewBox="0 0 48 48">
    <ellipse cx="24" cy="38" rx="16" ry="7" fill="#C68B59" />
    <ellipse cx="24" cy="35" rx="12" ry="5" fill="#D9A06B" />
    <path d="M24 35 C24 27 24 21 24 15" stroke="#3E7C4F" strokeWidth="3" strokeLinecap="round" />
    <path d="M24 24 C17 24 12 20 10 13 C18 13 23 17 24 24 Z" fill="#5FA36F" />
    <path d="M24 20 C31 20 36 16 38 9 C30 9 25 13 24 20 Z" fill="#7CBF8A" />
  </Svg>
)
