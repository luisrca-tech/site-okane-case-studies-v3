'use client'

import { useSyncExternalStore, type ReactNode } from 'react'

const sub = () => () => {}

export default function ShareLinks({ icones, rotulos }: { icones: ReactNode[]; rotulos: string[] }) {
  const url = useSyncExternalStore(sub, () => window.location.href, () => '')
  const u = encodeURIComponent(url)
  const hrefs = [
    `https://www.facebook.com/sharer/sharer.php?u=${u}`,
    `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
    `https://x.com/intent/post?url=${u}`,
    `mailto:?body=${u}`,
  ]
  return (
    <div className="share-i">
      {hrefs.map((h, i) => (
        <a key={i} href={h} aria-label={rotulos[i]} target={i < 3 ? '_blank' : undefined} rel="noopener noreferrer">
          {icones[i]}
        </a>
      ))}
    </div>
  )
}
