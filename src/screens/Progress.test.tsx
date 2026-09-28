import { describe, it, expect, beforeEach, vi } from 'vitest'
import { act } from 'react'
import { Progress } from './Progress'
import { addChild, storeReady, resetStore, addPlayRecord } from '../store/store'
import { clickOn, renderScreen } from '../test/render'

beforeEach(async () => {
  document.body.innerHTML = ''
  sessionStorage.clear()
  await storeReady
  await resetStore()
  addChild({ name: 'Raka', bucket: '12-18' })
})

describe('Progress screen', () => {
  it('hanya mencentang hari saat aktivitas dimainkan, hari lain tetap titik', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-09-22T10:00:00.000Z'))

    addPlayRecord('masuk-keluar')

    const host = renderScreen(<Progress />)

    expect(host.textContent).toContain('1x bermain')
    expect(host.textContent).toContain('1 dari 5 aktivitas selesai')

    const dayCols = [...host.querySelectorAll('.flex.flex-col.items-center.gap-1\\.5')]
    expect(dayCols).toHaveLength(7)

    const senCol = dayCols.find((col) => col.textContent?.includes('Sen'))
    const selCol = dayCols.find((col) => col.textContent?.includes('Sel'))
    const rabCol = dayCols.find((col) => col.textContent?.includes('Rab'))

    expect(senCol?.textContent).toContain('•')
    expect(senCol?.textContent).not.toContain('✓')

    expect(selCol?.textContent).toContain('✓')

    expect(rabCol?.textContent).toContain('•')
    expect(rabCol?.textContent).not.toContain('✓')

    vi.useRealTimers()
  })

  it('mencatat total aktivitas bermain dengan benar jika bermain lebih dari 1x dalam sehari', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-09-22T10:00:00.000Z'))

    addPlayRecord('masuk-keluar')
    addPlayRecord('tepuk-tangan')

    const host = renderScreen(<Progress />)

    expect(host.textContent).toContain('2x bermain')
    expect(host.textContent).toContain('2 dari 5 aktivitas selesai')

    const dayCols = [...host.querySelectorAll('.flex.flex-col.items-center.gap-1\\.5')]
    const selCol = dayCols.find((col) => col.textContent?.includes('Sel'))
    expect(selCol?.textContent).toContain('✓')

    vi.useRealTimers()
  })

  it('memperbarui tampilan secara reaktif saat addPlayRecord dipanggil', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-09-22T10:00:00.000Z'))

    const host = renderScreen(<Progress />)
    expect(host.textContent).toContain('0x bermain')
    expect(host.textContent).toContain('0 dari 5 aktivitas selesai')

    act(() => {
      addPlayRecord('masuk-keluar')
    })
    expect(host.textContent).toContain('1x bermain')
    expect(host.textContent).toContain('1 dari 5 aktivitas selesai')

    vi.useRealTimers()
  })

  it('memiliki 2 tab aktivitas dan perkembangan dengan strip tanggal', () => {
    const host = renderScreen(<Progress />)
    expect(host.querySelector('[data-testid="tab-aktivitas"]')).not.toBeNull()
    expect(host.querySelector('[data-testid="tab-perkembangan"]')).not.toBeNull()
    expect(host.querySelector('[data-testid="journal-date-strip"]')).not.toBeNull()
  })

  it('tab perkembangan menampilkan taman bermain', () => {
    const host = renderScreen(<Progress />)
    clickOn(host.querySelector('[data-testid="tab-perkembangan"]')!)
    expect(host.textContent).toContain('Taman Bermain')
  })
})
