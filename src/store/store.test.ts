import { describe, it, expect, beforeEach, vi } from 'vitest'
import {
  getChild, getChildren, getActiveChildren, getActiveIds, setActiveIds, toggleActiveId,
  addChild, removeChild, updateChild, addPlayRecord, updatePlayRecordFeedback, getHistory, getLastPlayedId, setLastPlayedId,
  getPlayedIdsLast7Days, getMonthlyPlayRecords, getWeekDays, getWeeklyPlayRecords,
  getPlayRecordsByDate, getPlayedActivityIdsByDate, getPlayedDatesInRange,
  getDayPhoto, setDayPhoto, deleteDayPhoto,
  getMilestoneChecks, setMilestoneCheck,
  getJournalNotes, addJournalNote, deleteJournalNote,
  getDailyOffers, pushDailyOffer,
  getTodayPrefs, setTodayPrefs, initStore, resetStore,
  getIsPro, setProStatus, replaceLocalFromCloud, isoToday,
  getConsent, setConsent,
  acknowledgeSyncOperation, flushStore, getLocalDataAvailable, getOutbox, getOutboxCount,
  getTombstones, getWorkspaceId, importLocalData, setWorkspace, LOCAL_WORKSPACE
} from './store'
import { localIso } from '../lib/child'
import { PRIVACY_VERSION } from '../data/legal'

const ISO = (d: Date): string => localIso(d)

beforeEach(async () => {
  await resetStore()
})

describe('tanggal lokal', () => {
  it('isoToday memakai tanggal lokal, bukan UTC', () => {
    vi.useFakeTimers()
    try {
      for (const utc of [
        '2026-09-29T17:00:00.000Z',
        '2026-09-29T17:30:00.000Z',
        '2026-09-29T23:59:59.999Z',
        '2026-12-31T17:00:00.000Z',
        '2026-01-01T17:00:00.000Z'
      ]) {
        vi.setSystemTime(new Date(utc))
        const d = new Date()
        expect(isoToday()).toBe(localIso(d))
        expect(isoToday()).not.toBe(d.toISOString().slice(0, 10))
      }
    } finally {
      vi.useRealTimers()
    }
  })

  it('sepanjang WIB jam 00-06 tanggal sudah berganti, bukan masih kemarin', () => {
    vi.useFakeTimers()
    try {
      // 2026-09-30 01:00 WIB = 2026-09-29 18:00 UTC
      vi.setSystemTime(new Date('2026-09-29T18:00:00.000Z'))
      const hariIni = new Date()
      const offsetMenit = -hariIni.getTimezoneOffset()
      const jamLokal = Math.floor((hariIni.getUTCHours() * 60 + hariIni.getUTCMinutes() + offsetMenit) / 60) % 24
      if (jamLokal >= 0 && jamLokal < 7) {
        expect(isoToday()).not.toBe('2026-09-29')
        expect(isoToday()).toBe('2026-09-30')
      }
    } finally {
      vi.useRealTimers()
    }
  })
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
    updateChild(a.id, { name: 'Raka Junior', bucket: '18-24', birthDate: '2024-08-01' })
    expect(getChildren()[0].name).toBe('Raka Junior')
    expect(getChildren()[0].bucket).toBe('18-24')
    expect(getChildren()[0].birthDate).toBe('2024-08-01')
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

  it('menyimpan seluruh riwayat tanpa dropping oldest', () => {
    addChild({ name: 'Raka', bucket: '12-18' })
    for (let index = 0; index < 405; index += 1) addPlayRecord('a')
    expect(getHistory()).toHaveLength(405)
    expect(new Set(getHistory().map((record) => record.id)).size).toBe(405)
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

  it('getWeekDays mengembalikan 7 hari dari Senin sampai Minggu', () => {
    const week = getWeekDays('2026-09-22')
    expect(week).toHaveLength(7)
    expect(week[0]).toEqual({ dayName: 'Sen', iso: '2026-09-21' })
    expect(week[1]).toEqual({ dayName: 'Sel', iso: '2026-09-22' })
    expect(week[6]).toEqual({ dayName: 'Min', iso: '2026-09-27' })
  })

  it('getWeeklyPlayRecords memfilter riwayat dalam minggu berjalan', () => {
    const a = addChild({ name: 'Raka', bucket: '12-18' })
    addPlayRecord('masuk-keluar')
    const iso = ISO(new Date())
    expect(getWeeklyPlayRecords(iso, [a.id])).toHaveLength(1)
    expect(getWeeklyPlayRecords('2025-01-01', [a.id])).toHaveLength(0)
  })

  it('getPlayRecordsByDate mengembalikan catatan per tanggal', () => {
    const c = addChild({ name: 'Raka', bucket: '9-12' })
    addPlayRecord('masuk-keluar')
    addPlayRecord('masuk-keluar')
    const today = isoToday()
    expect(getPlayRecordsByDate(today, [c.id]).map((r) => r.activityId)).toContain('masuk-keluar')
    expect(getPlayedActivityIdsByDate(today, [c.id]).has('masuk-keluar')).toBe(true)
    expect(getPlayRecordsByDate('2000-01-01', [c.id])).toHaveLength(0)
    expect(getPlayedActivityIdsByDate('2000-01-01', [c.id]).size).toBe(0)
  })

  it('addPlayRecord menyimpan catatan dan sumber manual', () => {
    const c = addChild({ name: 'Raka', bucket: '9-12' })
    addPlayRecord('masuk-keluar', { note: 'Berhasil 3 kali' })
    addPlayRecord('manual:belajar-membaca-buku', { source: 'manual', category: 'belajar', title: 'Membaca buku', note: 'Buku: Aku Sayang Allah' }, [c.id])
    const h = getHistory()
    expect(h.find((r) => r.activityId === 'masuk-keluar')?.note).toBe('Berhasil 3 kali')
    const manual = h.find((r) => r.activityId === 'manual:belajar-membaca-buku')
    expect(manual?.source).toBe('manual')
    expect(manual?.category).toBe('belajar')
    expect(manual?.title).toBe('Membaca buku')
  })

  it('updatePlayRecordFeedback menyimpan catatan', () => {
    addChild({ name: 'Raka', bucket: '9-12' })
    addPlayRecord('masuk-keluar')
    updatePlayRecordFeedback('masuk-keluar', { note: '  Berhasil 3 kali  ' })
    expect(getHistory()[0].note).toBe('Berhasil 3 kali')
  })

  it('getPlayedDatesInRange mengembalikan tanggal main dalam rentang', () => {
    const c = addChild({ name: 'Raka', bucket: '9-12' })
    addPlayRecord('masuk-keluar')
    const today = isoToday()
    expect(getPlayedDatesInRange('2000-01-01', today, [c.id]).has(today)).toBe(true)
    expect(getPlayedDatesInRange('2000-01-01', '2000-01-02', [c.id]).size).toBe(0)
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

describe('migrasi localStorage', () => {
  it('profil tunggal lama menjadi satu anak', async () => {
    localStorage.setItem('hima:child', JSON.stringify({ name: 'Lama', bucket: '6-9' }))
    localStorage.setItem('hima:history', JSON.stringify([{ date: '2026-01-10', activityId: 'x' }]))
    await initStore()
    expect(getChildren()).toHaveLength(1)
     expect(getChild()).toMatchObject({ id: getChildren()[0].id, name: 'Lama', bucket: '6-9' })
     expect(getHistory()).toHaveLength(1)
     expect(getHistory()[0]).toMatchObject({ date: '2026-01-10', activityId: 'x', childId: getChildren()[0].id })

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
     expect(getChildren()).toHaveLength(1)
     expect(getChildren()[0]).toMatchObject(a)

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
})

describe('resetStore', () => {
  it('ikut membersihkan sessionStorage', async () => {
    sessionStorage.setItem('pick_next_play_idea', 'true')
    await resetStore()
    expect(sessionStorage.getItem('pick_next_play_idea')).toBeNull()
  })
})

describe('replaceLocalFromCloud', () => {
  it('menggabung anak cloud tanpa menghapus anak lokal', () => {
    const lokal = addChild({ name: 'Lokal', bucket: '6-9' })
    addPlayRecord('main-tepuk')
    setLastPlayedId('main-tepuk')
    pushDailyOffer(isoToday(), 'main-tepuk')
    setProStatus(false)
    replaceLocalFromCloud({
      children: [{ id: 'c1', name: 'Awan', bucket: '18-24' }],
      history: [{ date: isoToday(), activityId: 'bola-masuk-keranjang', childId: 'c1' }],
      isPro: true
    })
    expect(getChildren()).toEqual([lokal, { id: 'c1', name: 'Awan', bucket: '18-24' }])
    expect(getActiveIds()).toEqual([lokal.id])
    expect(getHistory()).toHaveLength(2)
    expect(getIsPro()).toBe(true)
    expect(getLastPlayedId()).toBe('main-tepuk')
    expect(getDailyOffers(isoToday())).toEqual(['main-tepuk'])
  })

  it('cloud kosong tidak menghapus data lokal', () => {
    const lokal = addChild({ name: 'Lokal', bucket: '6-9' })
    addPlayRecord('main-tepuk')
    replaceLocalFromCloud({ children: [], history: [], isPro: false })
    expect(getChildren()).toEqual([lokal])
    expect(getHistory()).toHaveLength(1)
  })

  it('konflik id dimenangkan data lokal, riwayat ganda tidak diduplikasi', () => {
    const lokal = addChild({ name: 'Lokal', bucket: '6-9' })
    addPlayRecord('main-tepuk')
    replaceLocalFromCloud({
      children: [{ id: lokal.id, name: 'Awan', bucket: '18-24' }],
      history: [{ date: isoToday(), activityId: 'main-tepuk', childId: lokal.id }]
    })
    expect(getChildren()).toEqual([lokal])
    expect(getHistory()).toHaveLength(1)
  })

  it('tidak downgrade Pro lokal saat cloud tidak Pro', () => {
    setProStatus(true)
    replaceLocalFromCloud({ children: [], history: [], isPro: false })
    expect(getIsPro()).toBe(true)
  })

  it('mempertahankan penanda sesi saat merge cloud', () => {
    sessionStorage.setItem('pick_next_play_idea', 'true')
    replaceLocalFromCloud({ children: [], history: [] })
    expect(sessionStorage.getItem('pick_next_play_idea')).toBe('true')
  })
})

describe('offline queue dan workspace', () => {
  it('menyimpan operasi durable dan menghapus hanya operasi yang sudah dikonfirmasi', async () => {
    addChild({ name: 'Raka', bucket: '12-18' })
    addPlayRecord('main-tepuk')
    const operations = getOutbox()
    expect(operations.some((operation) => operation.type === 'upsert-child')).toBe(true)
    expect(operations.some((operation) => operation.type === 'append-history')).toBe(true)
    acknowledgeSyncOperation(operations[0].id)
    expect(getOutboxCount()).toBe(operations.length - 1)
    await flushStore()
    await initStore()
    expect(getOutboxCount()).toBe(operations.length - 1)
  })

  it('memilih data anak terbaru dan menerapkan tombstone', () => {
    const child = addChild({ name: 'Lama', bucket: '12-18' })
    replaceLocalFromCloud({
      children: [{ ...child, name: 'Cloud terbaru', updatedAt: '2999-01-01T00:00:00.000Z' }]
    })
    expect(getChildren()[0].name).toBe('Cloud terbaru')
    replaceLocalFromCloud({ tombstones: [{ id: child.id, deletedAt: '3000-01-01T00:00:00.000Z' }] })
    expect(getChildren()).toHaveLength(0)
    expect(getTombstones()).toHaveLength(1)
  })

  it('tidak membangkitkan anak yang sudah dihapus lokal', () => {
    const child = addChild({ name: 'Lama', bucket: '12-18' })
    removeChild(child.id)
    replaceLocalFromCloud({
      children: [{ ...child, name: 'Cloud lama', updatedAt: '2000-01-01T00:00:00.000Z' }]
    })
    expect(getChildren()).toHaveLength(0)
  })

  it('menjaga dua permainan sah dengan ID event berbeda', () => {
    addChild({ name: 'Raka', bucket: '12-18' })
    addPlayRecord('main-tepuk')
    addPlayRecord('main-tepuk')
    expect(getHistory()).toHaveLength(2)
    expect(getHistory()[0].id).not.toBe(getHistory()[1].id)
  })

  it('memulihkan lastPlayedId dan mengisolakan workspace akun', async () => {
    addChild({ name: 'Lokal', bucket: '6-9' })
    setLastPlayedId('main-tepuk')
    await flushStore()
    await initStore()
    expect(getLastPlayedId()).toBe('main-tepuk')

    await setWorkspace('user-a')
    expect(getChildren()).toHaveLength(0)
    expect(await getLocalDataAvailable()).toBe(true)
    expect(await importLocalData()).toBe(true)
    expect(getChildren()[0].name).toBe('Lokal')
    expect(getOutboxCount()).toBeGreaterThan(0)
    await setWorkspace(LOCAL_WORKSPACE)
    expect(getChildren()).toHaveLength(0)
  })

  it('mengimpor data lokal saat startup masih berada di workspace lokal', async () => {
    addChild({ name: 'Lokal', bucket: '6-9' })
    addPlayRecord('main-tepuk')
    await flushStore()

    expect(await importLocalData('user-a')).toBe(true)
    expect(getChildren()[0].name).toBe('Lokal')
    expect(getHistory()).toHaveLength(1)
    expect(getWorkspaceId()).toBe('user-a')
    await setWorkspace(LOCAL_WORKSPACE)
  })
})

describe('consent', () => {
  it('null sebelum setuju, terisi setelah setConsent', () => {
    expect(getConsent()).toBeNull()
    setConsent()
    expect(getConsent()).toMatchObject({ v: PRIVACY_VERSION })
    expect(typeof getConsent()?.at).toBe('string')
  })

  it('resetStore menghapus persetujuan', async () => {
    setConsent()
    await resetStore()
    expect(getConsent()).toBeNull()
  })
})

describe('tonggak perkembangan', () => {
  it('mencentang dan menghapus centang tonggak', () => {
    const raka = addChild({ name: 'Raka', bucket: '12-18' })
    expect(getMilestoneChecks(raka.id)).toEqual({})
    setMilestoneCheck(raka.id, 'm69-duduk', true)
    expect(getMilestoneChecks(raka.id)['m69-duduk']).toBeDefined()
    setMilestoneCheck(raka.id, 'm69-duduk', false)
    expect(getMilestoneChecks(raka.id)['m69-duduk']).toBeUndefined()
  })

  it('centang tonggak tidak bocor ke anak lain', () => {
    const raka = addChild({ name: 'Raka', bucket: '12-18' })
    const ardi = addChild({ name: 'Ardi', bucket: '36-48' })
    setMilestoneCheck(raka.id, 'm1218-berjalan', true)
    expect(getMilestoneChecks(raka.id)['m1218-berjalan']).toBeDefined()
    expect(getMilestoneChecks(ardi.id)['m1218-berjalan']).toBeUndefined()
  })
})

describe('foto harian', () => {
  it('simpan, baca, ubah caption, dan hapus foto per tanggal', () => {
    const raka = addChild({ name: 'Raka', bucket: '12-18' })
    expect(getDayPhoto(raka.id, '2026-09-28')).toBeNull()
    setDayPhoto(raka.id, '2026-09-28', { dataUrl: 'data:image/jpeg;base64,AAA', caption: 'Main pagi ini' })
    expect(getDayPhoto(raka.id, '2026-09-28')).toMatchObject({ caption: 'Main pagi ini' })
    setDayPhoto(raka.id, '2026-09-28', { caption: 'Main bersama adik' })
    const kept = getDayPhoto(raka.id, '2026-09-28')
    expect(kept?.caption).toBe('Main bersama adik')
    expect(kept?.dataUrl).toBe('data:image/jpeg;base64,AAA')
    deleteDayPhoto(raka.id, '2026-09-28')
    expect(getDayPhoto(raka.id, '2026-09-28')).toBeNull()
  })

  it('foto satu anak tidak menimpa foto anak lain di tanggal sama', () => {
    const raka = addChild({ name: 'Raka', bucket: '12-18' })
    const ardi = addChild({ name: 'Ardi', bucket: '36-48' })
    setDayPhoto(raka.id, '2026-09-28', { dataUrl: 'data:image/jpeg;base64,RAKA', caption: 'Raka di taman' })
    setDayPhoto(ardi.id, '2026-09-28', { dataUrl: 'data:image/jpeg;base64,ARDI', caption: 'Ardi di baskom' })
    expect(getDayPhoto(raka.id, '2026-09-28')).toMatchObject({ dataUrl: 'data:image/jpeg;base64,RAKA' })
    expect(getDayPhoto(ardi.id, '2026-09-28')).toMatchObject({ dataUrl: 'data:image/jpeg;base64,ARDI' })
    deleteDayPhoto(raka.id, '2026-09-28')
    expect(getDayPhoto(ardi.id, '2026-09-28')).not.toBeNull()
  })

  it('menolak dataUrl bukan gambar', () => {
    const raka = addChild({ name: 'Raka', bucket: '12-18' })
    expect(() => setDayPhoto(raka.id, '2026-09-28', { dataUrl: 'bukan-gambar' })).toThrow()
    expect(getDayPhoto(raka.id, '2026-09-28')).toBeNull()
  })
})

describe('catatan jurnal', () => {
  it('menambah catatan per anak, urut dari yang terbaru', () => {
    const raka = addChild({ name: 'Raka', bucket: '12-18' })
    addJournalNote(raka.id, 'Mulai belajar melambai', '2026-09-20')
    addJournalNote(raka.id, 'Suka bola', '2026-09-28')

    const notes = getJournalNotes(raka.id)
    expect(notes).toHaveLength(2)
    expect(notes[0].text).toBe('Suka bola')
    expect(notes[0].date).toBe('2026-09-28')
  })

  it('memotong spasi, membatasi 300 karakter, dan menolak catatan kosong', () => {
    const raka = addChild({ name: 'Raka', bucket: '12-18' })
    expect(addJournalNote(raka.id, '   ')).toBeNull()
    expect(getJournalNotes(raka.id)).toHaveLength(0)

    addJournalNote(raka.id, `  ${'a'.repeat(400)}  `)
    expect(getJournalNotes(raka.id)[0].text).toHaveLength(300)
  })

  it('catatan milik anak tidak bocor ke anak lain dan tidak bisa dihapus silang', () => {
    const raka = addChild({ name: 'Raka', bucket: '12-18' })
    const ardi = addChild({ name: 'Ardi', bucket: '36-48' })
    const note = addJournalNote(raka.id, 'Catatan Raka', '2026-09-20')!

    expect(getJournalNotes(ardi.id)).toHaveLength(0)
    deleteJournalNote(ardi.id, note.id)
    expect(getJournalNotes(raka.id)).toHaveLength(1)
  })

  it('menghapus catatan mengosongkan tempatnya, bukan gagal diam-diam', () => {
    const raka = addChild({ name: 'Raka', bucket: '12-18' })
    const note = addJournalNote(raka.id, 'Catatan', '2026-09-20')!
    deleteJournalNote(raka.id, note.id)
    deleteJournalNote(raka.id, note.id)
    expect(getJournalNotes(raka.id)).toHaveLength(0)
  })

  it('catatan ikut terhapus saat anak dihapus', () => {
    const raka = addChild({ name: 'Raka', bucket: '12-18' })
    addJournalNote(raka.id, 'Catatan Raka', '2026-09-20')
    removeChild(raka.id)
    addChild({ name: 'Baru', bucket: '12-18' })
    expect(getJournalNotes(raka.id)).toHaveLength(0)
  })
})
