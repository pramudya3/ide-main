import { describe, it, expect } from 'vitest'
import { countSkillPlays } from './skillStats'

describe('countSkillPlays', () => {
  it('menghitung per skill dari record dengan satu skill', () => {
    const res = countSkillPlays([{ activityId: 'lihat-mainan-warna' }])
    expect(res).toEqual([{ key: 'sensorik', label: 'Sensorik', count: 1 }, { key: 'bahasa', label: 'Bahasa', count: 1 }])
  })

  it('aktivitas multi-skill dihitung di tiap skill', () => {
    const res = countSkillPlays([{ activityId: 'masuk-keluar' }, { activityId: 'masuk-keluar' }])
    expect(res.find((s) => s.key === 'motorik-halus')!.count).toBe(2)
    expect(res.find((s) => s.key === 'bahasa')!.count).toBe(2)
  })

  it('diurutkan count menurun', () => {
    const res = countSkillPlays([{ activityId: 'lihat-mainan-warna' }, { activityId: 'celup-celup-air' }])
    expect(res[0].key).toBe('sensorik')
  })

  it('mengabaikan record dengan aktivitas tak dikenal', () => {
    expect(countSkillPlays([{ activityId: 'ghost' }])).toEqual([])
  })

  it('empty untuk tanpa record', () => {
    expect(countSkillPlays([])).toEqual([])
  })
})