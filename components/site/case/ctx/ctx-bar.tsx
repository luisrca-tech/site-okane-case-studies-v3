'use client'

import { useEffect, useRef } from 'react'

type Lk = { href: string; texto: string }
type LenisLike = { scrollTo: (y: number, o: object) => void }

function targets(): (Element | null)[] {
  return [
    document.querySelector('.s2'),
    ...Array.from(document.querySelectorAll('.chap')),
    document.querySelector('.stats-sec'),
    document.querySelector('.shop-band'),
  ]
}

export default function CtxBar({ links }: { links: Lk[] }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const c = ref.current
    if (!c) return
    const upd = () => {
      const h = document.querySelector('.sh') as HTMLElement | null
      const hero = document.querySelector('.hero')
      const nw = document.querySelector('.next-wrap')
      const nt = nw ? nw.getBoundingClientRect().top : 1e9
      const hb0 = hero ? hero.getBoundingClientRect().bottom : window.innerHeight - window.pageYOffset
      const on = hb0 <= (h ? h.offsetHeight : 0) + 1 && nt > window.innerHeight * 0.97
      c.classList.toggle('on', on)
      c.setAttribute('aria-hidden', on ? 'false' : 'true')
      if (!on) return
      const probe = window.innerHeight * 0.4
      let idx = 0
      targets().forEach((t, i) => {
        if (t && t.getBoundingClientRect().top <= probe) idx = i
      })
      const nav = c.querySelector('.ctx-nav') as HTMLElement
      nav.querySelectorAll('a').forEach((a, i) => {
        const o = i === idx
        if (a.classList.contains('on') !== o) {
          a.classList.toggle('on', o)
          if (o) {
            a.setAttribute('aria-current', 'location')
            if (nav.scrollWidth > nav.clientWidth + 2)
              nav.scrollTo({ left: Math.max(0, a.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2), behavior: 'smooth' })
          } else a.removeAttribute('aria-current')
        }
      })
      const hb = hb0
      const wt = nw ? nw.getBoundingClientRect().top : hb + window.innerHeight * 3
      const total = Math.max(1, wt - hb - window.innerHeight)
      const pos = Math.min(1, Math.max(0, (0 - hb) / total))
      c.style.setProperty('--cp', pos.toFixed(3))
    }
    let raf = 0
    const loop = () => {
      upd()
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  const go = (e: React.MouseEvent, i: number) => {
    e.preventDefault()
    const t = targets()[i]
    if (!t) return
    const hh = (document.querySelector('.sh') as HTMLElement | null)?.offsetHeight ?? 0
    const sp = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sp')) || 80
    const off = i === 0 ? Math.max(0, hh - sp) : hh + 24
    const y = t.getBoundingClientRect().top + window.pageYOffset - off
    const L = (window as unknown as { LENIS?: LenisLike }).LENIS
    if (L) {
      const dist = Math.abs(y - window.pageYOffset)
      L.scrollTo(Math.max(0, y), {
        duration: Math.min(2.4, Math.max(1, 0.9 + dist / 3500)),
        easing: (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
      })
    } else window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' })
  }

  return (
    <div className="ctx" aria-hidden="true" ref={ref}>
      <div className="ctx-in wrap">
        <nav className="ctx-nav" aria-label="Chapters">
          {links.map((l, i) => (
            <a key={i} href={l.href} className={i === 0 ? 'on' : ''} onClick={(e) => go(e, i)}>
              {l.texto}
            </a>
          ))}
        </nav>
      </div>
      <i className="ctx-bar">
        <b />
      </i>
    </div>
  )
}
