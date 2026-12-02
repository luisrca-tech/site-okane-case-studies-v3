import type { ItemCase } from '@/lib/site/colecoes/case'
import { rotas } from '@/lib/site/colecoes/case'
import NextRunway from './runway'
import './next-wrap.css'

export default function SecaoNextWrap({ item }: { item: ItemCase }) {
  const c = item.campos
  const bg = c.next_wrap_next_hero_bg
  const i = rotas.indexOf(item.rota)
  const href = rotas[(i + 1) % rotas.length]
  const m = /^(.*?\d+\s*\/\s*\d+)\s*(.*?)\s*Keep scrolling/s.exec(c.next_wrap_next.texto)
  const eyebrow = m?.[1] ?? ''
  let resto = m?.[2] ?? ''
  if (resto.startsWith(bg.alt)) resto = resto.slice(bg.alt.length).trim()

  return (
    <NextRunway href={href}>
      <div
        className="hero-bg ph"
        role="img"
        aria-label={bg.alt}
        style={{ backgroundImage: `url(${bg.src})` }}
      />
      <div className="hero-shade" />
      <div className="hero-txt wrap">
        <div className="hero-l">
          <p className="nx-eb">{eyebrow}</p>
          <h2>{bg.alt}</h2>
        </div>
        <p className="hero-cap">{resto}</p>
      </div>
      <div className="next-hint wrap">
        <span className="nx-k">Keep scrolling</span>
        <i className="next-bar">
          <b />
        </i>
        <span className="nx-go">
          Open case <em>→</em>
        </span>
      </div>
    </NextRunway>
  )
}
