import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { cleanupScreens, renderScreen } from './test/render'
import App from './app'

const scrollMock = vi.fn()

beforeEach(async () => {
  document.body.innerHTML = ''
  location.hash = '#/home'
  scrollMock.mockClear()
  window.scrollTo = scrollMock as unknown as typeof window.scrollTo
  const { addChild, storeReady, resetStore } = await import('./store/store')
  await storeReady
  await resetStore()
  addChild({ name: 'Raka', bucket: '9-12' })
})

afterEach(() => {
  cleanupScreens()
})

describe('scroll saat pindah rute', () => {
  it('mengembalikan gulir ke atas setelah pindah menu', async () => {
    renderScreen(<App />)
    await new Promise((resolve) => setTimeout(resolve, 20))
    const sebelum = scrollMock.mock.calls.length

    location.hash = '#/library'
    await new Promise((resolve) => setTimeout(resolve, 20))

    expect(scrollMock.mock.calls.length).toBeGreaterThan(sebelum)
    expect(scrollMock).toHaveBeenLastCalledWith({ top: 0, left: 0, behavior: 'instant' })
  })

  it('gulir ke atas saat pindah ke halaman aktivitas', async () => {
    renderScreen(<App />)
    await new Promise((resolve) => setTimeout(resolve, 20))
    const sebelum = scrollMock.mock.calls.length

    location.hash = '#/activity/masuk-keluar'
    await new Promise((resolve) => setTimeout(resolve, 20))

    expect(scrollMock.mock.calls.length).toBeGreaterThan(sebelum)
    expect(scrollMock).toHaveBeenLastCalledWith({ top: 0, left: 0, behavior: 'instant' })
  })
})
