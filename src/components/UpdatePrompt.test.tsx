import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { UpdatePrompt } from './UpdatePrompt'

const swState = vi.hoisted(() => ({ needRefresh: false }))

vi.mock('virtual:pwa-register/react', () => ({
  useRegisterSW: () => ({ needRefresh: [swState.needRefresh], updateServiceWorker: vi.fn() })
}))

beforeEach(() => {
  swState.needRefresh = false
})

describe('UpdatePrompt', () => {
  it('tidak render apa-apa bila tidak ada pembaruan', () => {
    expect(renderToStaticMarkup(<UpdatePrompt />)).toBe('')
  })

  it('menampilkan dialog bila ada versi baru menunggu', () => {
    swState.needRefresh = true
    const html = renderToStaticMarkup(<UpdatePrompt />)
    expect(html).toContain('Ada versi baru')
    expect(html).toContain('Muat ulang')
  })
})
