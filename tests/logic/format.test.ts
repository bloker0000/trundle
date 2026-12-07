import { describe, expect, it } from 'vitest'
import { formatCountdown, formatDistance, formatDuration, formatPower } from '../../src/logic/format.ts'

describe('formatDistance', () => {
  it('shows short distances in meters, rounded to 10', () => {
    expect(formatDistance(354)).toBe('350 m')
  })

  it('switches to km when the rounded distance reaches 1000 m', () => {
    expect(formatDistance(995)).toBe('1 km')
  })

  it('gives one decimal below 10 km and whole km above', () => {
    expect(formatDistance(1234)).toBe('1.2 km')
    expect(formatDistance(12_345)).toBe('12 km')
  })
})

describe('formatDuration', () => {
  it('never shows less than a minute', () => {
    expect(formatDuration(20)).toBe('1 min')
  })

  it('adds hours from 60 minutes on', () => {
    expect(formatDuration(600)).toBe('10 min')
    expect(formatDuration(3900)).toBe('1 h 5 min')
  })
})

describe('formatCountdown', () => {
  it('shows minutes and seconds', () => {
    expect(formatCountdown(65)).toBe('1:05')
  })

  it('shows hours, minutes and seconds for long trips', () => {
    expect(formatCountdown(3909)).toBe('1:05:09')
  })

  it('stops at zero', () => {
    expect(formatCountdown(-3)).toBe('0:00')
  })
})

describe('formatPower', () => {
  it('shows at most one decimal', () => {
    expect(formatPower(11.04)).toBe('11 kW')
    expect(formatPower(3.7)).toBe('3.7 kW')
  })
})
