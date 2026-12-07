import type { RefObject } from 'react'
import type { Coordinate } from '../../logic/types.ts'
import { useGlide } from '../../hooks/useGlide.ts'
import { FIX_MILLISECONDS } from '../../services/car.ts'
import { FollowPosition } from './FollowPosition.tsx'
import { PositionMarker } from './PositionMarker.tsx'

// a little longer than the time between two positions, so the dot never stands still waiting
const EXTRA_MILLISECONDS = 20
const GLIDE_MILLISECONDS = FIX_MILLISECONDS + EXTRA_MILLISECONDS

type GlidingPositionProps = {
  coordinate: Coordinate
  headingDegrees: number | null
  // only while driving: the camera follows the same gliding point, so the dot stays put on the screen
  follow?: { isOn: boolean; zoom: number; visibleArea: RefObject<HTMLElement | null> }
}

export function GlidingPosition({ coordinate, headingDegrees, follow }: GlidingPositionProps) {
  const shown = useGlide(coordinate, headingDegrees ?? 0, GLIDE_MILLISECONDS)
  return (
    <>
      <PositionMarker
        coordinate={shown.coordinate}
        headingDegrees={headingDegrees === null ? null : shown.headingDegrees}
      />
      {follow && (
        <FollowPosition
          coordinate={shown.coordinate}
          bearingDegrees={shown.headingDegrees}
          isFollowing={follow.isOn}
          zoom={follow.zoom}
          visibleArea={follow.visibleArea}
        />
      )}
    </>
  )
}
