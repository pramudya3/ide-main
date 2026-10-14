import { useEffect, useRef } from 'react'

interface ModalEntry {
  id: number
  rawOnClose: () => void
  onClose: () => void
}

const modalStack: ModalEntry[] = []
let nextModalId = 1
let programmaticBackCount = 0

const handlePopState = () => {
  if (programmaticBackCount > 0) {
    programmaticBackCount--
    return
  }
  if (modalStack.length > 0) {
    const top = modalStack.pop()
    if (top) {
      top.onClose()
    }
  }
}

if (typeof window !== 'undefined') {
  window.addEventListener('popstate', handlePopState)
}

export const _resetModalStackForTest = (): void => {
  modalStack.length = 0
  nextModalId = 1
  programmaticBackCount = 0
}

export const useEscapeKey = (active: boolean, onClose: () => void): void => {
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    if (!active) return

    if (modalStack.some((m) => m.rawOnClose === onClose)) {
      return
    }

    const id = nextModalId++
    modalStack.push({
      id,
      rawOnClose: onClose,
      onClose: () => onCloseRef.current()
    })

    if (typeof window !== 'undefined' && window.history) {
      try {
        window.history.pushState({ modalOpen: true, modalId: id }, '')
      } catch {}
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseRef.current()
      }
    }
    window.addEventListener('keydown', onKey)

    return () => {
      window.removeEventListener('keydown', onKey)

      const index = modalStack.findIndex((m) => m.id === id)
      if (index !== -1) {
        modalStack.splice(index, 1)
        if (typeof window !== 'undefined' && window.history) {
          try {
            if (window.history.state?.modalId === id) {
              programmaticBackCount++
              window.history.back()
            }
          } catch {
            programmaticBackCount = Math.max(0, programmaticBackCount - 1)
          }
        }
      }
    }
  }, [active, onClose])
}

export const useModalBack = useEscapeKey
