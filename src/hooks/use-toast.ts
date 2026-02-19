import { useState, useCallback } from 'react'

export interface Toast {
  id: string
  title?: string
  description?: string
  variant?: 'default' | 'destructive'
}

interface ToastInput {
  title?: string
  description?: string
  variant?: 'default' | 'destructive'
}

let toastCount = 0
const listeners: Array<(toasts: Toast[]) => void> = []
let memoryToasts: Toast[] = []

function dispatch(toasts: Toast[]) {
  memoryToasts = toasts
  listeners.forEach((listener) => listener(toasts))
}

export function toast(input: ToastInput) {
  const id = String(toastCount++)
  const newToast: Toast = { ...input, id }
  dispatch([...memoryToasts, newToast])

  setTimeout(() => {
    dispatch(memoryToasts.filter((t) => t.id !== id))
  }, 4000)
}

export function useToast() {
  const [toasts, setToasts] = useState<Toast[]>(memoryToasts)

  useState(() => {
    listeners.push(setToasts)
    return () => {
      const index = listeners.indexOf(setToasts)
      if (index > -1) listeners.splice(index, 1)
    }
  })

  const dismiss = useCallback((toastId: string) => {
    dispatch(memoryToasts.filter((t) => t.id !== toastId))
  }, [])

  return { toasts, toast, dismiss }
}
