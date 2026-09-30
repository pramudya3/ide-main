import { useEffect, useSyncExternalStore } from 'react'
import type { User } from '@supabase/supabase-js'
import {
  isSupabaseConfigured,
  signInWithGoogle as supabaseSignInWithGoogle,
  signOut as supabaseSignOut,
  supabase,
  withTimeout
} from '../lib/supabase'
import { LOCAL_WORKSPACE, getIsPro, getWorkspaceDataAvailable, setWorkspace, storeReady } from './store'
import { setSyncUser } from './sync'
import { syncProFromCloud } from '../lib/proSync'
import { navigate } from '../router/useHashRoute'

export interface CachedAccount {
  id: string
  email?: string
  fullName?: string
  avatarUrl?: string
}

interface AuthSnapshot {
  user: User | null
  loading: boolean
  cachedAccount: CachedAccount | null
  isConfigured: boolean
}

const ACCOUNT_KEY = 'hima:account'
let authStarted = false
let activeUserId: string | null = null
let explicitSignOut = false
let snapshot: AuthSnapshot = {
  user: null,
  loading: isSupabaseConfigured,
  cachedAccount: readCachedAccount(),
  isConfigured: isSupabaseConfigured
}
const listeners = new Set<() => void>()

function readCachedAccount(): CachedAccount | null {
  if (typeof localStorage === 'undefined') return null
  try {
    const raw = localStorage.getItem(ACCOUNT_KEY)
    if (!raw) return null
    const parsed: unknown = JSON.parse(raw)
    if (parsed && typeof (parsed as CachedAccount).id === 'string') return parsed as CachedAccount
  } catch {}
  return null
}

const saveCachedAccount = (user: User): CachedAccount => {
  const account: CachedAccount = {
    id: user.id,
    email: user.email ?? undefined,
    fullName: (user.user_metadata?.full_name as string | undefined) ?? undefined,
    avatarUrl: ((user.user_metadata?.avatar_url ?? user.user_metadata?.picture) as string | undefined) ?? undefined
  }
  try {
    localStorage.setItem(ACCOUNT_KEY, JSON.stringify(account))
  } catch {}
  return account
}

const clearCachedAccount = (): void => {
  try {
    localStorage.removeItem(ACCOUNT_KEY)
  } catch {}
}

const updateSnapshot = (patch: Partial<AuthSnapshot>): void => {
  snapshot = { ...snapshot, ...patch }
  listeners.forEach((listener) => listener())
}

const subscribeAuth = (listener: () => void): (() => void) => {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

const getAuthSnapshot = (): AuthSnapshot => snapshot

const isOffline = (): boolean => typeof navigator !== 'undefined' && navigator.onLine === false

const activateWorkspace = async (userId: string | null): Promise<void> => {
  await storeReady
  try {
    if (!userId) {
      await setWorkspace(LOCAL_WORKSPACE)
      return
    }
    const localHasData = await getWorkspaceDataAvailable(LOCAL_WORKSPACE)
    await setWorkspace(localHasData ? LOCAL_WORKSPACE : userId)
  } catch {
  }
}

const handleAuthUser = async (user: User | null, event: string): Promise<void> => {
  if (user) {
    explicitSignOut = false
    const cachedAccount = saveCachedAccount(user)
    updateSnapshot({ user, loading: false, cachedAccount })
    if (activeUserId !== user.id) {
      activeUserId = user.id
      await activateWorkspace(user.id)
    }
    setSyncUser(user.id)
    void syncProFromCloud(user.id, getIsPro())
    try {
      if (sessionStorage.getItem('open_paywall_after_login') === 'true' && !location.hash.startsWith('#/profil')) {
        navigate('#/profil')
      }
    } catch {}
    return
  }

  activeUserId = null
  setSyncUser(null)
  updateSnapshot({ user: null, loading: false })
  const cachedAccount = readCachedAccount()
  if (event === 'SIGNED_OUT' && explicitSignOut) {
    clearCachedAccount()
    updateSnapshot({ cachedAccount: null })
    await activateWorkspace(LOCAL_WORKSPACE)
    return
  }
  await activateWorkspace(cachedAccount?.id ?? LOCAL_WORKSPACE)
  updateSnapshot({ cachedAccount })
}

let authQueue: Promise<void> = Promise.resolve()

const enqueueAuth = (user: User | null, event: string): Promise<void> => {
  const task = authQueue.then(() => handleAuthUser(user, event))
  authQueue = task.catch(() => {})
  return task
}

const startAuth = async (): Promise<void> => {
  if (authStarted) return
  authStarted = true
  if (!isSupabaseConfigured || !supabase) {
    updateSnapshot({ loading: false })
    return
  }

  supabase.auth.onAuthStateChange((event, session) => {
    void enqueueAuth(session?.user ?? null, event)
  })

  try {
    const result = await withTimeout(supabase.auth.getSession(), 4000)
    await enqueueAuth(result.data.session?.user ?? null, 'INITIAL_SESSION')
  } catch {
    if (isOffline()) {
      const cachedAccount = readCachedAccount()
      await enqueueAuth(null, 'INITIAL_SESSION')
      updateSnapshot({ cachedAccount })
    } else {
      updateSnapshot({ loading: false })
    }
  }
}

const logout = async (): Promise<void> => {
  explicitSignOut = true
  try {
    await supabaseSignOut()
  } catch (error) {
    explicitSignOut = false
    throw error
  }
  setSyncUser(null)
  clearCachedAccount()
  updateSnapshot({ user: null, cachedAccount: null, loading: false })
  await activateWorkspace(LOCAL_WORKSPACE)
}

export const useAuth = (): AuthSnapshot & { loginWithGoogle: () => Promise<void>; logout: () => Promise<void> } => {
  useEffect(() => {
    void startAuth()
  }, [])
  const value = useSyncExternalStore(subscribeAuth, getAuthSnapshot, getAuthSnapshot)
  return {
    ...value,
    loginWithGoogle: supabaseSignInWithGoogle,
    logout
  }
}
