import { describe, it, expect, beforeEach } from 'vitest'
import { MonthStrip } from './MonthStrip'
import { clickOn, renderScreen } from '../test/render'

const played = (...dates: string[]) => new Set(dates)

const setup = (over: Partial<Parameters<typeof MonthStrip>[0]> = {}) => {
  const pilih: string[] = []
  const bulan: string[] = []
  const host = renderScreen(
    <MonthStrip
      monthIso="2026-09-01"
      selectedDate="2026-09-30"
      playedDates={played()}
      isoNow="2026-09-30"
      onSelect={(iso) => pilih.push(iso)}
      onMonthChange={(iso) => bulan.push(iso)}
      {...over}
    />
  )
  return { host, pilih, bulan }
}

beforeEach(() => {
  document.body.innerHTML = ''
})

const cells = (host: HTMLElement): HTMLElement[] => [...host.querySelectorAll<HTMLElement>('[data-date]')]

describe('MonthStrip', () => {
  it('menampilkan judul bulan, rentang minggu, dan tepat 7 sel', () => {
    const { host } = setup()
    expect(host.textContent).toContain('September 2026')
    expect(host.querySelector('[data-testid="journal-week-span"]')?.textContent).toBe('28 Sep – 4 Okt')
    expect(cells(host)).toHaveLength(7)
    expect(cells(host).map((c) => c.getAttribute('data-date'))).toEqual([
      '2026-09-28',
      '2026-09-29',
      '2026-09-30',
      '2026-10-01',
      '2026-10-02',
      '2026-10-03',
      '2026-10-04'
    ])
  })

  it('rentang minggu selalu ada supaya judul bulan tidak berdusta di batas bulan', () => {
    const { host } = setup({ monthIso: '2026-08-01', selectedDate: '2026-08-31' })
    expect(host.querySelector('[data-testid="journal-week-span"]')?.textContent).toBe('31 Agu – 6 Sep')
  })

  it('tandai hari terpilih dengan aria-current, bukan centang di dalam angka', () => {
    const { host } = setup()
    const terpilih = host.querySelector('[data-date="2026-09-30"]')!
    expect(terpilih.getAttribute('aria-current')).toBe('date')
    expect(terpilih.querySelector('.kalan-angka')?.textContent).toBe('30')
    expect(host.querySelector('[data-date="2026-09-29"]')?.hasAttribute('aria-current')).toBe(false)
  })

  it('titik pine hanya pada hari yang punya aktivitas, angka tetap utuh', () => {
    const { host } = setup({ playedDates: played('2026-09-28', '2026-09-30') })
    for (const cell of cells(host)) {
      const ada = cell.getAttribute('data-done') === 'true'
      expect(Boolean(cell.querySelector('.kalan-titik')), cell.getAttribute('data-date') ?? '').toBe(ada)
      expect(cell.querySelector('.kalan-angka')?.textContent).toMatch(/^\d+$/)
    }
  })

  it('hari yang belum datang nonaktif, hari lampau tetap bisa dipilih', () => {
    const { host, pilih } = setup()
    const besok = host.querySelector<HTMLButtonElement>('[data-date="2026-10-01"]')!
    const kemarin = host.querySelector<HTMLButtonElement>('[data-date="2026-09-29"]')!
    expect(besok.disabled).toBe(true)
    expect(kemarin.disabled).toBe(false)
    clickOn(kemarin)
    expect(pilih).toEqual(['2026-09-29'])
  })

  it('menandai hari berbulan lain supaya batas bulan terbaca tanpa menurunkan kontras', () => {
    const { host } = setup()
    expect(host.querySelector('[data-date="2026-10-01"]')?.getAttribute('data-luar')).toBe('true')
    expect(host.querySelector('[data-date="2026-10-04"]')?.getAttribute('data-luar')).toBe('true')
    expect(host.querySelector('[data-date="2026-09-30"]')?.getAttribute('data-luar')).toBe('false')
    // Beda bulan ditanda lewat atribut; bobotnya diatur di style.css, bukan lewat kelas,
    // supaya tidak ada opasitas yang diturunkan untuk menandai batas bulan.
    expect(host.querySelector('[data-date="2026-10-01"] .kalan-angka')?.className).toBe('kalan-angka')
  })

  it('panah bulan menggeser satu bulan dan berhenti di bulan ini', () => {
    const { host, bulan } = setup()
    const berikutnya = host.querySelector<HTMLButtonElement>('[aria-label="Bulan berikutnya"]')!
    expect(berikutnya.disabled).toBe(true)

    clickOn(host.querySelector('[aria-label="Bulan sebelumnya"]')!)
    expect(bulan).toEqual(['2026-08-01'])
  })

  it('memberi label tanggal lengkap yang terbaca layar baca', () => {
    const { host } = setup()
    expect(host.querySelector('[data-date="2026-09-30"]')?.getAttribute('aria-label')).toBe(
      'Pilih tanggal Rabu, 30 September 2026'
    )
  })

  it('nama hari sejajar dengan selnya, bukan meleset satu kolom', () => {
    const { host } = setup()
    const heads = [...host.querySelectorAll<HTMLElement>('span')].filter((s) =>
      /^(Sen|Sel|Rab|Kam|Jum|Sab|Min)$/.test(s.textContent ?? '')
    )
    expect(heads).toHaveLength(7)
    heads.forEach((head, index) => {
      expect(head.textContent).toBe(['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'][index])
    })
  })
})
