import { describe, it, expect, beforeEach } from 'vitest'
import {
  getChild, getChildren, getActiveChildren, getActiveIds, setActiveIds, toggleActiveId,
  addChild, removeChild, updateChild, addPlayRecord, getHistory, getLastPlayedId, setLastPlayedId,
  getPlayedIdsLast7Days, getMonthlyPlayRecords,
  getDailyOffers, pushDailyOffer, exportBackupJSON, importBackupJSON,
  getTodayPrefs, setTodayPrefs, initStore, resetStore,
  getIsPro, setProStatus, replaceLocalFromCloud, isoToday,
  getConsent, setConsent
} from './store'

const ISO = (d: Date): string => d.toISOString().slice(0, 10)

beforeEach(async () => {
  await resetStore()
})

describe('children', () => {
  it('tambah anak pertama langsung aktif', () => {
    const c = addChild({ name: 'Raka', bucket: '12-18' })
    expect(c.id).toBeTruthy()
    expect(getChildren()).toHaveLength(1)
    expect(getActiveIds()).toEqual([c.id])
    expect(getChild()).toEqual(c)
  })
  it('tambah anak kedua tidak mengubah yang aktif', () => {
    const a = addChild({ name: 'Raka', bucket: '12-18' })
    const b = addChild({ name: 'Dinda', bucket: '6-9' })
    expect(getChildren()).toHaveLength(2)
    expect(getActiveIds()).toEqual([a.id])
    expect(getActiveChildren()).toEqual([a])
    expect(b.id).not.toBe(a.id)
  })
  it('getChild null bila kosong', () => {
    expect(getChild()).toBeNull()
  })
  it('toggle menambah dan melepas anak', () => {
    const a = addChild({ name: 'Raka', bucket: '12-18' })
    const b = addChild({ name: 'Dinda', bucket: '6-9' })
    toggleActiveId(b.id)
    expect(getActiveIds()).toEqual([a.id, b.id])
    toggleActiveId(a.id)
    expect(getActiveIds()).toEqual([b.id])
  })
  it('anak terakhir yang aktif tidak bisa dilepas', () => {
    const a = addChild({ name: 'Raka', bucket: '12-18' })
    toggleActiveId(a.id)
    expect(getActiveIds()).toEqual([a.id])
  })
  it('setActiveIds menolak daftar kosong dan id tak dikenal', () => {
    const a = addChild({ name: 'Raka', bucket: '12-18' })
    setActiveIds([])
    expect(getActiveIds()).toEqual([a.id])
    setActiveIds(['ghost'])
    expect(getActiveIds()).toEqual([a.id])
  })
  it('hapus anak ikut menghapus catatannya', () => {    const a = addChild({ name: 'Raka', bucket: '12-18' })
    const b = addChild({ name: 'Dinda', bucket: '6-9' })
    setActiveIds([a.id, b.id])
    addPlayRecord('masuk-keluar')
    expect(getHistory()).toHaveLength(2)
    removeChild(a.id)
    expect(getChildren()).toHaveLength(1)
    expect(getHistory()).toHaveLength(1)
    expect(getHistory()[0].childId).toBe(b.id)
    expect(getActiveIds()).toEqual([b.id])
  })
  it('updateChild mengubah bawaan anak', () => {
    const a = addChild({ name: 'Raka', bucket: '12-18' })
    updateChild(a.id, { defaultDuration: '10', items: ['bola', 'kardus'] })
    expect(getChildren()[0]).toMatchObject({ defaultDuration: '10', items: ['bola', 'kardus'] })
    updateChild(a.id, { defaultDuration: undefined })
    expect(getChildren()[0].defaultDuration).toBeUndefined()
    updateChild('ghost', { defaultDuration: '5' })
    expect(getChildren()).toHaveLength(1)
  })
  it('addChild menyimpan bawaan awal', () => {
    const c = addChild({ name: 'Raka', bucket: '12-18', defaultDuration: '15', items: ['none'] })
    expect(getChildren()[0]).toMatchObject({ id: c.id, defaultDuration: '15', items: ['none'] })
  })
})

describe('play history', () => {
  it('addPlayRecord menyimpan dengan tanggal hari ini', () => {
    const a = addChild({ name: 'Raka', bucket: '12-18' })
    addPlayRecord('masuk-keluar')
    const h = getHistory()
    expect(h.length).toBe(1)
    expect(h[0].activityId).toBe('masuk-keluar')
    expect(h[0].childId).toBe(a.id)
    expect(h[0].date).toBe(ISO(new Date()))
  })

  it('mode bersama mencatat ke semua anak yang ikut', () => {
    const a = addChild({ name: 'Raka', bucket: '12-18' })
    const b = addChild({ name: 'Dinda', bucket: '6-9' })
    setActiveIds([a.id, b.id])
    addPlayRecord('masuk-keluar', { mood: 'tertarik' })
    const h = getHistory()
    expect(h.length).toBe(2)
    expect(h.map((r) => r.childId).sort()).toEqual([a.id, b.id].sort())
    expect(h.every((r) => r.mood === 'tertarik')).toBe(true)
  })

  it('cap 400 entri (drop tertua)', () => {
    addChild({ name: 'Raka', bucket: '12-18' })
    for (let i = 0; i < 405; i++) addPlayRecord('a')
    expect(getHistory().length).toBe(400)
  })

  it('addPlayRecord menyimpan respons (mood + behaviors)', () => {
    addChild({ name: 'Raka', bucket: '12-18' })
    addPlayRecord('masuk-keluar', { mood: 'tertarik', behaviors: ['meniru', 'tertawa'] })
    expect(getHistory()[0].mood).toBe('tertarik')
    expect(getHistory()[0].behaviors).toEqual(['meniru', 'tertawa'])
  })

  it('getMonthlyPlayRecords bisa difilter per anak', () => {
    const a = addChild({ name: 'Raka', bucket: '12-18' })
    const b = addChild({ name: 'Dinda', bucket: '6-9' })
    setActiveIds([a.id, b.id])
    addPlayRecord('masuk-keluar')
    const thisMonth = ISO(new Date()).slice(0, 7)
    expect(getMonthlyPlayRecords(`${thisMonth}-20`, [a.id]).length).toBe(1)
    expect(getMonthlyPlayRecords(`${thisMonth}-20`, [b.id]).length).toBe(1)
    const wrongMonth = thisMonth === '2026-01' ? '2026-02' : '2026-01'
    expect(getMonthlyPlayRecords(`${wrongMonth}-01`)).toEqual([])
  })

  it('getPlayedIdsLast7Days bisa difilter per anak', () => {
    const a = addChild({ name: 'Raka', bucket: '12-18' })
    const b = addChild({ name: 'Dinda', bucket: '6-9' })
    addPlayRecord('masuk-keluar')
    const iso = ISO(new Date())
    expect(getPlayedIdsLast7Days(iso, [a.id]).has('masuk-keluar')).toBe(true)
    expect(getPlayedIdsLast7Days(iso, [b.id]).has('masuk-keluar')).toBe(false)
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
  it('backup v2 bisa diimport kembali', async () => {
    const a = addChild({ name: 'Raka', bucket: '12-18' })
    addChild({ name: 'Dinda', bucket: '6-9' })
    setActiveIds(getChildren().map((c) => c.id))
    addPlayRecord('masuk-keluar')
    const json = exportBackupJSON()
    expect(JSON.parse(json).version).toBe(2)
    await resetStore()
    const res = importBackupJSON(json)
    expect(res.ok).toBe(true)
    expect(getChildren()).toHaveLength(2)
    expect(getActiveIds()).toEqual([a.id, getChildren()[1].id])
    expect(getHistory().length).toBe(2)
  })
  it('backup v1 lama tetap bisa diimport', () => {
    const v1 = JSON.stringify({ version: 1, child: { name: 'Raka', bucket: '12-18' }, history: [{ date: '2026-01-10', activityId: 'x' }] })
    const res = importBackupJSON(v1)
    expect(res.ok).toBe(true)
    expect(getChildren()).toHaveLength(1)
    expect(getChild()!.name).toBe('Raka')
    expect(getHistory()[0].childId).toBe(getChildren()[0].id)
  })
  it('menolak JSON rusak tanpa menimpa data', () => {
    addChild({ name: 'Lama', bucket: '12-18' })
    const res = importBackupJSON('{rusak')
    expect(res.ok).toBe(false)
    expect(getChild()!.name).toBe('Lama')
  })
  it('menolak backup dengan bucket tidak valid', () => {
    const res = importBackupJSON(JSON.stringify({ version: 1, child: { name: 'X', birthDate: '2025-01-15' }, history: [] }))
    expect(res.ok).toBe(false)
  })
})

describe('migrasi localStorage', () => {
  it('profil tunggal lama menjadi satu anak', async () => {
    localStorage.setItem('hima:child', JSON.stringify({ name: 'Lama', bucket: '6-9' }))
    localStorage.setItem('hima:history', JSON.stringify([{ date: '2026-01-10', activityId: 'x' }]))
    await initStore()
    expect(getChildren()).toHaveLength(1)
    expect(getChild()).toEqual({ id: getChildren()[0].id, name: 'Lama', bucket: '6-9' })
    expect(getHistory()).toEqual([{ date: '2026-01-10', activityId: 'x', childId: getChildren()[0].id }])
  })
  it('idempoten: init kedua tidak menduplikasi', async () => {
    localStorage.setItem('hima:child', JSON.stringify({ name: 'Lama', bucket: '6-9' }))
    await initStore()
    await initStore()
    expect(getChildren()).toHaveLength(1)
  })
  it('data store menang atas localStorage lama', async () => {
    const a = addChild({ name: 'Baru', bucket: '12-18' })
    localStorage.setItem('hima:child', JSON.stringify({ name: 'Lama', bucket: '6-9' }))
    await initStore()
    expect(getChildren()).toEqual([a])
  })
})

describe('pro status', () => {
  it('bawaan isPro false', () => {
    expect(getIsPro()).toBe(false)
  })

  it('setProStatus memperbarui status', () => {
    setProStatus(true)
    expect(getIsPro()).toBe(true)
  })

  it('exportBackupJSON dan importBackupJSON mempertahankan status pro', () => {
    setProStatus(true)
    addChild({ name: 'Raka', bucket: '12-18' })
    const backup = exportBackupJSON()
    expect(backup).not.toContain('MAIN-')

    setProStatus(false)
    expect(getIsPro()).toBe(false)

    const res = importBackupJSON(backup)
    expect(res.ok).toBe(true)
    expect(getIsPro()).toBe(true)
  })
})

describe('resetStore', () => {
  it('ikut membersihkan sessionStorage', async () => {
    sessionStorage.setItem('pick_next_play_idea', 'true')
    await resetStore()
    expect(sessionStorage.getItem('pick_next_play_idea')).toBeNull()
  })
})

describe('replaceLocalFromCloud', () => {
  it('mengganti total data lokal dengan data cloud', () => {
    addChild({ name: 'Lokal', bucket: '6-9' })
    addPlayRecord('main-tepuk')
    setLastPlayedId('main-tepuk')
    pushDailyOffer(isoToday(), 'main-tepuk')
    setProStatus(false)
    replaceLocalFromCloud({
      children: [{ id: 'c1', name: 'Awan', bucket: '18-24' }],
      history: [{ date: isoToday(), activityId: 'bola-masuk-keranjang', childId: 'c1' }],
      isPro: true
    })
    expect(getChildren()).toEqual([{ id: 'c1', name: 'Awan', bucket: '18-24' }])
    expect(getActiveIds()).toEqual(['c1'])
    expect(getHistory()).toHaveLength(1)
    expect(getHistory()[0].activityId).toBe('bola-masuk-keranjang')
    expect(getIsPro()).toBe(true)
    expect(getLastPlayedId()).toBeNull()
    expect(getDailyOffers(isoToday())).toEqual([])
  })

  it('tidak downgrade Pro lokal saat cloud tidak Pro', () => {
    setProStatus(true)
    replaceLocalFromCloud({ children: [], history: [], isPro: false })
    expect(getIsPro()).toBe(true)
  })

  it('membersihkan sessionStorage pra-login', () => {
    sessionStorage.setItem('pick_next_play_idea', 'true')
    replaceLocalFromCloud({ children: [], history: [] })
    expect(sessionStorage.getItem('pick_next_play_idea')).toBeNull()
  })
})

describe('consent', () => {
  it('null sebelum setuju, terisi setelah setConsent', () => {
    expect(getConsent()).toBeNull()
    setConsent()
    expect(getConsent()).toMatchObject({ v: 1 })
    expect(typeof getConsent()?.at).toBe('string')
  })

  it('resetStore menghapus persetujuan', async () => {
    setConsent()
    await resetStore()
    expect(getConsent()).toBeNull()
  })
})
