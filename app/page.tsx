/** This route only redirects (Mapa do site: `redireciona_para`, ADR-033). */
import { redirect } from 'next/navigation'

export default function Redirecionar() {
  redirect('/case/aera')
}
