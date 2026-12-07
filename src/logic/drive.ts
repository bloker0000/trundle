import type { RouteMeasure } from './route-progress.ts'
import type { Coordinate } from './types.ts'

// how far you are after some time on the road. every step of the route has its own pace,
// so the car crawls through a town and speeds up outside it
export function getMetersAfter(measure: RouteMeasure, seconds: number): number {
  let secondsLeft = seconds
  for (const { durationSeconds, startIndex, endIndex } of measure.route.instructions) {
    if (secondsLeft < durationSeconds) {
      const startMeters = measure.distanceAt[startIndex]
      return startMeters + (measure.distanceAt[endIndex] - startMeters) * (secondsLeft / durationSeconds)
    }
    secondsLeft -= durationSeconds
  }
  return measure.distanceAt[measure.distanceAt.length - 1]
}

export function getCoordinateAfter(measure: RouteMeasure, seconds: number): Coordinate {
  return measure.ruler.along(measure.route.coordinates, getMetersAfter(measure, seconds)) as Coordinate
}
