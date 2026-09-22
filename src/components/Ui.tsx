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
    <span className="text-sm font-bold text-ink">{label}</span>
    <span className="mt-1 block">{children}</span>
  </label>
)

export const PageHeader = ({ title, subtitle, rightElement }: { title: string; subtitle?: string; rightElement?: ReactNode }) => (
  <header className="mb-4 flex items-center justify-between gap-3">
    <div>
      <h1 className="text-2xl font-black text-ink tracking-tight">{title}</h1>
      {subtitle ? <p className="text-sm font-bold text-ink/65 mt-0.5">{subtitle}</p> : null}
    </div>
    {rightElement ? <div className="shrink-0">{rightElement}</div> : null}
  </header>
)

export const SectionLabel = ({ children }: { children: ReactNode }) => (
  <p className="text-xs font-black uppercase tracking-wider text-ink/50">{children}</p>
)

interface ConfirmModalProps {
  open: boolean
  title: string
  message: string
  confirmText?: string
  cancelText?: string
  isDestructive?: boolean
  onConfirm: () => void
  onCancel: () => void
}

export const ConfirmModal = ({
  open,
  title,
  message,
  confirmText = 'Ya, Lanjutkan',
  cancelText = 'Batal',
  isDestructive = false,
  onConfirm,
  onCancel
}: ConfirmModalProps) => {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40 backdrop-blur-xs">
      <div className="card p-5 bg-white border border-border-subtle rounded-3xl max-w-sm w-full text-center shadow-2xl card-enter">
        <div className="mx-auto w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-3 bg-amber-50 border border-amber-100/80">
          {isDestructive ? '🗑️' : '⚠️'}
        </div>
        <h3 className="text-lg font-black text-ink">{title}</h3>
        <p className="mt-1.5 text-sm font-bold text-ink/75 leading-relaxed">{message}</p>
        <div className="mt-5 flex gap-2.5">
          <button
            type="button"
            className="checkin-option flex-1 min-h-[48px] rounded-xl text-sm font-extrabold"
            onClick={onCancel}
          >
            {cancelText}
          </button>
          <button
            type="button"
            className={`btn flex-1 min-h-[48px] rounded-xl text-sm font-black ${
              isDestructive ? 'bg-red-500 text-white border-red-700 shadow-[0_3px_0_#991b1b]' : 'btn-yellow'
            }`}
            onClick={onConfirm}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  )
}
