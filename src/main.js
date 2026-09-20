import './style.css'
import { createIcons } from 'lucide'
import { parseRoute } from './lib/router'
import { getChild } from './lib/storage'
import { renderOnboarding, initOnboarding } from './views/onboarding'
import { renderHome, initHome } from './views/home'
import { renderActivity, initActivity } from './views/activity'
import { renderProgress } from './views/progress'
import { renderProfile, initProfile } from './views/profile'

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
    case 'progress': html = renderProgress(); break
    case 'profil': html = renderProfile(); init = initProfile; break
  }
  app.innerHTML = html
  createIcons()
  init?.()
}

window.addEventListener('hashchange', render)
render()