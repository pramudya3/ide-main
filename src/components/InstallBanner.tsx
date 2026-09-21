import { useEffect, useState } from 'react'
import { Btn } from './Ui'

interface PromptEvent extends Event {
  prompt: () => Promise<void>
}

const VISIT_KEY = 'hima:visitCount'

export const InstallBanner = () => {
  const [prompt, setPrompt] = useState<PromptEvent | null>(null)

  useEffect(() => {
    const count = Number(localStorage.getItem(VISIT_KEY) || 0) + 1
    localStorage.setItem(VISIT_KEY, String(count))
    if (count < 2) return
    if (window.matchMedia('(display-mode: standalone)').matches) return
    const onPrompt = (e: Event) => {
      e.preventDefault()
      setPrompt(e as PromptEvent)
    }
    const onInstalled = () => setPrompt(null)
    window.addEventListener('beforeinstallprompt', onPrompt)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  if (!prompt) return null
  return (
    <Btn
      color="yellow"
      className="fixed bottom-20 inset-x-4 max-w-md mx-auto z-10"
      onClick={() => {
        void prompt.prompt()
        setPrompt(null)
      }}
    >
      Pasang aplikasi
    </Btn>
  )
}
