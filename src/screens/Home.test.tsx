import { describe, it, expect, beforeEach } from 'vitest'
import { Home, greetingForHour } from './Home'
import { addChild, storeReady, resetStore, updateChild, getChildren, isoToday, setProStatus } from '../store/store'
import { clickOn, renderScreen } from '../test/render'
beforeEach(async () => {
  document.body.innerHTML = ''
  sessionStorage.clear()
  await storeReady
  await resetStore()
  addChild({ name: 'Raka', bucket: '9-12' })
})

describe('Home', () => {
  it('menyapa Bunda dan menampilkan konteks anak', () => {
    const host = renderScreen(<Home />)
    expect(host.textContent).toContain(', Bunda!')
    expect(host.textContent).not.toContain('Hai, Raka!')
    expect(host.textContent).toContain('Raka')
    expect(host.textContent).toContain('Mulai bermain')
  })

  it('tombol Ide lain tetap ada setelah ditekan', () => {
    const host = renderScreen(<Home />)
    const ideLain = () => [...host.querySelectorAll('button')].find((b) => b.textContent === 'Ide lain')
    expect(ideLain()).not.toBeUndefined()
    clickOn(ideLain()!)
    expect(ideLain()).not.toBeUndefined()
  })

  it('tanpa bawaan tidak menampilkan chip saringan', () => {
    const host = renderScreen(<Home />)
    expect(host.textContent).not.toContain('Sesuai bawaan si kecil')
  })

  it('bawaan durasi menampilkan chip saringan di kartu ide', async () => {
    await resetStore()
    addChild({ name: 'Sari', bucket: '9-12', defaultDuration: '5' })
    const host = renderScreen(<Home />)
    expect(host.textContent).toContain('Sesuai bawaan si kecil')
  })

  it('menampilkan tombol Tambah Anak saat data anak kosong dan membuka modal create saat ditekan', async () => {
    await resetStore()
    const host = renderScreen(<Home />)
    expect(host.textContent).toContain('Belum ada data si kecil.')
    const tambahBtn = [...host.querySelectorAll('button')].find((b) => b.textContent?.includes('Tambah Anak'))
    expect(tambahBtn).not.toBeUndefined()
    clickOn(tambahBtn!)
    expect(host.textContent).toContain('Tambah Profil Anak')
    expect(host.querySelector('#child-modal-name')).not.toBeNull()
  })
})

describe('dasbor 5 harian', () => {
  it('menampilkan judul dan 5 aktivitas hari ini', () => {
    setProStatus(true)
    const host = renderScreen(<Home />)
    expect(host.textContent).toContain('Aktivitas Hari Ini')
    expect(host.querySelectorAll('[data-testid^="daily-item-"]')).toHaveLength(5)
  })
})

describe('greetingForHour', () => {
  it('pagi/siang/sore/malam sesuai jam', () => {
    expect(greetingForHour(6)).toBe('Selamat pagi')
    expect(greetingForHour(12)).toBe('Selamat siang')
    expect(greetingForHour(16)).toBe('Selamat sore')
    expect(greetingForHour(21)).toBe('Selamat malam')
  })
})

describe('main bersama', () => {  it('memilih dua anak menampilkan badge bersama', () => {
    addChild({ name: 'Dinda', bucket: '6-9' })
    const host = renderScreen(<Home />)
    const dinda = [...host.querySelectorAll('button')].find((b) => b.textContent === 'Dinda')
    clickOn(dinda!)
    expect(host.textContent).toContain('Raka & Dinda')
    expect(host.textContent).toContain('Main bersama')
  })

  it('usia berjauhan menampilkan catatan gabungan', () => {
    addChild({ name: 'Kecil', bucket: '6-9' })
    addChild({ name: 'Besar', bucket: '18-24' })
    const host = renderScreen(<Home />)
    const byName = (n: string) => [...host.querySelectorAll('button')].find((b) => b.textContent === n)!
    clickOn(byName('Kecil'))
    clickOn(byName('Raka'))
    clickOn(byName('Besar'))
    expect(host.textContent).toContain('Kecil & Besar')
    expect(host.textContent).toContain('Usia berjauhan')
  })

  it('bawaan durasi memfilter rekomendasi', () => {
    updateChild(getChildren()[0].id, { defaultDuration: '5' })
    const host = renderScreen(<Home />)
    expect(host.textContent).toContain('5 menit')
  })

  it('ganti anak tidak memakai override basi milik komposisi lain', () => {
    addChild({ name: 'Dinda', bucket: '6-9' })
    const rakaId = getChildren()[0].id
    sessionStorage.setItem(`home_override_idea_${isoToday()}_${rakaId}`, 'masuk-keluar')
    const host = renderScreen(<Home />)
    const shown = () => host.querySelector('#idea-slot a[href^="#/activity/"]')?.getAttribute('href')
    expect(shown()).toBe('#/activity/masuk-keluar')
    const dinda = [...host.querySelectorAll('button')].find((b) => b.textContent === 'Dinda')!
    clickOn(dinda)
    expect(shown()).not.toBe('#/activity/masuk-keluar')
  })

  it('seleksi anak tunggal tersimpan persisten dan memfilter data mingguan dengan benar', () => {
    addChild({ name: 'Dinda', bucket: '6-9' })
    let host = renderScreen(<Home />)
    const byName = (n: string) => [...host.querySelectorAll('button')].find((b) => b.textContent === n)!

    clickOn(byName('Dinda'))
    clickOn(byName('Raka'))

    expect(host.textContent).toContain('Dinda')
    expect(host.textContent).not.toContain('Raka & Dinda')

    document.body.innerHTML = ''
    host = renderScreen(<Home />)
    expect(host.textContent).toContain('Dinda')
    expect(host.textContent).not.toContain('Raka & Dinda')
  })
})
