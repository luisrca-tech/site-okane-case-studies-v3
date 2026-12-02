import type { ReactNode } from 'react'
import { RouteTransition } from '@/components/naranja/RouteTransition'

/** Remounts on every navigation: the RouteTransition pattern crossfades pages. */
export default function Template({ children }: { children: ReactNode }) {
  return <RouteTransition>{children}</RouteTransition>
}
