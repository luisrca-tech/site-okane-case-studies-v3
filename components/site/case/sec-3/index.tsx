import type { ItemCase } from '@/lib/site/colecoes/case'
import { ShopRail } from './shop'
import './sec-3.css'

function classeTag(t: string) {
  const s = t.toLowerCase()
  if (s.includes('render')) return 'tag-renders'
  if (s.includes('blueprint')) return 'tag-blueprint'
  if (s.includes('homepage')) return 'tag-homepages'
  return ''
}

export default function SecaoSec3({ item }: { item: ItemCase }) {
  const s = item.campos.sec.find((x) => x.wrap_sec_h_serif_l)
  if (!s) return null
  const cards = Array.from({ length: 10 }, (_, i) => i + 1)
    .map((n) => ({
      img: s[`wrap_shop_rail_sc_${n}_sc_img_ph` as 'wrap_shop_rail_sc_1_sc_img_ph'],
      tag: s[`wrap_shop_rail_sc_${n}_sc_img_tag` as 'wrap_shop_rail_sc_1_sc_img_tag'],
      h5: s[`wrap_shop_rail_sc_${n}_sc_row_div_h5` as 'wrap_shop_rail_sc_1_sc_row_div_h5'],
      price: s[`wrap_shop_rail_sc_${n}_sc_row_div_price` as 'wrap_shop_rail_sc_1_sc_row_div_price'],
    }))
    .filter((c) => c.h5)
  return (
    <section className="sec shop-band">
      <div className="wrap">
        <div className="sec-h">
          <h2 className="serif-l">{s.wrap_sec_h_serif_l}</h2>
          <p>{s.wrap_sec_h_p}</p>
          {s.wrap_sec_h_btn && (
            <a href={s.wrap_sec_h_btn.href} className="btn btn-y push">
              {s.wrap_sec_h_btn.texto}
            </a>
          )}
        </div>
        <ShopRail>
          {cards.map((c, i) => (
            <article className="sc" key={i}>
              <div className="sc-img">
                <div
                  className="ph"
                  role="img"
                  aria-label={c.img?.alt}
                  style={{ ...c.img?.estilo, backgroundImage: c.img ? `url(${c.img.src})` : undefined }}
                />
                {/video/i.test(c.h5 ?? '') && (
                  <span className="rc-play" aria-hidden="true">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z" /></svg>
                  </span>
                )}
                {c.tag && <span className={`tag ${classeTag(c.tag)}`}>{c.tag}</span>}
              </div>
              <div className="sc-row">
                <div>
                  <h5>{c.h5}</h5>
                  <span className="price">{c.price}</span>
                </div>
                <button type="button" className="sq" aria-label={`Add ${c.h5} to cart`}>
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M8 3v10M3 8h10" /></svg>
                </button>
              </div>
            </article>
          ))}
        </ShopRail>
      </div>
    </section>
  )
}
