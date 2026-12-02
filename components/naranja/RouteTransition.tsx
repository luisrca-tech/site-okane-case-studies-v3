/**
 * RouteTransition — pattern `route-transition`.
 * Activation: a Mapa do site transition with effect View Transition or fade between pages. Used
 * by app/template.tsx, which remounts on every navigation, so the old and new page crossfade
 * (React <ViewTransition>, built into Next.js 16 App Router navigations). Browsers without
 * the View Transitions API swap instantly; prefers-reduced-motion zeroes the animation
 * (globals.css). Remove the wrapper from template.tsx when the HTML changes pages with no effect.
 */
import { type ReactNode, ViewTransition } from 'react'

export function RouteTransition({ children }: { children: ReactNode }) {
  return <ViewTransition default="auto">{children}</ViewTransition>
}
