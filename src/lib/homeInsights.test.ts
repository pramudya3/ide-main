import { describe, expect, it } from 'vitest'
import {
  favoriteList,
  leastPlayedSkill,
  recordsInWeek,
  suggestBalanced,
  tipsFor,
  weeklySkills
} from './homeInsights'
import type { PlayRecord } from './types'

const record = (activityId: string, date: string): PlayRecord => ({ date, activityId })

describe('homeInsights', () => {
  it('tipsFor deterministik per anak dan tanggal', () => {
    expect(tipsFor('a', '2026-09-30')).toBe(tipsFor('a', '2026-09-30'))
    expect(typeof tipsFor('a', '2026-09-30')).toBe('string')
  })

  it('recordsInWeek hanya mengambil minggu berjalan', () => {
    const records = [record('x', '2026-09-28'), record('y', '2026-09-20')]
    const scoped = recordsInWeek(records, '2026-09-30')
    expect(scoped.map((r) => r.activityId)).toEqual(['x'])
  })

  it('favoriteList mengurutkan dari yang paling sering', () => {
    const records = [record('a', '2026-09-01'), record('b', '2026-09-02'), record('a', '2026-09-03')]
    expect(favoriteList(records)).toEqual([
      { activityId: 'a', count: 2 },
      { activityId: 'b', count: 1 }
    ])
  })

  it('weeklySkills memakai hitungan nyata dan jujur saat kosong', () => {
    expect(weeklySkills([], '2026-09-30')).toEqual([])
    const records = [record('bola-masuk-keranjang', '2026-09-29')]
    const skills = weeklySkills(records, '2026-09-30')
    expect(skills.length).toBeGreaterThan(0)
    expect(skills[0].count).toBeGreaterThan(0)
  })

  it('leastPlayedSkill memilih area yang belum distimulasi', () => {
    const pool = [{ skills: ['motorik-kasar', 'bahasa'] }, { skills: ['bahasa'] }]
    expect(leastPlayedSkill(pool, { 'motorik-kasar': 3, bahasa: 0 })).toBe('bahasa')
    expect(leastPlayedSkill([], {})).toBeNull()
  })

  it('suggestBalanced menghindari ide yang sudah tampil hari ini', () => {
    const pool = [
      { id: 'a', skills: ['motorik-kasar'] },
      { id: 'b', skills: ['bahasa'] }
    ]
    const picked = suggestBalanced(pool, new Set(['b']), { 'motorik-kasar': 5, bahasa: 0 })
    expect(picked?.id).toBe('a')
  })
})
