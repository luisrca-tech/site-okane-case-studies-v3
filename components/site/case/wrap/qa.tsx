'use client'

import { useEffect, useRef, type CSSProperties } from 'react'

export type QaCard = { qn: string; p: string }
export type QaAns = { q: string; spk: string; ps: string[] }

function setDeck(cards: HTMLElement[], a: number) {
  cards.forEach((c, i) => {
    c.className = 'rcard ' + (i === a ? 's-cur' : i === a - 1 ? 's-past' : i === a + 1 ? 's-next' : 's-far')
  })
}

export default function Qa({ cards, answers }: { cards: QaCard[]; answers: QaAns[] }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const w = ref.current
    if (!w) return
    const upd = () => {
      const mob = window.matchMedia('(max-width:1040px)').matches
      const ans = Array.from(w.querySelectorAll<HTMLElement>('.qa-a-ans'))
      const cs = Array.from(w.querySelectorAll<HTMLElement>('.rcard'))
      const half = mob ? 34 : 41
      const l = w.querySelector('.qa-a-l') as HTMLElement
      const stick = w.querySelector('.qa-a-stick') as HTMLElement
      const line =
        (mob ? Math.max(l.getBoundingClientRect().bottom + 60, window.innerHeight * 0.45) : stick.getBoundingClientRect().top + 0.5) + half
      const D = mob ? 110 : 220
      let a = 0
      let f = 0
      ans.forEach((el, i) => {
        const t = el.getBoundingClientRect().top
        if (mob ? t < line : t <= line) a = i
        if (i > 0) f += Math.min(1, Math.max(0, 1 - (t - line) / D))
      })
      ans.forEach((el, i) => el.classList.toggle('is-on', i === a))
      setDeck(cs, a)
      const st = document.documentElement.classList.contains('static')
      cs.forEach((c, i) => {
        if (st) {
          c.style.transform = ''
          c.style.removeProperty('opacity')
          c.style.transition = ''
          c.style.zIndex = ''
          return
        }
        const d = Math.max(-1.2, Math.min(1.2, i - f))
        const ad = Math.min(1, Math.abs(d))
        c.style.transition = 'none'
        c.style.transform = mob
          ? `translateY(${(30 * d).toFixed(2)}px) rotateX(${(-60 * d).toFixed(2)}deg) scale(${(1 - 0.06 * ad).toFixed(3)})`
          : `translateY(${(92 * d).toFixed(2)}px) rotateX(${(-42 * d).toFixed(2)}deg) scale(${(1 - 0.1 * ad).toFixed(3)})`
        c.style.setProperty('opacity', (1 - ad).toFixed(3), 'important')
        c.style.zIndex = String(Math.round(10 - ad * 10))
      })
    }
    const setQh = () => {
      const st = w.querySelector('.qa-a-stick') as HTMLElement | null
      if (st && st.offsetHeight) w.style.setProperty('--qh', st.offsetHeight + 'px')
    }
    const checkStatic = () => document.documentElement.classList.toggle('static', window.innerHeight > 2400)
    const onResize = () => {
      checkStatic()
      setQh()
      upd()
    }
    checkStatic()
    setQh()
    upd()
    window.addEventListener('load', checkStatic)
    let last = ''
    let raf = 0
    const loop = () => {
      const a = w.querySelector('.qa-a-ans')
      const k = a ? Math.round(a.getBoundingClientRect().top) + ':' + window.innerHeight : ''
      if (k !== last) {
        last = k
        upd()
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    window.addEventListener('scroll', upd, { passive: true })
    document.addEventListener('scroll', upd, { passive: true, capture: true })
    window.addEventListener('resize', onResize)
    window.addEventListener('load', setQh)
    return () => {
      window.removeEventListener('scroll', upd)
      document.removeEventListener('scroll', upd, true)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('load', setQh)
      window.removeEventListener('load', checkStatic)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className="qa-a" ref={ref} style={{ '--qh': '300px' } as CSSProperties}>
      <div className="qa-a-l">
        <div className="qa-a-stick">
          <div className="deck">
            {cards.map((c, i) => (
              <div key={i} className={'rcard ' + (i === 0 ? 's-cur' : i === 1 ? 's-next' : 's-far')} data-i={i}>
                <span className="qn">{c.qn}</span>
                <p>{c.p}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="qa-a-r">
        {answers.map((a, i) => {
          const sp = a.q.indexOf(' ')
          return (
            <div key={i} className={'qa-a-ans' + (i === 0 ? ' is-on' : '')}>
              <p className="qa-a-q">
                <span className="qn">{sp < 0 ? a.q : a.q.slice(0, sp)}</span>
                {sp < 0 ? '' : a.q.slice(sp)}
              </p>
              <span className="spk">{a.spk}</span>
              {a.ps.map((t, j) => (
                <p key={j}>{t}</p>
              ))}
            </div>
          )
        })}
      </div>
    </div>
  )
}
