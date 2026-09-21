import { useRegisterSW } from 'virtual:pwa-register/react'
import { Btn } from './Ui'

export const UpdatePrompt = () => {
  const { needRefresh: [needRefresh], updateServiceWorker } = useRegisterSW()

  if (!needRefresh) return null
  return (
    <div className="fixed top-3 inset-x-4 max-w-md mx-auto z-30">
      <div className="rounded-2xl border-2 border-ink bg-white shadow-[4px_4px_0_var(--color-ink)] p-3 flex items-center gap-3">
        <p className="flex-1 text-sm font-bold">Ada versi baru. Muat ulang yuk?</p>
        <Btn color="yellow" className="min-h-[44px]" onClick={() => void updateServiceWorker(true)}>
          Muat ulang
        </Btn>
      </div>
    </div>
  )
}
