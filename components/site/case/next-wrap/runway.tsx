'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, type ReactNode } from 'react'

export default function NextRunway({ href, children }: { href: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const router = useRouter()

  useEffect(() => {
    const w = ref.current
    if (!w) return
    router.prefetch(href)
    let navegou = false
    const upd = () => {
      const run = w.offsetHeight - window.innerHeight
      if (run <= 0) return
      const prog = Math.min(1, Math.max(0, -w.getBoundingClientRect().top / run))
      w.style.setProperty('--np', prog.toFixed(3))
      if (prog >= 0.995 && !navegou && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        navegou = true
        router.push(href)
      }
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
  }, [href, router])

  return (
    <div ref={ref} className="next-wrap" style={{ ['--np' as string]: '0.000' }}>
      <Link href={href} className="next">
        {children}
      </Link>
    </div>
  )
}
