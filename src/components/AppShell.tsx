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
  <nav className="fixed bottom-4 inset-x-4 z-20 max-w-md mx-auto rounded-3xl border border-border-subtle bg-white/95 backdrop-blur-md shadow-[0_8px_30px_rgb(0,0,0,0.08)] flex justify-between px-2 py-2">
    {tabs.map(({ name, label, Icon }) => (
      <a
        key={name}
        href={`#/${name}`}
        className={`flex flex-col items-center gap-1 py-1 px-3.5 min-h-[48px] justify-center transition-colors ${
          active === name ? 'text-ink font-black' : 'text-ink/45 font-bold hover:text-ink/70'
        }`}
      >
        <Icon className={`w-6 h-6 transition-transform ${active === name ? 'scale-105' : ''}`} />
        <span className="text-[11px] font-extrabold leading-none">{label}</span>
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
