import { describe, it, expect, beforeEach } from 'vitest'
import { renderActivity, initActivity } from './activity'

beforeEach(() => localStorage.clear())

const mount = (id) => {
  localStorage.setItem('hima:child', JSON.stringify({ name: 'Raka', bucket: '12-18' }))
  location.hash = `#/activity/${id}`
  document.body.innerHTML = renderActivity(id)
  initActivity()
}

describe('panel respons aktivitas', () => {
  it('render menyertakan panel respons (tersembunyi)', () => {
    localStorage.setItem('hima:child', JSON.stringify({ name: 'Raka', bucket: '12-18' }))
    const html = renderActivity('masuk-keluar')
    expect(html).toContain('Selesai bermain')
    expect(html).toContain('Simpan catatan')
    expect(html).toContain('Lewati catatan')
    expect(html).toContain('Sangat tertarik')
    expect(html).toContain('Tertawa/antusias')
  })

  it('klik Selesai menampilkan panel respons', () => {
    mount('masuk-keluar')
    const panel = document.getElementById('response-panel')
    expect(panel.classList.contains('hidden')).toBe(true)
    document.getElementById('done-btn').click()
    expect(panel.classList.contains('hidden')).toBe(false)
  })

  it('Simpan mencatat mood + behaviors ke history', () => {
    mount('masuk-keluar')
    document.getElementById('done-btn').click()
    document.querySelector('[data-mood="tertarik"]').click()
    document.querySelector('[data-behavior="meniru"]').click()
    document.querySelector('[data-behavior="tertawa"]').click()
    document.getElementById('save-response').click()
    const record = JSON.parse(localStorage.getItem('hima:history'))[0]
    expect(record.activityId).toBe('masuk-keluar')
    expect(record.mood).toBe('tertarik')
    expect(record.behaviors).toEqual(['meniru', 'tertawa'])
    expect(localStorage.getItem('hima:lastPlayed')).toBe('masuk-keluar')
  })

  it('Lewati mencatat tanpa respons', () => {
    mount('masuk-keluar')
    document.getElementById('done-btn').click()
    document.getElementById('skip-response').click()
    const record = JSON.parse(localStorage.getItem('hima:history'))[0]
    expect(record.activityId).toBe('masuk-keluar')
    expect(record.mood).toBeUndefined()
    expect(record.behaviors).toBeUndefined()
  })
})