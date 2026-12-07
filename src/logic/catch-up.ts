import { getShortestTurn, lerp } from './motion.ts'
import type { Coordinate } from './types.ts'

export type Padding = { top: number; bottom: number; left: number; right: number }

export type CameraView = {
  center: Coordinate
  bearing: number
  zoom: number
  pitch: number
  padding: Padding
}

export type FollowedPoint = {
  coordinate: Coordinate
  bearingDegrees: number
}

type CatchUp = {
  // the camera and the point it goes to, at the moment it left
  from: CameraView
  pointThen: FollowedPoint
  // the point moves on in the meantime
  pointNow: FollowedPoint
  goal: Pick<CameraView, 'zoom' | 'pitch' | 'padding'>
}

// where the camera is after a share of the way to a point that keeps moving. at 1 it is on the point
export function getCatchUpView({ from, pointThen, pointNow, goal }: CatchUp, share: number): CameraView {
  const zoom = lerp(from.zoom, goal.zoom, share)
  // the gap closes as you see it on the screen, and there zooming in makes it bigger
  const gapLeft = (1 - share) * 2 ** (from.zoom - zoom)
  const turnLeft = (1 - share) * getShortestTurn(pointThen.bearingDegrees, from.bearing)
  return {
    center: [
      pointNow.coordinate[0] + (from.center[0] - pointThen.coordinate[0]) * gapLeft,
      pointNow.coordinate[1] + (from.center[1] - pointThen.coordinate[1]) * gapLeft,
    ],
    bearing: pointNow.bearingDegrees + turnLeft,
    zoom,
    pitch: lerp(from.pitch, goal.pitch, share),
    padding: {
      top: lerp(from.padding.top, goal.padding.top, share),
      bottom: lerp(from.padding.bottom, goal.padding.bottom, share),
      left: lerp(from.padding.left, goal.padding.left, share),
      right: lerp(from.padding.right, goal.padding.right, share),
    },
  }
}
