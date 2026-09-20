import './style.css'
import { parseRoute } from './lib/router'
import { getChild } from './lib/storage'
import { refreshIcons } from './lib/icons'
import { renderOnboarding, initOnboarding } from './views/onboarding'
import { renderHome, initHome } from './views/home'
import { renderActivity, initActivity } from './views/activity'
import { renderProgress, initProgress } from './views/progress'
import { renderProfile, initProfile } from './views/profile'
import { renderLibrary, initLibrary } from './views/library'

const app = document.querySelector('#app')

const render = () => {
  const route = parseRoute()
  if (!getChild() && route.name !== 'onboarding') { location.hash = '#/onboarding'; return }
  let html, init
  switch (route.name) {
    case 'onboarding': html = renderOnboarding(); init = initOnboarding; break
    case 'home': html = renderHome(); init = initHome; break
    case 'activity':
      html = renderActivity(route.id)
      if (html === null) { location.hash = '#/home'; return }
      init = initActivity
      break
    case 'progress': html = renderProgress(); init = initProgress; break
    case 'profil': html = renderProfile(); init = initProfile; break
    case 'library': html = renderLibrary(); init = initLibrary; break
  }
  app.innerHTML = html
  refreshIcons()
  init?.()
}

window.addEventListener('hashchange', render)
render()

const bootCount = Number(localStorage.getItem('hima:visitCount') || 0) + 1
localStorage.setItem('hima:visitCount', String(bootCount))

let deferredPrompt = null
const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches

const renderInstallBanner = () => {
  document.getElementById('install-banner')?.remove()
  if (!deferredPrompt || bootCount < 2 || isStandalone() || getChild()) return
  const btn = document.createElement('button')
  btn.id = 'install-banner'
  btn.className = 'btn btn-yellow fixed bottom-20 inset-x-4 max-w-md mx-auto z-10'
  btn.textContent = 'Pasang aplikasi'
  btn.onclick = async () => {
    await deferredPrompt.prompt()
    deferredPrompt = null
    btn.remove()
  }
  app.appendChild(btn)
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault()
  deferredPrompt = e
  renderInstallBanner()
})
window.addEventListener('appinstalled', () => document.getElementById('install-banner')?.remove())
renderInstallBanner()