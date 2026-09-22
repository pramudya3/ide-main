import { describe, it, expect, vi } from 'vitest'
import { InstallModal, isIosDevice, isStandalone } from './InstallModal'
import { clickOn, renderScreen } from '../test/render'

describe('InstallModal', () => {
  it('tidak merender apapun jika open bernilai false', () => {
    const host = renderScreen(<InstallModal open={false} onClose={() => {}} />)
    expect(host.textContent).toBe('')
  })

  it('merender panduan pasang aplikasi saat open bernilai true', () => {
    const onClose = vi.fn()
    const host = renderScreen(<InstallModal open={true} onClose={onClose} />)
    expect(host.textContent).toContain('Pasang di Layar Utama HP')
    expect(host.textContent).toContain('Buka cepat tanpa buka browser')

    const closeBtn = host.querySelector('button')
    expect(closeBtn).not.toBeNull()
    clickOn(closeBtn!)
    expect(onClose).toHaveBeenCalled()
  })

  it('fungsi utilitas isStandalone dan isIosDevice mengembalikan boolean', () => {
    expect(typeof isStandalone()).toBe('boolean')
    expect(typeof isIosDevice()).toBe('boolean')
  })
})
