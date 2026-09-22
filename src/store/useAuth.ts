import { useEffect, useState } from 'react'
import type { User } from '@supabase/supabase-js'
import {
  ensureProProfile,
  isSupabaseConfigured,
  pullCloudData,
  pushChildrenToCloud,
  pushPlayHistoryToCloud,
  signInWithGoogle,
  signOut,
  supabase
} from '../lib/supabase'
import { getChildren, getHistory, getIsPro, replaceLocalFromCloud } from './store'
import { withTimeout } from '../lib/supabase'

let lastSyncedUserId: string | null = null

const syncAuthData = async (userId: string, isFirstSync: boolean): Promise<void> => {
  if (isFirstSync) {
    try {
      const cloudData = await withTimeout(pullCloudData(userId))
      const hasCloudData = !!cloudData && ((cloudData.children?.length ?? 0) > 0 || (cloudData.history?.length ?? 0) > 0)
      if (hasCloudData) {
        replaceLocalFromCloud(cloudData)
      }
    } catch {
    }
  }
  try {
    if (getIsPro()) {
      await ensureProProfile(userId)
    }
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

const markSynced = (userId: string): boolean => {
  const isFirst = lastSyncedUserId !== userId
  lastSyncedUserId = userId
  return isFirst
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
        void syncAuthData(currentUser.id, markSynced(currentUser.id))
      } else {
        lastSyncedUserId = null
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
        void syncAuthData(currentUser.id, markSynced(currentUser.id))
      } else {
        lastSyncedUserId = null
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
