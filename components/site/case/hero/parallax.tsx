'use client'

import { useEffect, useRef, type ReactNode } from 'react'

export default function HeroParallax({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const h = ref.current
    if (!h) return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const upd = () => {
      if (mq.matches) {
        h.style.setProperty('--hy', '0px')
        h.style.setProperty('--ty', '0px')
        return
      }
      const r = h.getBoundingClientRect()
      const s = Math.min(Math.max(-r.top, 0), h.offsetHeight)
      h.style.setProperty('--hy', (s * 0.7).toFixed(1) + 'px')
      let tt = 1e9
      h.querySelectorAll<HTMLElement>('.hero-txt h1,.hero-txt .hero-cap').forEach((e) => {
        let y = 0
        let n: HTMLElement | null = e
        while (n && n !== h) {
          y += n.offsetTop
          n = n.offsetParent as HTMLElement | null
        }
        if (y < tt) tt = y
      })
      const m = Math.max(0, Math.min(0.95, (h.offsetHeight - tt) / (0.25 * window.innerHeight)))
      h.style.setProperty('--ty', (s * m).toFixed(1) + 'px')
    }
    upd()
    window.addEventListener('scroll', upd, { passive: true })
    document.addEventListener('scroll', upd, { passive: true, capture: true })
    window.addEventListener('resize', upd)
    return () => {
      window.removeEventListener('scroll', upd)
      document.removeEventListener('scroll', upd, true)
      window.removeEventListener('resize', upd)
    }
  }, [])

  return (
    <section ref={ref} className="hero" style={{ ['--hy' as string]: '0.0px', ['--ty' as string]: '0.0px' }}>
      {children}
    </section>
  )
}
