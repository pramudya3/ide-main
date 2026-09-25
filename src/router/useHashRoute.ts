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

export const navigate = (path: string): void => {
  location.hash = path
}

export const replace = (path: string): void => {
  location.replace(path)
}

export const useHashRoute = (): Route => {
  const [route, setRoute] = useState<Route>(() => parseRoute())
  useEffect(() => {
    const onChange = () => setRoute(parseRoute())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}
