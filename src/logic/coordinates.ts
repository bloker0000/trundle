import type { Coordinate } from './types.ts'

const MAX_LONGITUDE = 180
const MAX_LATITUDE = 90
// six decimals is about 10 cm, more than a gps fix can tell
const COORDINATE_DECIMALS = 6

// reads "longitude,latitude", like "4.2668,51.9196", the way coordinates travel in urls
export function parseCoordinate(text: string | null | undefined): Coordinate | null {
  if (!text) return null
  const parts = text.split(',').map(Number)
  if (parts.length !== 2) return null
  const [longitude, latitude] = parts
  if (!Number.isFinite(longitude) || !Number.isFinite(latitude)) return null
  if (Math.abs(longitude) > MAX_LONGITUDE || Math.abs(latitude) > MAX_LATITUDE) return null
  return [longitude, latitude]
}

export function formatCoordinate([longitude, latitude]: Coordinate): string {
  return `${longitude.toFixed(COORDINATE_DECIMALS)},${latitude.toFixed(COORDINATE_DECIMALS)}`
}
