import type { MapEventType } from 'maplibre-gl'
import { useEffect, useEffectEvent } from 'react'
import { useMap } from 'react-map-gl/maplibre'

// listens to the shared map for as long as the screen that asks is open
export function useMapEvent<Type extends keyof MapEventType>(
  type: Type,
  listener: (event: MapEventType[Type]) => void,
) {
  const { current: map } = useMap()
  const onEvent = useEffectEvent(listener)
  useEffect(() => {
    if (!map) return
    const handleEvent = (event: MapEventType[Type]) => onEvent(event)
    map.on(type, handleEvent)
    return () => {
      map.off(type, handleEvent)
    }
  }, [map, type])
}
