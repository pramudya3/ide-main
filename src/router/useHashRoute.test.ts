import { describe, it, expect } from 'vitest'
import { guardRoute, parseRoute } from './useHashRoute'

describe('parseRoute', () => {
  it('home', () => expect(parseRoute('#/home')).toEqual({ name: 'home' }))
  it('progress', () => expect(parseRoute('#/progress')).toEqual({ name: 'progress' }))
  it('profil', () => expect(parseRoute('#/profil')).toEqual({ name: 'profil' }))
  it('onboarding', () => expect(parseRoute('#/onboarding')).toEqual({ name: 'onboarding' }))
  it('library', () => expect(parseRoute('#/library')).toEqual({ name: 'library' }))
  it('privasi', () => expect(parseRoute('#/privasi')).toEqual({ name: 'privasi' }))
  it('syarat', () => expect(parseRoute('#/syarat')).toEqual({ name: 'syarat' }))
  it('activity dengan id', () => expect(parseRoute('#/activity/masuk-keluar')).toEqual({ name: 'activity', id: 'masuk-keluar' }))
  it('selesai dengan id', () => expect(parseRoute('#/selesai/masuk-keluar')).toEqual({ name: 'selesai', id: 'masuk-keluar' }))
  it('route tidak dikenal -> onboarding', () => expect(parseRoute('#/nonesense')).toEqual({ name: 'onboarding' }))
  it('hash kosong -> onboarding', () => expect(parseRoute('')).toEqual({ name: 'onboarding' }))
})

describe('guardRoute', () => {
  it('tanpa anak ke home/library/activity ditendang ke onboarding', () => {
    expect(guardRoute(false, 'home')).toBe('onboarding')
    expect(guardRoute(false, 'library')).toBe('onboarding')
    expect(guardRoute(false, 'activity')).toBe('onboarding')
  })
  it('tanpa anak boleh di onboarding/privasi/syarat', () => {
    expect(guardRoute(false, 'onboarding')).toBeNull()
    expect(guardRoute(false, 'privasi')).toBeNull()
    expect(guardRoute(false, 'syarat')).toBeNull()
  })
  it('dengan anak di onboarding diarahkan ke home', () => expect(guardRoute(true, 'onboarding')).toBe('home'))
  it('dengan anak bebas ke rute lain', () => {
    expect(guardRoute(true, 'home')).toBeNull()
    expect(guardRoute(true, 'library')).toBeNull()
  })
})