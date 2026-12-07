import { getStraightDistanceMeters } from './distance.ts'
import type { Coordinate } from './types.ts'

export type Place = {
  label: string
  coordinate: Coordinate
}

// "Slot Zeist, Zeist": the name goes on the first line, the town under it
export function splitPlaceLabel(label: string): { main: string; detail: string } {
  const commaIndex = label.indexOf(',')
  if (commaIndex === -1) return { main: label, detail: '' }
  return { main: label.slice(0, commaIndex), detail: label.slice(commaIndex + 1).trim() }
}

export function isSameSpot(first: Coordinate, second: Coordinate): boolean {
  return first[0] === second[0] && first[1] === second[1]
}

export function findNearestPlace<Found extends Place>(places: Found[], coordinate: Coordinate): Found {
  return places.reduce((nearest, place) =>
    getStraightDistanceMeters(place.coordinate, coordinate) < getStraightDistanceMeters(nearest.coordinate, coordinate)
      ? place
      : nearest,
  )
}

export function searchPlaces<Found extends Place>(places: Found[], query: string): Found[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  return places.filter((place) => words.every((word) => place.label.toLowerCase().includes(word)))
}
