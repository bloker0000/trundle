import { describe, expect, it } from 'vitest'
import { formatCoordinate, parseCoordinate } from '../../src/logic/coordinates.ts'

describe('parseCoordinate', () => {
  it('reads longitude and latitude', () => {
    expect(parseCoordinate('5.1223,52.0931')).toEqual([5.1223, 52.0931])
  })

  it('refuses text that is not two numbers', () => {
    expect(parseCoordinate(null)).toBeNull()
    expect(parseCoordinate('5.1223')).toBeNull()
    expect(parseCoordinate('four,two')).toBeNull()
    expect(parseCoordinate('1,2,3')).toBeNull()
  })

  it('refuses a place that is not on earth', () => {
    expect(parseCoordinate('200,52')).toBeNull()
    expect(parseCoordinate('4,95')).toBeNull()
  })
})

describe('formatCoordinate', () => {
  it('writes six decimals, the way parseCoordinate reads it back', () => {
    const text = formatCoordinate([5.122254701, 52.093028862])
    expect(text).toBe('5.122255,52.093029')
    expect(parseCoordinate(text)).toEqual([5.122255, 52.093029])
  })
})
