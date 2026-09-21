import { describe, it, expect, vi } from 'vitest'
import { renderScreen, changeSelect } from '../test/render'
import { DatePicker } from './DatePicker'

describe('DatePicker', () => {
  it('merender pilihan hari, bulan, dan tahun', () => {
    const fn = vi.fn()
    const host = renderScreen(
      <DatePicker id="child-birthdate" value="2025-06-15" onChange={fn} min="2024-01-01" max="2026-12-31" />
    )

    const daySelect = host.querySelector('#child-birthdate-day') as HTMLSelectElement
    const monthSelect = host.querySelector('#child-birthdate-month') as HTMLSelectElement
    const yearSelect = host.querySelector('#child-birthdate-year') as HTMLSelectElement

    expect(daySelect.value).toBe('15')
    expect(monthSelect.value).toBe('6')
    expect(yearSelect.value).toBe('2025')
  })

  it('memanggil onChange ketika tanggal/bulan/tahun diubah', () => {
    const fn = vi.fn()
    const host = renderScreen(
      <DatePicker id="child-birthdate" value="2025-06-15" onChange={fn} min="2024-01-01" max="2026-12-31" />
    )

    const daySelect = host.querySelector('#child-birthdate-day') as HTMLSelectElement
    changeSelect(daySelect, '20')
    expect(fn).toHaveBeenCalledWith('2025-06-20')

    const monthSelect = host.querySelector('#child-birthdate-month') as HTMLSelectElement
    changeSelect(monthSelect, '8')
    expect(fn).toHaveBeenCalledWith('2025-08-20')
  })

  it('menyimpan pilihan sebagian dan memanggil onChange setelah ketiga field dipilih', () => {
    const fn = vi.fn()
    const host = renderScreen(
      <DatePicker id="child-birthdate" value="" onChange={fn} min="2024-01-01" max="2026-12-31" />
    )

    const daySelect = host.querySelector('#child-birthdate-day') as HTMLSelectElement
    const monthSelect = host.querySelector('#child-birthdate-month') as HTMLSelectElement
    const yearSelect = host.querySelector('#child-birthdate-year') as HTMLSelectElement

    // Pilih hari terlebih dahulu dari keadaan kosong
    changeSelect(daySelect, '12')
    expect(daySelect.value).toBe('12')
    expect(fn).not.toHaveBeenCalled()

    // Pilih bulan
    changeSelect(monthSelect, '5')
    expect(monthSelect.value).toBe('5')
    expect(fn).not.toHaveBeenCalled()

    // Pilih tahun, sekarang lengkap
    changeSelect(yearSelect, '2025')
    expect(yearSelect.value).toBe('2025')
    expect(fn).toHaveBeenCalledWith('2025-05-12')
  })
})
