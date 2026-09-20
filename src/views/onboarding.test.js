import { describe, it, expect, beforeEach } from 'vitest'
import { renderOnboarding, initOnboarding } from './onboarding'

const setup = () => {
  document.body.innerHTML = renderOnboarding()
  initOnboarding()
}

beforeEach(() => { localStorage.clear(); document.body.innerHTML = '' })

describe('onboarding range selection', () => {
  it('klik kartu umur menambah is-selected, kartu lain dihapus', () => {
    setup()
    const buttons = [...document.querySelectorAll('[data-bucket]')]
    expect(buttons.length).toBe(4)
    buttons[1].click()
    expect(buttons[1].classList.contains('is-selected')).toBe(true)
    expect(buttons[0].classList.contains('is-selected')).toBe(false)
    buttons[2].click()
    expect(buttons[2].classList.contains('is-selected')).toBe(true)
    expect(buttons[1].classList.contains('is-selected')).toBe(false)
  })
  it('submit tanpa nama/umur menampilkan pesan error', () => {
    setup()
    document.getElementById('onboard-form').dispatchEvent(new Event('submit', { cancelable: true }))
    const err = document.getElementById('onboard-error')
    expect(err.classList.contains('hidden')).toBe(false)
    expect(err.textContent).toContain('Lengkap nama')
  })
})