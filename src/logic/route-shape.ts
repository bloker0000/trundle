import CheapRuler from 'cheap-ruler'
import type { Coordinate } from './types.ts'

function createRuler(coordinates: Coordinate[]) {
  return new CheapRuler(coordinates[0][1], 'meters')
}

// the white dashes on the route are real pieces of line measured on the ground, like road markings.
// the map has a dashed line style, but that froze browsers that draw the map without a graphics chip
export function cutIntoDashes(coordinates: Coordinate[], dashMeters: number, gapMeters: number): Coordinate[][] {
  if (coordinates.length < 2) return []
  const ruler = createRuler(coordinates)
  const length = ruler.lineDistance(coordinates)
  const dashes: Coordinate[][] = []
  for (let start = 0; start < length; start += dashMeters + gapMeters) {
    dashes.push(ruler.lineSliceAlong(start, Math.min(start + dashMeters, length), coordinates))
  }
  return dashes
}

// the first part of the route, from the start up to a share of its length, for a route that draws itself
export function takeRouteStart(coordinates: Coordinate[], share: number): Coordinate[] {
  if (share >= 1 || coordinates.length < 2) return coordinates
  const ruler = createRuler(coordinates)
  return ruler.lineSliceAlong(0, ruler.lineDistance(coordinates) * Math.max(0, share), coordinates)
}
