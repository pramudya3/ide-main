import { describe, expect, it } from 'vitest'
import { isSupabaseConfigured, signInWithGoogle } from './supabase'

describe('signInWithGoogle', () => {
  it('menolak saat Supabase belum dikonfigurasi', async () => {
    if (!isSupabaseConfigured) {
      await expect(signInWithGoogle()).rejects.toThrow()
    } else {
      expect(typeof signInWithGoogle).toBe('function')
    }
  })
})
