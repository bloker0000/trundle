import { useEffect, useRef, useState } from 'react'
import type { Coordinate } from '../logic/types.ts'
import { lerpAngle, lerpCoordinate } from '../logic/motion.ts'
import { useReducedMotion } from './useReducedMotion.ts'

export type GlidingPoint = {
  coordinate: Coordinate
  headingDegrees: number
}

// the car reports where it is a few times a second. in between, the point moves at an even speed from where
// it is shown to the new position, so you see it drive instead of jump
export function useGlide(coordinate: Coordinate, headingDegrees: number, durationMilliseconds: number) {
  const isMotionReduced = useReducedMotion()
  const [shown, setShown] = useState<GlidingPoint>({ coordinate, headingDegrees })
  const shownRef = useRef(shown)
  const [longitude, latitude] = coordinate

  useEffect(() => {
    if (isMotionReduced) return
    const from = shownRef.current
    const to: GlidingPoint = { coordinate: [longitude, latitude], headingDegrees }
    const startedAt = performance.now()
    let frame = 0

    function step(now: number) {
      const share = Math.min(1, (now - startedAt) / durationMilliseconds)
      const next = {
        coordinate: lerpCoordinate(from.coordinate, to.coordinate, share),
        headingDegrees: lerpAngle(from.headingDegrees, to.headingDegrees, share),
      }
      shownRef.current = next
      setShown(next)
      if (share < 1) frame = requestAnimationFrame(step)
    }

    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [longitude, latitude, headingDegrees, durationMilliseconds, isMotionReduced])

  return isMotionReduced ? { coordinate, headingDegrees } : shown
}
