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
import { withTimeout } from '../lib/supabase'

const syncAuthData = async (userId: string): Promise<void> => {
  try {
    const cloudData = await withTimeout(pullCloudData(userId))
    if (cloudData) {
      hydrateFromCloud(cloudData)
    }
  } catch {
  }
  try {
    const localChildren = getChildren()
    if (localChildren.length) {
      await withTimeout(pushChildrenToCloud(userId, localChildren))
    }
    const localHistory = getHistory()
    if (localHistory.length) {
      await withTimeout(pushPlayHistoryToCloud(userId, localHistory))
    }
  } catch {
  }
}

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(isSupabaseConfigured)

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setLoading(false)
      return
    }

    // Ambil sesi awal
    supabase.auth.getSession().then(({ data }: { data: { session: any } }) => {
      const currentUser: User | null = data.session?.user ?? null
      setUser(currentUser)
      setLoading(false)
      if (currentUser) {
        void syncAuthData(currentUser.id)
      }
    })

    // Dengarkan perubahan auth (login / logout / token refresh)
    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event: string, session: any) => {
      const currentUser: User | null = session?.user ?? null
      setUser(currentUser)
      setLoading(false)
      if (currentUser) {
        void syncAuthData(currentUser.id)
      }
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
