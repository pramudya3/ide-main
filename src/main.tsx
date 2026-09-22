import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'
import App from './app'
import { UpdatePrompt } from './components/UpdatePrompt'

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e: Event) => {
    e.preventDefault()
    ;(window as unknown as { deferredPrompt?: Event }).deferredPrompt = e
  })
}

const root = document.querySelector('#app')
if (root) {
  createRoot(root).render(
    <StrictMode>
      <App />
      <UpdatePrompt />
    </StrictMode>
  )
}
