'use client'

import { type ReactNode, useEffect, useRef } from 'react'
import { DragRail } from '@/components/naranja/DragRail'

export function ShopRail({ children }: { children: ReactNode }) {
  const caixa = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const raiz = caixa.current
    const r = raiz?.querySelector<HTMLElement>('.shop-rail')
    const barra = raiz?.querySelector<HTMLElement>('.shop-prog i')
    const bs = raiz?.querySelectorAll<HTMLButtonElement>('.sa')
    if (!r || !barra || !bs || bs.length !== 2) return
    const prog = () => {
      if (!r.clientWidth) return
      const max = r.scrollWidth - r.clientWidth
      const vis = r.scrollWidth ? r.clientWidth / r.scrollWidth : 1
      barra.style.width = `${vis * 100}%`
      barra.style.left = `${max > 0 ? (r.scrollLeft / max) * (100 - vis * 100) : 0}%`
      bs[0].disabled = r.scrollLeft <= 1
      bs[1].disabled = r.scrollLeft >= max - 1
    }
    prog()
    r.addEventListener('scroll', prog, { passive: true })
    window.addEventListener('resize', prog)
    return () => {
      r.removeEventListener('scroll', prog)
      window.removeEventListener('resize', prog)
    }
  }, [])

  const nav = (d: number) => {
    const r = caixa.current?.querySelector<HTMLElement>('.shop-rail')
    const c = r?.querySelector<HTMLElement>('.sc')
    if (!r || !c) return
    const g = parseFloat(getComputedStyle(r).columnGap) || 32
    const w = c.offsetWidth + g
    const per = Math.max(1, Math.round((r.clientWidth + g) / w))
    r.scrollBy({ left: d * per * w, behavior: 'smooth' })
  }

  return (
    <div ref={caixa}>
      <DragRail rotulo="Products from this project" className="shop-rail">
        {children}
      </DragRail>
      <div className="shop-ft">
        <div className="shop-prog" aria-hidden="true">
          <i />
        </div>
        <div className="shop-arr">
          <button type="button" className="sa" onClick={() => nav(-1)} aria-label="Previous products" disabled>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 8H2M6.5 3.5L2 8l4.5 4.5" /></svg>
          </button>
          <button type="button" className="sa" onClick={() => nav(1)} aria-label="Next products">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 8h12M9.5 3.5L14 8l-4.5 4.5" /></svg>
          </button>
        </div>
      </div>
    </div>
  )
}
