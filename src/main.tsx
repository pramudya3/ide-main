import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'
import App from './app'
import { InstallBanner } from './components/InstallBanner'
import { UpdatePrompt } from './components/UpdatePrompt'

const root = document.querySelector('#app')
if (root) {
  createRoot(root).render(
    <StrictMode>
      <App />
      <InstallBanner />
      <UpdatePrompt />
    </StrictMode>
  )
}
