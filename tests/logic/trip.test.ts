import { describe, expect, it } from 'vitest'
import { findNearestPlace, searchPlaces, splitPlaceLabel, type Place } from '../../src/logic/places.ts'
import {
  readSearchTarget,
  readTrip,
  withoutSearchTarget,
  withPlace,
  withSearchTarget,
  withSwappedPlaces,
} from '../../src/logic/trip.ts'

const castle: Place = { label: 'De Haar Castle, Haarzuilens', coordinate: [4.984137, 52.120076] }
const museum: Place = { label: 'Railway Museum, Utrecht', coordinate: [5.131077, 52.087959] }
const here: Place = { label: 'Janskerkhof, Utrecht', coordinate: [5.122255, 52.093029] }

describe('the trip in the url', () => {
  it('writes a place and reads it back', () => {
    const params = withPlace(new URLSearchParams(), 'to', castle, 1000)
    expect(readTrip(params)).toEqual({ from: null, to: castle, plannedAt: '1000' })
  })

  it('removes a place again', () => {
    const params = withPlace(withPlace(new URLSearchParams(), 'to', castle, 1000), 'to', null, 2000)
    expect(readTrip(params).to).toBeNull()
  })

  it('swaps start and destination', () => {
    const params = withPlace(withPlace(new URLSearchParams(), 'from', museum, 1), 'to', castle, 1)
    const swapped = withSwappedPlaces(params, here, 2)
    expect(readTrip(swapped)).toMatchObject({ from: castle, to: museum })
  })

  it('swaps a trip from your location into a trip to where you are now', () => {
    const params = withPlace(new URLSearchParams(), 'to', castle, 1)
    const swapped = withSwappedPlaces(params, here, 2)
    expect(readTrip(swapped)).toMatchObject({ from: castle, to: here })
  })

  it('keeps which field the search screen fills, and drops it afterwards', () => {
    const params = withSearchTarget(withPlace(new URLSearchParams(), 'to', castle, 1), 'from', '/route')
    expect(readSearchTarget(params)).toEqual({ field: 'from', back: '/route' })
    expect(readTrip(withoutSearchTarget(params)).to).toEqual(castle)
    expect(withoutSearchTarget(params).has('field')).toBe(false)
  })

  it('falls back to the destination and the home screen for unknown values', () => {
    expect(readSearchTarget(new URLSearchParams('field=elsewhere&back=/somewhere'))).toEqual({ field: 'to', back: '/' })
  })
})

describe('places', () => {
  it('splits a label into the name and the town', () => {
    expect(splitPlaceLabel(castle.label)).toEqual({ main: 'De Haar Castle', detail: 'Haarzuilens' })
    expect(splitPlaceLabel('Baarn')).toEqual({ main: 'Baarn', detail: '' })
  })

  it('finds places by any part of the name or the town, in any order', () => {
    expect(searchPlaces([castle, museum], 'utrecht rail')).toEqual([museum])
    expect(searchPlaces([castle, museum], ' ')).toEqual([castle, museum])
    expect(searchPlaces([castle, museum], 'harbour')).toEqual([])
  })

  it('finds the place closest to a spot', () => {
    expect(findNearestPlace([castle, museum], here.coordinate)).toBe(museum)
  })
})
