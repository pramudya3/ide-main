import { describe, expect, it } from 'vitest'
import { isValidVoucher, normalizeVoucher, parseVoucherCodes } from './voucher'

describe('voucher', () => {
  it('menormalkan kode dengan trim dan huruf besar', () => {
    expect(normalizeVoucher('  hima-gratis-2026 ')).toBe('HIMA-GRATIS-2026')
  })

  it('memecah daftar env koma menjadi unik dan bersih', () => {
    expect(parseVoucherCodes('HIMA-A, temanbunda ,HIMA-A,, ')).toEqual(['HIMA-A', 'TEMANBUNDA'])
  })

  it('mengembalikan daftar kosong bila env tidak ada', () => {
    expect(parseVoucherCodes(undefined)).toEqual([])
    expect(parseVoucherCodes('')).toEqual([])
  })

  it('validasi tidak peka huruf besar kecil', () => {
    expect(isValidVoucher('hima-gratis', ['HIMA-GRATIS'])).toBe(true)
    expect(isValidVoucher('  Hima-Gratis  ', ['HIMA-GRATIS'])).toBe(true)
  })

  it('menolak kode kosong atau asing', () => {
    expect(isValidVoucher('', ['HIMA-GRATIS'])).toBe(false)
    expect(isValidVoucher('   ', ['HIMA-GRATIS'])).toBe(false)
    expect(isValidVoucher('SALAH', ['HIMA-GRATIS'])).toBe(false)
    expect(isValidVoucher('HIMA-GRATIS', [])).toBe(false)
  })
})
