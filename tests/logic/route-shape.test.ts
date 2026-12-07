import CheapRuler from 'cheap-ruler'
import { describe, expect, it } from 'vitest'
import type { Coordinate } from '../../src/logic/types.ts'
import { cutIntoDashes, takeRouteStart } from '../../src/logic/route-shape.ts'

describe('cutIntoDashes', () => {
  const line: Coordinate[] = [
    [4.0, 52.0],
    [4.002, 52.0],
  ]
  const ruler = new CheapRuler(52, 'meters')

  it('cuts the line into dashes of the asked length', () => {
    const dashes = cutIntoDashes(line, 20, 20)
    expect(ruler.lineDistance(dashes[0])).toBeCloseTo(20, 1)
    expect(dashes.length).toBe(Math.ceil(ruler.lineDistance(line) / 40))
  })

  it('leaves the gap between two dashes empty', () => {
    const [first, second] = cutIntoDashes(line, 20, 20)
    expect(ruler.distance(first[first.length - 1], second[0])).toBeCloseTo(20, 1)
  })

  it('gives nothing for a line without length', () => {
    expect(cutIntoDashes([[4.0, 52.0]], 20, 20)).toEqual([])
  })
})

describe('takeRouteStart', () => {
  const route: Coordinate[] = [
    [4.0, 52.0],
    [4.01, 52.0],
    [4.02, 52.0],
  ]
  const ruler = new CheapRuler(52, 'meters')

  it('gives the first part of the route', () => {
    const start = takeRouteStart(route, 0.25)
    expect(start[0]).toEqual(route[0])
    expect(ruler.lineDistance(start)).toBeCloseTo(ruler.lineDistance(route) / 4, 0)
  })

  it('gives the whole route when it is done drawing', () => {
    expect(takeRouteStart(route, 1)).toBe(route)
  })
})
