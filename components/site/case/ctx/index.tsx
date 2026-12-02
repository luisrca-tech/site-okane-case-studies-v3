import type { ItemCase } from '@/lib/site/colecoes/case'
import CtxBar from './ctx-bar'
import './ctx.css'

export default function SecaoCtx({ item }: { item: ItemCase }) {
  const c = item.campos
  const links = [c.ctx_ctx_in_ctx_nav_on, ...c.ctx_ctx_in_ctx_nav.map((e) => e.link)]
  return <CtxBar links={links} />
}
