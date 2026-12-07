import type { ChargerProperties } from './types.ts'

export function countChargerSpots(charger: ChargerProperties) {
  return charger.connectors.reduce(
    (spots, connector) => ({ total: spots.total + connector.total, free: spots.free + connector.available }),
    { total: 0, free: 0 },
  )
}

export function getHighestPower(charger: ChargerProperties): number {
  return Math.max(...charger.connectors.map((connector) => connector.powerKilowatts))
}
