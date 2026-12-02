import type { ItemCase } from '@/lib/site/colecoes/case'
import './sec-2.css'

export default function SecaoSec2({ item }: { item: ItemCase }) {
  const s = item.campos.sec.find((x) => x.stats_stat_1_b)
  if (!s) return null
  const stats = ([1, 2, 3, 4] as const)
    .map((n) => ({ b: s[`stats_stat_${n}_b`], span: s[`stats_stat_${n}_span`] }))
    .filter((x) => x.b)
  return (
    <section className="sec wrap stats-sec">
      <div className="chap-h">
        <p className="lbl">{s.chap_h_lbl}</p>
        <h3>{s.chap_h_h3}</h3>
        <span className="cnt">{s.chap_h_cnt}</span>
      </div>
      <div className="stats" data-n={stats.length}>
        {stats.map((x, i) => (
          <div className="stat" key={i}>
            <b>{x.b}</b>
            <span>{x.span}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
