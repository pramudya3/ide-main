import { Suspense, lazy, useEffect, useState } from 'react'
import { AppShell } from './components/AppShell'
import { LoadingSpinner } from './components/LoadingSpinner'
import { replace, guardRoute, useHashRoute } from './router/useHashRoute'
import { storeReady } from './store/store'
import { useChild } from './store/useStore'
import { useAuth } from './store/useAuth'
import type { RouteName } from './lib/types'

const Onboarding = lazy(() => import('./screens/Onboarding').then((m) => ({ default: m.Onboarding })))
const Home = lazy(() => import('./screens/Home').then((m) => ({ default: m.Home })))
const Activity = lazy(() => import('./screens/Activity').then((m) => ({ default: m.Activity })))
const Done = lazy(() => import('./screens/Done').then((m) => ({ default: m.Done })))
const Library = lazy(() => import('./screens/Library').then((m) => ({ default: m.Library })))
const Progress = lazy(() => import('./screens/Progress').then((m) => ({ default: m.Progress })))
const Profile = lazy(() => import('./screens/Profile').then((m) => ({ default: m.Profile })))
const Legal = lazy(() => import('./screens/Legal').then((m) => ({ default: m.Legal })))

const tabFor = (name: RouteName): RouteName => {
  if (name === 'library' || name === 'progress' || name === 'profil') return name
  if (name === 'privasi' || name === 'syarat') return 'profil'
  return 'home'
}

export default function App() {
  const [ready, setReady] = useState(false)
  const route = useHashRoute()
  const child = useChild()
  const { loading: authLoading } = useAuth()

  useEffect(() => {
    let alive = true
    void storeReady.then(() => {
      if (alive) setReady(true)
    })
    return () => {
      alive = false
    }
  }, [])

  useEffect(() => {
    if (!ready || authLoading) return
    const next = guardRoute(!!child, route.name)
    if (next) replace(`#/${next}`)
  }, [ready, authLoading, child, route])

  useEffect(() => {
    if (route.name === 'home') {
      const savedTarget = sessionStorage.getItem('home_scroll_target')
      const savedY = sessionStorage.getItem('home_scroll_y') || sessionStorage.getItem('home_last_scroll_y')
      if (savedTarget || (savedY !== null && !Number.isNaN(Number(savedY)) && Number(savedY) >= 0)) {
        return
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
  }, [route.name, route.id])

  if (!ready || authLoading) {
    return (
      <AppShell active={tabFor(route.name)} hideNav={route.name === 'onboarding'}>
        <LoadingSpinner />
      </AppShell>
    )
  }

  return (
    <Suspense
      fallback={
        <AppShell active={tabFor(route.name)} hideNav={route.name === 'onboarding'}>
          <LoadingSpinner />
        </AppShell>
      }
    >
      {route.name === 'onboarding' ? <Onboarding /> : null}
      {route.name === 'home' ? <Home /> : null}
      {route.name === 'activity' && route.id ? <Activity id={route.id} /> : null}
      {route.name === 'selesai' && route.id ? <Done id={route.id} /> : null}
      {route.name === 'library' ? <Library /> : null}
      {route.name === 'progress' ? <Progress /> : null}
      {route.name === 'profil' ? <Profile /> : null}
      {route.name === 'privasi' ? <Legal kind="privasi" /> : null}
      {route.name === 'syarat' ? <Legal kind="syarat" /> : null}
    </Suspense>
  )
}
