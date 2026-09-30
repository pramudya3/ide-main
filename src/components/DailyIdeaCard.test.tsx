import { describe, it, expect } from 'vitest'
import { DailyIdeaCard } from './DailyIdeaCard'
import { renderScreen } from '../test/render'

describe('DailyIdeaCard', () => {
  it('saat slot kosong, pesan mengajak aktifkan PRO dan bukan menyalahkan', () => {
    const host = renderScreen(<DailyIdeaCard cat="belajar" idea={null} index={0} onBrowse={() => {}} />)
    const row = host.querySelector('[data-testid="daily-cat-belajar"]')!
    expect(row.textContent).not.toContain('Belum ada saran')
    expect(row.textContent).toContain('Aktifkan paket PRO')
  })

  it('saat slot kosong, link cari ide lain tetap menuju Koleksi', () => {
    const host = renderScreen(<DailyIdeaCard cat="mandiri" idea={null} index={0} onBrowse={() => {}} />)
    const cari = host.querySelector('[data-cari-ide="mandiri"]')!
    expect(cari.getAttribute('href')).toBe('#/library')
    expect(cari.textContent).toContain('Cari ide lain')
  })

  it('saat ada ide, tidak menampilkan ajakan PRO', () => {
    const host = renderScreen(
      <DailyIdeaCard
        cat="bermain"
        idea={{ href: '#/activity/masuk-keluar', title: 'Masuk & Keluar', meta: '10 mnt · Santai', done: false }}
        index={0}
        onBrowse={() => {}}
      />
    )
    expect(host.textContent).not.toContain('Aktifkan paket PRO')
    expect(host.textContent).toContain('Masuk & Keluar')
  })
})
