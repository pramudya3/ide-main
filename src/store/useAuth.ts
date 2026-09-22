import { useEffect, useState } from 'react'
import type { User } from '@supabase/supabase-js'
import {
  fetchProfileProStatus,
  isSupabaseConfigured,
  signInWithGoogle,
  signOut,
  supabase
} from '../lib/supabase'
import { setProStatus } from './store'

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(isSupabaseConfigured)

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setLoading(false)
      return
    }

    // Ambil sesi awal
    supabase.auth.getSession().then(async ({ data }: { data: { session: any } }) => {
      const currentUser: User | null = data.session?.user ?? null
      setUser(currentUser)
      if (currentUser) {
        const isPro = await fetchProfileProStatus(currentUser.id)
        if (isPro) {
          setProStatus(true)
        }
      }
      setLoading(false)
    })

    // Dengarkan perubahan auth (login / logout / token refresh)
    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange(async (_event: string, session: any) => {
      const currentUser: User | null = session?.user ?? null
      setUser(currentUser)
      if (currentUser) {
        const isPro = await fetchProfileProStatus(currentUser.id)
        if (isPro) {
          setProStatus(true)
        }
      }
      setLoading(false)
    })

    return () => {
      subscription.unsubscribe()
    }
  }, [])

  return {
    user,
    loading,
    isConfigured: isSupabaseConfigured,
    loginWithGoogle: signInWithGoogle,
    logout: signOut
  }
}
