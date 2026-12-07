import { ViewTransition, type ReactNode } from 'react'

// screens change with view transitions, the animations themselves are in src/styles/global.css.
// react only animates what sits in one of these, everything else would swap at once.
// the bar at the top and the sheet at the bottom have the same name on every screen, so they morph into the next

export function TopBarTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition name="top-bar" share="morph" update="morph" enter="drop" exit="lift">
      {children}
    </ViewTransition>
  )
}

export function SheetTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition name="sheet" share="morph" update="morph" enter="rise" exit="sink">
      {children}
    </ViewTransition>
  )
}

// the map buttons and the credit move with the sheet, without this they would fade out and in elsewhere
export function MapControlTransition({ name, children }: { name: string; children: ReactNode }) {
  return (
    <ViewTransition name={name} share="morph" update="morph">
      {children}
    </ViewTransition>
  )
}

// the panels of a map screen. the map itself lies under every screen and never takes part.
// what the next map screen does not have fades out, and under a page that opens they hold still until it covers them
export function MapScreenTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition name="map-screen" default="none" share="fade" exit="hold">
      {children}
    </ViewTransition>
  )
}

// a full page like the search comes up over the map, and goes back down when you leave it
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition name="page" default="none" enter="page-in" exit="page-out">
      {children}
    </ViewTransition>
  )
}
