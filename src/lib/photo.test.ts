import { describe, it, expect } from 'vitest'
import { compressPhoto, isImageDataUrl } from './photo'

const TINY_PNG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=='

describe('isImageDataUrl', () => {
  it('menerima dataUrl gambar dan menolak lainnya', () => {
    expect(isImageDataUrl(TINY_PNG)).toBe(true)
    expect(isImageDataUrl('data:image/jpeg;base64,AAA')).toBe(true)
    expect(isImageDataUrl('bukan-gambar')).toBe(false)
    expect(isImageDataUrl('data:text/plain;base64,AAA')).toBe(false)
  })
})

describe('compressPhoto', () => {
  it('menolak input bukan gambar', async () => {
    await expect(compressPhoto('bukan-gambar')).rejects.toThrow()
  })
  it('mengembalikan dataUrl gambar', async () => {
    const out = await compressPhoto(TINY_PNG)
    expect(isImageDataUrl(out)).toBe(true)
  })
})
