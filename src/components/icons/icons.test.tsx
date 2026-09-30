import { describe, it, expect } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import {
  Bola,
  Buku,
  DalamRumah,
  Durasi,
  Gelas,
  Home,
  Jelajah,
  Kardus,
  LuarRumah,
  MainSekarang,
  Profil,
  Progress,
  Sendok,
  Kain,
  Boneka,
  Balok,
  TanpaAlat,
  Kertas,
  Balon,
  Plastik,
  Wadah,
  Bantal,
  Botol,
  Beras,
  ParentChild,
  Kalender,
  Favorit,
  Pengaturan,
  Semangat,
  Capek,
  Aktif,
  Santai,
  Gembok,
  ShareIos,
  Chevron,
  Plus,
  BebasLayar
} from './index'

const icons = {
  Bola,
  Buku,
  DalamRumah,
  Durasi,
  Gelas,
  Home,
  Jelajah,
  Kardus,
  LuarRumah,
  MainSekarang,
  Profil,
  Progress,
  Sendok,
  Kain,
  Boneka,
  Balok,
  TanpaAlat,
  Kertas,
  Balon,
  Plastik,
  Wadah,
  Bantal,
  Botol,
  Beras,
  ParentChild,
  Kalender,
  Favorit,
  Pengaturan,
  Semangat,
  Capek,
  Aktif,
  Santai,
  Gembok,
  ShareIos,
  Chevron,
  Plus,
  BebasLayar
}

describe('icons', () => {
  for (const [name, Icon] of Object.entries(icons)) {
    it(`${name} render svg dengan judul`, () => {
      const html = renderToStaticMarkup(<Icon className="w-6 h-6" />)
      expect(html.startsWith('<svg')).toBe(true)
      expect(html).toContain('<title>')
    })
  }
})
