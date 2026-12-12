import type { MouseEvent } from 'react'

export function highlightField(event: MouseEvent<HTMLElement>) {
  const field = event.currentTarget
  const rect = field.getBoundingClientRect()

  field.style.setProperty('--x', `${event.clientX - rect.left}px`)
  field.style.setProperty('--y', `${event.clientY - rect.top}px`)
}