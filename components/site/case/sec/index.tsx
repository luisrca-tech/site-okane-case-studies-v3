import Link from 'next/link'
import { rotas, type ItemCase } from '@/lib/site/colecoes/case'
import ShareLinks from './share'
import './sec.css'

const ICONES = [
  <svg key="fb" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4.2V10H7v4h3v8h4v-8h3l1-4h-4V8.6c0-.4.3-.6.6-.6z" /></svg>,
  <svg key="in" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M4 9h4v12H4zM6 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM10 9h3.8v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.4 2.6 4.4 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21h-4z" /></svg>,
  <svg key="x" width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 3h3.2l-7 8 8.3 10h-6.5l-5-6.2L4.8 21H1.6l7.5-8.6L1.2 3h6.6l4.6 5.7zm-1.1 16h1.8L6.7 4.9H4.8z" /></svg>,
  <svg key="mail" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="M3.5 6l8.5 7 8.5-7" /></svg>,
]
const ROTULOS = ['Facebook', 'LinkedIn', 'X', 'Email']

function Investimento({ texto }: { texto: string }) {
  const marca = 'See list'
  const i = texto.indexOf(marca)
  if (i < 0) return <>{texto}</>
  const itens = texto
    .slice(i + marca.length)
    .split(/(?<=[a-z0-9])(?=[A-Z])/)
    .filter(Boolean)
  return (
    <>
      {texto.slice(0, i)}
      <details>
        <summary>{marca}</summary>
        <ul>
          {itens.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </details>
    </>
  )
}

export default function SecaoSec({ item }: { item: ItemCase }) {
  const s = item.campos.sec[0]
  if (!s) return null
  const dl = [1, 2, 3, 4, 5].map((n) => {
    const k = s as Record<string, unknown>
    return { dt: k[`ov_ov_l_dl_div_${n}_dt`] as string | undefined, dd: k[`ov_ov_l_dl_div_${n}_dd`] as string | undefined }
  })
  const p = s.iv_s_p ?? ''
  const v = p.indexOf(',')
  return (
    <section className="sec s2 wrap">
      <nav className="crumbs2" aria-label="Breadcrumb">
        {s.crumbs2_a_1 && <Link href="/">{s.crumbs2_a_1.texto}</Link>}
        <span>{s.crumbs2_span}</span>
        {s.crumbs2_a_2 && <Link href={rotas[0]}>{s.crumbs2_a_2.texto}</Link>}
      </nav>
      <div className="ov">
        <div className="ov-l">
          <dl>
            {dl.map(
              (d, i) =>
                d.dt && (
                  <div key={i}>
                    <dt>{d.dt}</dt>
                    <dd>{i === 4 ? <Investimento texto={d.dd ?? ''} /> : d.dd}</dd>
                  </div>
                ),
            )}
          </dl>
          <div className="share">
            <p className="lbl">{s.ov_ov_l_share_lbl}</p>
            <ShareLinks icones={ICONES} rotulos={ROTULOS} />
          </div>
        </div>
        <div className="ov-r">
          <h2>{s.ov_ov_r_h2}</h2>
          <p>{s.ov_ov_r_p_1}</p>
          {s.ov_ov_r_p_2 && <p>{s.ov_ov_r_p_2}</p>}
          {s.ov_ov_r_p_3 && <p>{s.ov_ov_r_p_3}</p>}
        </div>
      </div>
      <div className="iv-s">
        <span className="av">{s.iv_s_av}</span>
        <p>
          {v < 0 ? p : (
            <>
              <b>{p.slice(0, v)}</b>
              {p.slice(v)}
            </>
          )}
        </p>
        <span className="iv-s-m">{s.iv_s_iv_s_m}</span>
      </div>
    </section>
  )
}
