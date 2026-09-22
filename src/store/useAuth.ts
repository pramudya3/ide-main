import { useEffect, useState } from 'react'
import type { User } from '@supabase/supabase-js'
import {
  isSupabaseConfigured,
  pullCloudData,
  pushChildrenToCloud,
  pushPlayHistoryToCloud,
  signInWithGoogle,
  signOut,
  supabase
} from '../lib/supabase'
import { getChildren, getHistory, hydrateFromCloud } from './store'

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
        const cloudData = await pullCloudData(currentUser.id)
        if (cloudData) {
          hydrateFromCloud(cloudData)
        }
        // Upload data lokal yang mungkin sudah dibuat sebelum login
        const localChildren = getChildren()
        if (localChildren.length) {
          pushChildrenToCloud(currentUser.id, localChildren)
        }
        const localHistory = getHistory()
        if (localHistory.length) {
          pushPlayHistoryToCloud(currentUser.id, localHistory)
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
        const cloudData = await pullCloudData(currentUser.id)
        if (cloudData) {
          hydrateFromCloud(cloudData)
        }
        const localChildren = getChildren()
        if (localChildren.length) {
          pushChildrenToCloud(currentUser.id, localChildren)
        }
        const localHistory = getHistory()
        if (localHistory.length) {
          pushPlayHistoryToCloud(currentUser.id, localHistory)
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
