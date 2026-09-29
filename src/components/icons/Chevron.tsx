import { Svg } from './base'
import type { IconProps } from './base'

export const Chevron = ({ className, flip = false }: IconProps & { flip?: boolean }) => (
  <Svg className={`${className ?? ''}${flip ? ' rotate-180' : ''}`} title="Chevron" viewBox="0 0 16 16">
    <path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
)
