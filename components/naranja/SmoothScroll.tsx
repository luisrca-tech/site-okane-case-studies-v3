'use client'

/**
 * SmoothScroll — pattern `smooth-scroll` (opt-in).
 * Activation: only when the HTML uses Lenis (or equivalent smooth scrolling). Add <SmoothScroll />
 * to the layout. Never starts with prefers-reduced-motion. Horizontal-only wheel gestures are left
 * to the browser, so DragRail keeps trackpad scrolling. Scrolls to top on route change.
 */
import Lenis from 'lenis'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { useMenosMovimento } from './movimento'

export function SmoothScroll({ duracao = 1.1 }: { duracao?: number }) {
  const menosMovimento = useMenosMovimento()
  const lenis = useRef<Lenis | null>(null)
  const caminho = usePathname()

  useEffect(() => {
    if (menosMovimento) return
    const instancia = new Lenis({ duration: duracao, autoRaf: true })
    lenis.current = instancia
    document.documentElement.dataset.smoothScroll = ''
    return () => {
      instancia.destroy()
      lenis.current = null
      delete document.documentElement.dataset.smoothScroll
    }
  }, [duracao, menosMovimento])

  useEffect(() => {
    lenis.current?.scrollTo(0, { immediate: true })
  }, [caminho])

  return null
}
