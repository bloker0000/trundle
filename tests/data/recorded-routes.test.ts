import { readFileSync } from 'node:fs'
import polyline from '@mapbox/polyline'
import { describe, expect, it } from 'vitest'
import { places } from '../../src/data/places.ts'
import { formatCoordinate } from '../../src/logic/coordinates.ts'
import type { ChargerCollection, Coordinate } from '../../src/logic/types.ts'

type Recorded = { path: string; instructions: { endIndex: number }[] }

const read = <Data>(file: string) => JSON.parse(readFileSync(`public/recorded/${file}`, 'utf8')) as Data

function checkRoutesTo(destination: Coordinate) {
  const routes = read<Record<string, Recorded>>(`routes/${formatCoordinate(destination)}.json`)
  for (const { coordinate, label } of places) {
    if (formatCoordinate(coordinate) === formatCoordinate(destination)) continue
    const route = routes[formatCoordinate(coordinate)]
    expect(route, `${label} to ${formatCoordinate(destination)}`).toBeDefined()
    expect(route.instructions.at(-1)?.endIndex).toBe(polyline.decode(route.path).length - 1)
  }
}

describe('the recorded routes', () => {
  it('go from every place to every other place', () => {
    places.forEach(({ coordinate }) => checkRoutesTo(coordinate))
  })

  it('go from every place to every charger', () => {
    const chargers = read<Record<string, ChargerCollection>>('chargers.json')
    for (const { coordinate } of places) {
      const { features } = chargers[formatCoordinate(coordinate)]
      expect(features.length).toBeGreaterThan(0)
      features.forEach(({ geometry }) => checkRoutesTo(geometry.coordinates as Coordinate))
    }
  })
})
