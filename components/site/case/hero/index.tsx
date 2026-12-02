import type { ItemCase } from '@/lib/site/colecoes/case'
import HeroParallax from './parallax'
import './hero.css'

export default function SecaoHero({ item }: { item: ItemCase }) {
  const c = item.campos
  const bg = c.hero_hero_bg
  return (
    <HeroParallax>
      <div
        className="hero-bg ph"
        role="img"
        aria-label={bg.alt}
        style={{ backgroundImage: `url(${bg.src})` }}
      />
      <div className="hero-shade" />
      <div className="hero-txt wrap">
        <div className="hero-l">
          <h1>{c.hero_hero_txt_hero_l_h1}</h1>
        </div>
        <p className="hero-cap">{c.hero_hero_txt_hero_cap}</p>
      </div>
    </HeroParallax>
  )
}
