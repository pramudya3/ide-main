import { describe, it, expect, beforeEach } from 'vitest'
import {
  getChild, setChild, addPlayRecord, getHistory, getPlayedIdsLast7Days,
  getPlayCountThisMonth, getDailyOffers, pushDailyOffer, exportBackupJSON, importBackupJSON,
  getTodayPrefs, setTodayPrefs
} from './storage'

const ISO = (d) => d.toISOString().slice(0, 10)

describe('child profile', () => {
  it('set & get child', () => {
    setChild({ name: 'Raka', bucket: '12-18' })
    expect(getChild()).toEqual({ name: 'Raka', bucket: '12-18' })
  })
  it('getChild null bila kosong', () => {
    expect(getChild()).toBeNull()
  })
})

describe('play history', () => {
  it('addPlayRecord menyimpan dengan tanggal hari ini', () => {
    addPlayRecord('masuk-keluar')
    const h = getHistory()
    expect(h.length).toBe(1)
    expect(h[0].activityId).toBe('masuk-keluar')
    expect(h[0].date).toBe(ISO(new Date()))
  })

  it('cap 400 entri (drop tertua)', () => {
    for (let i = 0; i < 405; i++) addPlayRecord('a')
    expect(getHistory().length).toBe(400)
  })
})

describe('daily offers', () => {
  it('push & get per hari', () => {
    const today = ISO(new Date())
    pushDailyOffer(today, 'a')
    pushDailyOffer(today, 'b')
    expect(getDailyOffers(today)).toEqual(['a', 'b'])
  })
  it('terpisah per tanggal', () => {
    pushDailyOffer('2026-01-01', 'a')
    expect(getDailyOffers('2026-01-02')).toEqual([])
  })
})

describe('today prefs', () => {
  it('set & get per tanggal', () => {
    const p = { mood: 'ceria', duration: '10', location: 'dalam', preference: 'aktif' }
    setTodayPrefs('2026-01-15', p)
    expect(getTodayPrefs('2026-01-15')).toEqual(p)
  })
  it('kosong bila belum di-set / tanggal beda', () => {
    setTodayPrefs('2026-01-15', { mood: 'ceria' })
    expect(getTodayPrefs('2026-01-16')).toBeNull()
  })
  it('setTodayPrefs null menghapus', () => {
    setTodayPrefs('2026-01-15', { mood: 'ceria' })
    setTodayPrefs('2026-01-15', null)
    expect(getTodayPrefs('2026-01-15')).toBeNull()
  })
})

describe('export/import', () => {
  it('menghasilkan JSON yang bisa diimport kembali', () => {
    setChild({ name: 'Raka', bucket: '12-18' })
    addPlayRecord('masuk-keluar')
    const json = exportBackupJSON()
    localStorage.clear()
    const res = importBackupJSON(json)
    expect(res.ok).toBe(true)
    expect(getChild()).toEqual({ name: 'Raka', bucket: '12-18' })
    expect(getHistory().length).toBe(1)
  })
  it('menolak JSON rusak tanpa menimpa data', () => {
    setChild({ name: 'Lama', bucket: '12-18' })
    const res = importBackupJSON('{rusak')
    expect(res.ok).toBe(false)
    expect(getChild().name).toBe('Lama')
  })
  it('menolak backup dengan bucket tidak valid', () => {
    const res = importBackupJSON(JSON.stringify({ version: 1, child: { name: 'X', birthDate: '2025-01-15' }, history: [] }))
    expect(res.ok).toBe(false)
  })
})