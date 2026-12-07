const METERS_PER_KILOMETER = 1000
const SECONDS_PER_MINUTE = 60
const MINUTES_PER_HOUR = 60
const SECONDS_PER_HOUR = 3600
// below this a distance in km gets one decimal, above it whole km read easier
const KILOMETERS_WITH_DECIMAL = 10
const ROUND_SHORT_METERS_TO = 10
const TWO_DIGITS = 2

const oneDecimal = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 1 })
const wholeNumber = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 0 })
const clockTime = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit' })

export function formatDistance(meters: number): string {
  // rounded first, so 995 m becomes 1 km and not "1000 m"
  const roundedMeters = Math.round(meters / ROUND_SHORT_METERS_TO) * ROUND_SHORT_METERS_TO
  if (roundedMeters < METERS_PER_KILOMETER) return `${roundedMeters} m`
  const kilometers = meters / METERS_PER_KILOMETER
  const format = kilometers < KILOMETERS_WITH_DECIMAL ? oneDecimal : wholeNumber
  return `${format.format(kilometers)} km`
}

export function formatPower(kilowatts: number): string {
  return `${oneDecimal.format(kilowatts)} kW`
}

export function formatDuration(seconds: number): string {
  const totalMinutes = Math.max(1, Math.round(seconds / SECONDS_PER_MINUTE))
  const hours = Math.floor(totalMinutes / MINUTES_PER_HOUR)
  const minutes = totalMinutes % MINUTES_PER_HOUR
  if (hours === 0) return `${minutes} min`
  return `${hours} h ${minutes} min`
}

export function formatClockTime(date: Date): string {
  return clockTime.format(date)
}

// hours, minutes and seconds that tick down
export function formatCountdown(seconds: number): string {
  const total = Math.max(0, Math.round(seconds))
  const hours = Math.floor(total / SECONDS_PER_HOUR)
  const minutes = Math.floor((total % SECONDS_PER_HOUR) / SECONDS_PER_MINUTE)
  const restSeconds = String(total % SECONDS_PER_MINUTE).padStart(TWO_DIGITS, '0')
  if (hours === 0) return `${minutes}:${restSeconds}`
  return `${hours}:${String(minutes).padStart(TWO_DIGITS, '0')}:${restSeconds}`
}
