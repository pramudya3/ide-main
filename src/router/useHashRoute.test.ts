import { describe, it, expect } from 'vitest'
import { parseRoute } from './useHashRoute'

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
  it('route tidak dikenal -> home', () => expect(parseRoute('#/nonesense')).toEqual({ name: 'home' }))
  it('hash kosong -> home', () => expect(parseRoute('')).toEqual({ name: 'home' }))
})