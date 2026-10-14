import { describe, it, expect, vi, beforeEach } from 'vitest'
import { act, useState } from 'react'
import { renderScreen, cleanupScreens } from '../test/render'
import { useEscapeKey, useModalBack, _resetModalStackForTest } from './useEscapeKey'

const TestModal = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  useEscapeKey(open, onClose)
  return <div>{open ? 'Modal Terbuka' : 'Modal Tertutup'}</div>
}

beforeEach(() => {
  cleanupScreens()
  _resetModalStackForTest()
  document.body.innerHTML = ''
  try {
    window.history.replaceState(null, '')
  } catch {}
})

describe('useModalBack & useEscapeKey', () => {
  it('menutup modal saat tombol Escape ditekan', () => {
    const onClose = vi.fn()
    renderScreen(<TestModal open={true} onClose={onClose} />)

    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    })

    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('tidak memanggil onClose saat tombol selain Escape ditekan', () => {
    const onClose = vi.fn()
    renderScreen(<TestModal open={true} onClose={onClose} />)

    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }))
    })

    expect(onClose).not.toHaveBeenCalled()
  })

  it('menutup modal saat menerima event popstate (gestur swipe back / Android back)', () => {
    const onClose = vi.fn()
    renderScreen(<TestModal open={true} onClose={onClose} />)

    act(() => {
      window.dispatchEvent(new PopStateEvent('popstate'))
    })

    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('tidak memanggil onClose jika modal tidak aktif saat popstate terjadi', () => {
    const onClose = vi.fn()
    renderScreen(<TestModal open={false} onClose={onClose} />)

    act(() => {
      window.dispatchEvent(new PopStateEvent('popstate'))
    })

    expect(onClose).not.toHaveBeenCalled()
  })

  it('mencegah duplikasi history state jika onClose yang sama didaftarkan ulang', () => {
    const onClose = vi.fn()
    const DuplicateModal = ({ open }: { open: boolean }) => {
      useEscapeKey(open, onClose)
      useEscapeKey(open, onClose)
      return <div>Modal Duplikat</div>
    }

    renderScreen(<DuplicateModal open={true} />)

    act(() => {
      window.dispatchEvent(new PopStateEvent('popstate'))
    })

    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('tetap menutup modal via popstate meskipun parent me-render ulang dengan fungsi callback baru', () => {
    let callCount = 0
    const historyBackSpy = vi.spyOn(window.history, 'back')
    let triggerRender: () => void = () => {}

    const Parent = () => {
      const [count, setCount] = useState(1)
      triggerRender = () => setCount((c) => c + 1)
      useEscapeKey(true, () => {
        callCount = count
      })
      return <div>Render {count}</div>
    }

    renderScreen(<Parent />)
    act(() => {
      triggerRender()
    })
    act(() => {
      triggerRender()
    })

    expect(historyBackSpy).not.toHaveBeenCalled()

    act(() => {
      window.dispatchEvent(new PopStateEvent('popstate'))
    })

    expect(callCount).toBe(3)
    historyBackSpy.mockRestore()
  })

  it('useModalBack adalah alias yang identik dengan useEscapeKey', () => {
    expect(useModalBack).toBe(useEscapeKey)
  })
})
