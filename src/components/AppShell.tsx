import { useState, type ReactNode } from 'react'
import { Home, Jelajah, Profil, Progress, Sos } from './icons'
import type { RouteName } from '../lib/types'
import { SosModal } from './SosModal'

const tabs: Array<{ name: RouteName; label: string; Icon: typeof Home }> = [
  { name: 'home', label: 'Beranda', Icon: Home },
  { name: 'library', label: 'Koleksi', Icon: Jelajah },
  { name: 'progress', label: 'Jurnal', Icon: Progress },
  { name: 'profil', label: 'Profil', Icon: Profil }
]

export const BottomNav = ({ active }: { active: RouteName }) => (
  <nav
    aria-label="Navigasi Utama"
    className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] inset-x-4 z-20 max-w-md mx-auto rounded-3xl border-2 border-ink bg-white shadow-[3px_3px_0px_rgba(45,42,38,1)] grid grid-cols-4 p-1.5 gap-1"
  >
    {tabs.map(({ name, label, Icon }) => {
      const isActive = active === name
      return (
        <a
          key={name}
          href={`#/${name}`}
          aria-current={isActive ? 'page' : undefined}
          onClick={(e) => {
            if (isActive && name === 'home') {
              e.preventDefault()
              try {
                sessionStorage.removeItem('home_scroll_y')
                sessionStorage.removeItem('home_last_scroll_y')
                sessionStorage.removeItem('home_scroll_target')
              } catch {}
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }
          }}
          className={`flex flex-col items-center justify-center gap-1 py-1.5 px-1 min-h-[48px] w-full rounded-2xl transition-all ${
            isActive
              ? 'bg-candy-yellow border border-ink text-ink font-black shadow-[1.5px_1.5px_0px_rgba(45,42,38,1)]'
              : 'border border-transparent text-ink/75 font-extrabold hover:text-ink hover:bg-paper/60'
          }`}
        >
          <Icon className={`w-5 h-5 shrink-0 transition-transform ${isActive ? 'scale-105' : ''}`} />
          <span className="text-xs font-extrabold leading-none">{label}</span>
        </a>
      )
    })}
  </nav>
)

export const AppShell = ({
  active,
  hideNav = false,
  hideSos = false,
  fullHeight = false,
  children
}: {
  active: RouteName
  hideNav?: boolean
  /** Beranda punya kartu SOS sendiri di dalam konten, jadi tombol mengambarnya dimatikan agar tidak dobel. */
  hideSos?: boolean
  fullHeight?: boolean
  children: ReactNode
}) => {
  const [sosOpen, setSosOpen] = useState(false)

  return (
    <div className={`${fullHeight ? 'h-dvh max-h-dvh overflow-hidden' : 'min-h-dvh'} bg-paper text-ink max-w-md mx-auto flex flex-col`}>
      <main className={`flex-1 flex min-h-0 flex-col px-4 pt-4 ${hideNav ? (fullHeight ? 'pb-0' : 'pb-6') : 'pb-[calc(8rem+env(safe-area-inset-bottom,0px))]'}`}>
        {children}
      </main>

      {!hideNav && !hideSos && active === 'home' ? (
        <div className="fixed bottom-[calc(5.75rem+env(safe-area-inset-bottom,0px))] inset-x-4 z-30 max-w-md mx-auto pointer-events-none flex justify-end">
          <button
            type="button"
            onClick={() => setSosOpen(true)}
            aria-label="Tombol Bantuan SOS Anak Tantrum"
            className="pointer-events-auto btn btn-pink flex items-center gap-2 px-3.5 py-2.5 rounded-full shadow-[3px_3px_0px_rgba(45,42,38,1)] text-ink transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none min-h-[44px]"
          >
            <Sos className="w-5 h-5 shrink-0" />
            <span className="text-xs font-black uppercase tracking-wider">SOS Rewel</span>
          </button>
        </div>
      ) : null}

      {hideNav ? null : <BottomNav active={active} />}
      <SosModal open={sosOpen} onClose={() => setSosOpen(false)} />
    </div>
  )
}
