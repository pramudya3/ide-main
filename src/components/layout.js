const ICONS = { home: 'House', progress: 'Sprout', profil: 'UserRound' }
export const navItem = ({ name, label, active }) => `
  <a href="#/${name}" class="flex flex-col items-center gap-0.5 py-1 px-4 min-h-[44px] justify-center ${
    active ? 'text-black' : 'text-black/50'
  }">
    <i data-lucide="${ICONS[name]}" class="w-6 h-6"></i>
    <span class="text-xs font-semibold">${label}</span>
  </a>
`

export const renderLayout = ({ children, active = 'home', hideNav = false }) => `
  <div class="min-h-dvh bg-paper text-ink max-w-md mx-auto flex flex-col">
    <main class="flex-1 px-4 pt-4 pb-24">${children}</main>
    ${
      hideNav
        ? ''
        : `<nav class="fixed bottom-0 inset-x-0 max-w-md mx-auto bg-paper border-t-2 border-black flex justify-around shadow-[0_-4px_0_#111]">
            ${navItem({ name: 'home', label: 'Home', active: active === 'home' })}
            ${navItem({ name: 'progress', label: 'Progress', active: active === 'progress' })}
            ${navItem({ name: 'profil', label: 'Profil', active: active === 'profil' })}
          </nav>`
    }
  </div>
`