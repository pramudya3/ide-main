import { describe, it, expect } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { LoadingSpinner } from './LoadingSpinner'

describe('LoadingSpinner', () => {
  it('menampilkan lingkaran loading di tengah dengan status', () => {
    const html = renderToStaticMarkup(<LoadingSpinner />)
    expect(html).toContain('role="status"')
    expect(html).toContain('animate-spin')
    expect(html).toContain('Memuat...')
  })
})
