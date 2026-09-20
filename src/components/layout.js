const ICONS = { home: 'House', library: 'LayoutGrid', progress: 'Sprout', profil: 'UserRound' }
export const navItem = ({ name, label, active }) => `
  <a href="#/${name}" class="flex flex-col items-center gap-0.5 py-1 px-4 min-h-[44px] justify-center ${
    active ? 'text-ink' : 'text-ink/50'
  }">
    <i data-lucide="${ICONS[name]}" class="w-6 h-6"></i>
    <span class="text-xs font-extrabold">${label}</span>
  </a>
`

export const renderLayout = ({ children, active = 'home', hideNav = false }) => `
  <div class="min-h-dvh bg-paper text-ink max-w-md mx-auto flex flex-col">
    <main class="flex-1 px-4 pt-4 pb-32">${children}</main>
    ${
      hideNav
        ? ''
        : `<nav class="fixed bottom-3 inset-x-3 z-20 max-w-md mx-auto rounded-3xl border-2 border-ink bg-white shadow-[4px_4px_0_var(--color-ink)] flex justify-between px-1 py-1.5">
            ${navItem({ name: 'home', label: 'Home', active: active === 'home' })}
            ${navItem({ name: 'library', label: 'Koleksi', active: active === 'library' })}
            ${navItem({ name: 'progress', label: 'Progress', active: active === 'progress' })}
            ${navItem({ name: 'profil', label: 'Profil', active: active === 'profil' })}
          </nav>`
    }
  </div>
`