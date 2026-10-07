import { beforeEach, afterEach } from 'vitest'
import { cleanupScreens } from './render'

beforeEach(() => {
  localStorage.clear()
})

afterEach(() => {
  cleanupScreens()
  localStorage.clear()
})