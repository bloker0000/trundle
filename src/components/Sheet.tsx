import type { ReactNode } from 'react'
import styles from './Sheet.module.css'
import { SheetTransition } from './transitions.tsx'

type SheetProps = {
  label: string
  children: ReactNode
  className?: string
}

// the white panel at the bottom of a map screen, the same everywhere, and it morphs from one screen into the next
export function Sheet({ label, children, className }: SheetProps) {
  return (
    <SheetTransition>
      <section className={className ? `${styles.sheet} ${className}` : styles.sheet} aria-label={label}>
        {children}
      </section>
    </SheetTransition>
  )
}
