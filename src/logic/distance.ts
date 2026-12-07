import CheapRuler from 'cheap-ruler'
import type { Coordinate } from './types.ts'

// in a straight line, a route over the road is always longer
export function getStraightDistanceMeters(from: Coordinate, to: Coordinate): number {
  return new CheapRuler(from[1], 'meters').distance(from, to)
}
