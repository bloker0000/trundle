import { useLayoutEffect, useState } from 'react'
import { easeOutCubic } from '../logic/motion.ts'
import { useReducedMotion } from './useReducedMotion.ts'

// goes from 0 to 1 each time the thing behind key changes, for a line that draws itself
export function useDrawProgress(key: unknown, durationMilliseconds: number): number {
  const isAnimated = !useReducedMotion()
  const [progress, setProgress] = useState(isAnimated ? 0 : 1)
  const [drawnKey, setDrawnKey] = useState(key)

  // a new key starts at 0 in this same render, so the whole new line never flashes up first
  if (drawnKey !== key) {
    setDrawnKey(key)
    setProgress(isAnimated ? 0 : 1)
  }

  // a plain effect waits for the panels to finish moving, then the line would come in after the camera
  useLayoutEffect(() => {
    if (!isAnimated) return
    let startedAt: number | null = null
    let frame = 0

    function step(now: number) {
      startedAt ??= now
      const share = Math.min(1, (now - startedAt) / durationMilliseconds)
      setProgress(easeOutCubic(share))
      if (share < 1) frame = requestAnimationFrame(step)
    }

    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [key, durationMilliseconds, isAnimated])

  return isAnimated ? progress : 1
}
