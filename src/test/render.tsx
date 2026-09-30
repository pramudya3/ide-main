import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import type { ReactElement } from 'react'

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean | undefined
}

globalThis.IS_REACT_ACT_ENVIRONMENT = true

const mountedRoots: Root[] = []

export const renderScreen = (el: ReactElement): HTMLElement => {
  const host = document.createElement('div')
  document.body.appendChild(host)
  act(() => {
    const root = createRoot(host)
    mountedRoots.push(root)
    root.render(el)
  })
  return host
}

export const cleanupScreens = (): void => {
  act(() => {
    for (const root of mountedRoots.splice(0)) root.unmount()
  })
}

export const typeInto = (input: HTMLInputElement | HTMLTextAreaElement, value: string): void => {
  const proto = input instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype
  const setter = Object.getOwnPropertyDescriptor(proto, 'value')?.set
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

export const changeSelect = (select: HTMLSelectElement, value: string): void => {
  const setter = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value')?.set
  act(() => {
    if (setter) setter.call(select, value)
    else select.value = value
    select.dispatchEvent(new Event('change', { bubbles: true }))
  })
}

export const changeDatePicker = (host: HTMLElement, baseId: string, isoDate: string): void => {
  const [y, m, d] = isoDate.split('-').map(Number)
  const daySel = host.querySelector(`#${baseId}-day`) as HTMLSelectElement | null
  const monthSel = host.querySelector(`#${baseId}-month`) as HTMLSelectElement | null
  const yearSel = host.querySelector(`#${baseId}-year`) as HTMLSelectElement | null

  if (yearSel) changeSelect(yearSel, String(y))
  if (monthSel) changeSelect(monthSel, String(m))
  if (daySel) changeSelect(daySel, String(d))
}


