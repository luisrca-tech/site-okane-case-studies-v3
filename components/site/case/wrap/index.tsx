import type { CSSProperties, ReactNode } from 'react'
import type { ItemCase } from '@/lib/site/colecoes/case'
import Qa, { type QaAns, type QaCard } from './qa'
import './wrap.css'

type Img = { src: string; alt: string; estilo?: Record<string, string | number> }
type Rec = Record<string, unknown>
type Chap = ItemCase['campos']['wrap_iv_body_chap'][number]
type Mod = ItemCase['campos']['wrap_iv_body_mod'][number]

function Ph({ img, extra }: { img: Img; extra?: CSSProperties }) {
  return (
    <div
      className="ph"
      role="img"
      aria-label={img.alt}
      style={{ ...(img.estilo as CSSProperties), ...extra, backgroundImage: `url(${img.src})` }}
    />
  )
}

function Capitulo({ c }: { c: Chap }) {
  const r = c as Rec
  const cards: QaCard[] = []
  for (let n = 1; r[`qa_a_qa_a_l_qa_a_stick_deck_rcard_${n}_qn`] !== undefined; n++) {
    cards.push({
      qn: r[`qa_a_qa_a_l_qa_a_stick_deck_rcard_${n}_qn`] as string,
      p: r[`qa_a_qa_a_l_qa_a_stick_deck_rcard_${n}_p`] as string,
    })
  }
  const answers: QaAns[] = []
  for (let n = 1; r[`qa_a_qa_a_r_qa_a_ans_${n}_qa_a_q`] !== undefined; n++) {
    const base = `qa_a_qa_a_r_qa_a_ans_${n}`
    const ps: string[] = []
    if (typeof r[`${base}_p`] === 'string') ps.push(r[`${base}_p`] as string)
    for (let m = 1; typeof r[`${base}_p_${m}`] === 'string'; m++) ps.push(r[`${base}_p_${m}`] as string)
    answers.push({ q: r[`${base}_qa_a_q`] as string, spk: (r[`${base}_spk`] as string) ?? '', ps })
  }
  return (
    <section className="chap" data-part={c.chap_h_lbl.replace(/\D+/g, '')}>
      <div className="chap-h">
        <p className="lbl">{c.chap_h_lbl}</p>
        <h3>{c.chap_h_h3}</h3>
        <span className="cnt">{c.chap_h_cnt}</span>
      </div>
      <Qa cards={cards} answers={answers} />
    </section>
  )
}

function TextoDoModulo({ m }: { m: Mod }) {
  const link = m.mod_h_mod_t_lnk
  let t = m.mod_h_mod_t ?? ''
  if (link && t.endsWith(link.texto)) t = t.slice(0, t.length - link.texto.length)
  let bold = m.mod_h_mod_t_b
  let rest = t
  if (bold) {
    if (rest.startsWith(bold)) rest = rest.slice(bold.length)
  } else {
    const hit = /^([\s\S]+?[.!?][”"]?)(?:\s+([\s\S]*))?$/.exec(t)
    if (hit) {
      bold = hit[1]
      rest = hit[2] ? ' ' + hit[2] : ''
    }
  }
  return (
    <p className="mod-t">
      {bold && <b>{bold}</b>}
      {rest}
      {link && (
        <a href={link.href} className="lnk lnk-b">
          {link.texto}
          <svg className="out" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M6 6v2h8.59L5 17.59 6.41 19 16 9.41V18h2V6z" />
          </svg>
        </a>
      )}
    </p>
  )
}

type Grupo = { tipo: 'full' | 'cols' | 'cell' | 'docs' | 'browser'; imgs: Img[]; legendas: string[]; vlbl?: string; barra?: string }

function grupos(m: Mod): Grupo[] {
  const mapa = new Map<string, Grupo>()
  const pega = (chave: string, tipo: Grupo['tipo']) => {
    let g = mapa.get(chave)
    if (!g) {
      g = { tipo, imgs: [], legendas: [] }
      mapa.set(chave, g)
    }
    return g
  }
  for (const [k, v] of Object.entries(m as Rec)) {
    if (k.startsWith('mod_h_')) continue
    if (k === 'g_full_ph') pega('full', 'full').imgs.push(v as Img)
    else if (k === 'g_full_vlbl') pega('full', 'full').vlbl = v as string
    else if (/^g_cols_cell_\d+_ph$/.test(k)) pega('cell', 'cell').imgs.push(v as Img)
    else if (/^g_cols_cell_\d+_figcaption$/.test(k)) pega('cell', 'cell').legendas.push(v as string)
    else if (/^g_cols_\d+_ph_\d+$/.test(k)) pega('cols' + k.split('_')[2], 'cols').imgs.push(v as Img)
    else if (/^g_cols_ph(_\d+)?$/.test(k)) pega('cols', 'cols').imgs.push(v as Img)
    else if (/^g_docs_doc(_\d+)?_ph$/.test(k)) pega('docs', 'docs').imgs.push(v as Img)
    else if (k === 'browser_bbar_span') pega('browser', 'browser').barra = v as string
    else if (k === 'browser_ph') pega('browser', 'browser').imgs.push(v as Img)
  }
  return [...mapa.values()]
}

function Modulo({ m }: { m: Mod }) {
  return (
    <section className="mod">
      <div className="mod-h">
        <p className="lbl">{m.mod_h_lbl}</p>
        <TextoDoModulo m={m} />
      </div>
      {grupos(m).map((g, i): ReactNode => {
        if (g.tipo === 'full')
          return g.vlbl ? (
            <div key={i} className="g-full video">
              <Ph img={g.imgs[0]} />
              <span className="play" aria-hidden="true">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5.5v13l11-6.5z" />
                </svg>
              </span>
              <span className="vlbl">{g.vlbl}</span>
            </div>
          ) : (
            <div key={i} className="g-full">
              <Ph img={g.imgs[0]} />
            </div>
          )
        if (g.tipo === 'cols')
          return (
            <div key={i} className="g-cols" style={{ gridTemplateColumns: 'repeat(12,minmax(0,1fr))' }}>
              {g.imgs.map((img, j) => (
                <Ph key={j} img={img} />
              ))}
            </div>
          )
        if (g.tipo === 'cell')
          return (
            <div key={i} className="g-cols" style={{ gridTemplateColumns: `repeat(${g.imgs.length},minmax(0,1fr))` }}>
              {g.imgs.map((img, j) => (
                <figure key={j} className="cell">
                  <Ph img={img} />
                  <figcaption>{g.legendas[j]}</figcaption>
                </figure>
              ))}
            </div>
          )
        if (g.tipo === 'docs')
          return (
            <div key={i} className="g-docs">
              {g.imgs.map((img, j) => (
                <Ph key={j} img={img} />
              ))}
            </div>
          )
        return (
          <div key={i} className="browser">
            <div className="bbar">
              <span>{g.barra}</span>
            </div>
            <Ph img={g.imgs[0]} />
          </div>
        )
      })}
    </section>
  )
}

export default function SecaoWrap({ item }: { item: ItemCase }) {
  const c = item.campos
  const cont: Record<string, number> = {}
  const proximo = <T,>(lista: T[], nome: string) => lista[(cont[nome] = (cont[nome] ?? -1) + 1)]
  const campos = c as unknown as Rec
  return (
    <div className="wrap iv">
      <div className="iv-body">
        {c.wrap_iv_body_ordem.map(({ bloco }, i) => {
          const v = campos[bloco]
          if (Array.isArray(v)) {
            const e = proximo(v, bloco)
            if (!e) return null
            return bloco.endsWith('_chap') ? <Capitulo key={i} c={e as Chap} /> : <Modulo key={i} m={e as Mod} />
          }
          if (typeof v === 'string') return <p key={i} className="signoff">{v}</p>
          return (
            <section key={i} className="pq-sec">
              <figure className="pq">
                <div className="pq-top">
                  <span>{c.wrap_iv_body_pq_sec_pq_pq_top_span}</span>
                </div>
                <div className="pq-body">
                  <blockquote>{c.wrap_iv_body_pq_sec_pq_pq_body_blockquote}</blockquote>
                  <figcaption>
                    <span className="pq-av" aria-hidden="true">
                      {c.wrap_iv_body_pq_sec_pq_pq_body_figcaption_pq_av}
                    </span>
                    <span className="pq-who">
                      <b>{c.wrap_iv_body_pq_sec_pq_pq_body_figcaption_pq_who_b}</b>
                      <em>{c.wrap_iv_body_pq_sec_pq_pq_body_figcaption_pq_who_em}</em>
                    </span>
                  </figcaption>
                </div>
              </figure>
            </section>
          )
        })}
      </div>
    </div>
  )
}
