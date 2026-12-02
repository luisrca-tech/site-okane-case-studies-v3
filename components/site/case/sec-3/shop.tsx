'use client'

import { type ReactNode, createContext, useContext, useEffect, useRef, useState } from 'react'
import { DragRail } from '@/components/naranja/DragRail'

const Carrinho = createContext<{ add: Set<number>; toggle: (i: number) => void; all: () => void; todos: boolean }>({
  add: new Set(),
  toggle: () => {},
  all: () => {},
  todos: false,
})

export function CarrinhoProvider({ total, children }: { total: number; children: ReactNode }) {
  const [add, setAdd] = useState<Set<number>>(new Set())
  const toggle = (i: number) =>
    setAdd((p) => {
      const n = new Set(p)
      if (n.has(i)) n.delete(i)
      else n.add(i)
      return n
    })
  const all = () => setAdd(new Set(Array.from({ length: total }, (_, i) => i)))
  return <Carrinho.Provider value={{ add, toggle, all, todos: total > 0 && add.size === total }}>{children}</Carrinho.Provider>
}

export function AddTodos({ href, texto }: { href: string; texto: string }) {
  const c = useContext(Carrinho)
  return (
    <a
      href={href}
      className="btn btn-y push"
      role="button"
      aria-live="polite"
      onClick={(e) => {
        e.preventDefault()
        c.all()
      }}
    >
      {c.todos ? 'Added to cart' : texto}
    </a>
  )
}

export function AddBtn({ i, nome }: { i: number; nome: string }) {
  const c = useContext(Carrinho)
  const on = c.add.has(i)
  return (
    <button
      type="button"
      className="sq"
      aria-pressed={on}
      aria-label={`${on ? 'Remove' : 'Add'} ${nome} ${on ? 'from' : 'to'} cart`}
      onClick={() => c.toggle(i)}
    >
      {on ? (
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8.5l3.5 3.5L13 4.5" /></svg>
      ) : (
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M8 3v10M3 8h10" /></svg>
      )}
    </button>
  )
}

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
