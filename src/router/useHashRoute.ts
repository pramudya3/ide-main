import { useEffect, useState } from 'react'
import type { Route, RouteName } from '../lib/types'

export const parseRoute = (hash: string = location.hash): Route => {
  const [name, id] = hash.replace(/^#\//, '').split('/')
  if (name === 'activity') return { name: 'activity', id }
  if (name === 'selesai') return { name: 'selesai', id }
  if (name === 'home' || name === 'progress' || name === 'profil' || name === 'onboarding' || name === 'library' || name === 'privasi' || name === 'syarat') return { name }
  return { name: 'onboarding' }
}

export const guardRoute = (hasChild: boolean, name: RouteName): RouteName | null => {
  if (hasChild && name === 'onboarding') return 'home'
  if (!hasChild && name !== 'onboarding' && name !== 'privasi' && name !== 'syarat') return 'onboarding'
  return null
}

export const hasInternalHistory = (): boolean => {
  try {
    return Number(sessionStorage.getItem('internal_nav_count') || 0) > 0
  } catch {
    return false
  }
}

export const markInternalNav = (): void => {
  try {
    const current = Number(sessionStorage.getItem('internal_nav_count') || 0)
    sessionStorage.setItem('internal_nav_count', String(current + 1))
  } catch {}
}

export const navigate = (path: string): void => {
  markInternalNav()
  location.hash = path
}

export const replace = (path: string): void => {
  location.replace(path)
}

export const useHashRoute = (): Route => {
  const [route, setRoute] = useState<Route>(() => parseRoute())
  useEffect(() => {
    const onChange = () => {
      markInternalNav()
      setRoute(parseRoute())
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}
