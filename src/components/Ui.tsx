import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type BtnColor = 'white' | 'yellow' | 'pink' | 'mint' | 'lime' | 'peach' | 'sky' | 'lav'

interface BtnBase {
  color?: BtnColor
  full?: boolean
  className?: string
  children: ReactNode
}

type BtnProps = BtnBase & (
  | ({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>)
  | ({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>)
)

export const Btn = ({ color = 'white', full = false, className = '', children, ...rest }: BtnProps) => {
  const cls = `btn btn-${color}${full ? ' btn-full' : ''}${className ? ` ${className}` : ''}`
  if ('href' in rest && typeof rest.href === 'string') {
    const { href, ...anchorRest } = rest
    return <a href={href} className={cls} {...anchorRest}>{children}</a>
  }
  return <button type="button" className={cls} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>{children}</button>
}

interface CardProps {
  band?: BtnColor
  solid?: BtnColor
  className?: string
  children: ReactNode
}

export const Card = ({ band, solid, className = '', children }: CardProps) => {
  const extra = solid ? `card-candy-${solid}` : band ? `band-candy-${band}` : ''
  return <div className={`card card-enter${extra ? ` ${extra}` : ''}${className ? ` ${className}` : ''}`}>{children}</div>
}

export const Chip = ({ children }: { children: ReactNode }) => <span className="chip">{children}</span>

interface FieldProps {
  label: string
  children: ReactNode
}

export const Field = ({ label, children }: FieldProps) => (
  <label className="block">
    <span className="font-semibold">{label}</span>
    <span className="mt-1 block">{children}</span>
  </label>
)

export const PageHeader = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <header className="mb-4">
    <h1 className="text-3xl font-extrabold">{title}</h1>
    {subtitle ? <p className="text-sm font-semibold text-ink/60">{subtitle}</p> : null}
  </header>
)

export const SectionLabel = ({ children }: { children: ReactNode }) => (
  <p className="text-xs font-extrabold uppercase tracking-wide text-ink/50">{children}</p>
)
