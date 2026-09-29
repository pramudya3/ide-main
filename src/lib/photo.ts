export const MAX_PHOTO_DIM = 768

export const isImageDataUrl = (value: string): boolean =>
  value.startsWith('data:image/') && value.includes(';base64,')

const loadImage = (dataUrl: string): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    const img = new Image()
    const timer = setTimeout(() => reject(new Error('Foto tidak bisa dibaca.')), 3000)
    img.onload = () => {
      clearTimeout(timer)
      resolve(img)
    }
    img.onerror = () => {
      clearTimeout(timer)
      reject(new Error('Foto tidak bisa dibaca.'))
    }
    img.src = dataUrl
  })

export const compressPhoto = async (dataUrl: string, maxDim: number = MAX_PHOTO_DIM): Promise<string> => {
  if (!isImageDataUrl(dataUrl)) throw new Error('Format foto tidak didukung.')
  try {
    const img = await loadImage(dataUrl)
    const scale = Math.min(1, maxDim / Math.max(img.naturalWidth || 1, img.naturalHeight || 1))
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round((img.naturalWidth || 1) * scale))
    canvas.height = Math.max(1, Math.round((img.naturalHeight || 1) * scale))
    const ctx = canvas.getContext('2d')
    if (!ctx) return dataUrl
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
    return canvas.toDataURL('image/jpeg', 0.7)
  } catch {
    return dataUrl
  }
}
