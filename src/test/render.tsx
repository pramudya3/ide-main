import { act } from 'react'
import { createRoot } from 'react-dom/client'
import type { ReactElement } from 'react'

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean | undefined
}

globalThis.IS_REACT_ACT_ENVIRONMENT = true

export const renderScreen = (el: ReactElement): HTMLElement => {
  const host = document.createElement('div')
  document.body.appendChild(host)
  act(() => {
    createRoot(host).render(el)
  })
  return host
}

export const typeInto = (input: HTMLInputElement, value: string): void => {
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set
  act(() => {
    if (setter) setter.call(input, value)
    else input.value = value
    input.dispatchEvent(new Event('input', { bubbles: true }))
  })
}

export const clickOn = (el: Element): void => {
  act(() => {
    (el as HTMLElement).click()
  })
}

export const submitForm = (form: HTMLFormElement): void => {
  act(() => {
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))
  })
}
