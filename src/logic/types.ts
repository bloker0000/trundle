import type { FeatureCollection, LineString, Point } from 'geojson'

export type Coordinate = [longitude: number, latitude: number]

export type RouteInstruction = {
  text: string
  sign: number
  distanceMeters: number
  durationSeconds: number
  // the instruction covers the route coordinates from startIndex up to endIndex
  startIndex: number
  endIndex: number
}

export type PlannedRoute = {
  distanceMeters: number
  durationSeconds: number
  coordinates: Coordinate[]
  instructions: RouteInstruction[]
}

export type ClosureCollection = FeatureCollection<LineString | Point, { blocksRoad: boolean }>

export type ChargerConnector = {
  powerKilowatts: number
  total: number
  available: number
}

export type ChargerProperties = {
  id: string
  address: string
  operator: string
  connectors: ChargerConnector[]
  distanceMeters: number
}

export type ChargerCollection = FeatureCollection<Point, ChargerProperties>
