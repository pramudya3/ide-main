import type { ReactNode } from 'react'
import { Home, Jelajah, Profil, Progress } from './icons'
import type { RouteName } from '../lib/types'

const tabs: Array<{ name: RouteName; label: string; Icon: typeof Home }> = [
  { name: 'home', label: 'Home', Icon: Home },
  { name: 'library', label: 'Koleksi', Icon: Jelajah },
  { name: 'progress', label: 'Progress', Icon: Progress },
  { name: 'profil', label: 'Profil', Icon: Profil }
]

export const BottomNav = ({ active }: { active: RouteName }) => (
  <nav className="fixed bottom-3 inset-x-3 z-20 max-w-md mx-auto rounded-3xl border-2 border-ink bg-white shadow-[4px_4px_0_var(--color-ink)] flex justify-between px-1 py-1.5">
    {tabs.map(({ name, label, Icon }) => (
      <a
        key={name}
        href={`#/${name}`}
        className={`flex flex-col items-center gap-0.5 py-1 px-4 min-h-[44px] justify-center ${active === name ? 'text-ink' : 'text-ink/50'}`}
      >
        <Icon className="w-6 h-6" />
        <span className="text-xs font-extrabold">{label}</span>
      </a>
    ))}
  </nav>
)

export const AppShell = ({
  active,
  hideNav = false,
  fullHeight = false,
  children
}: {
  active: RouteName
  hideNav?: boolean
  fullHeight?: boolean
  children: ReactNode
}) => (
  <div className={`${fullHeight ? 'h-dvh max-h-dvh overflow-hidden' : 'min-h-dvh'} bg-paper text-ink max-w-md mx-auto flex flex-col`}>
    <main className={`flex-1 flex min-h-0 flex-col px-4 pt-4 ${hideNav ? (fullHeight ? 'pb-0' : 'pb-6') : 'pb-32'}`}>
      {children}
    </main>
    {hideNav ? null : <BottomNav active={active} />}
  </div>
)
