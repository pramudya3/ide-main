import type { ReactNode } from 'react'

export interface IconProps {
  className?: string
}

export const Svg = ({ className, title, children }: IconProps & { title: string; children: ReactNode }) => (
  <svg viewBox="0 0 48 48" className={className} role="img" aria-hidden="false" focusable="false">
    <title>{title}</title>
    {children}
  </svg>
)

export const INK = '#2D2A26'
