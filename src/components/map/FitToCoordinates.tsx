import { LngLatBounds } from 'maplibre-gl'
import { useLayoutEffect, type RefObject } from 'react'
import { useMap } from 'react-map-gl/maplibre'
import type { Coordinate } from '../../logic/types.ts'
import { FLIGHT } from './camera.ts'

const MARGIN_PIXELS = 28
// the destination pin stands on top of its point, its head needs room under the header
const PIN_HEIGHT_PIXELS = 44
// and nothing ends up behind the map credit in the bottom left corner
const CREDIT_HEIGHT_PIXELS = 30
// one place or a very short route would otherwise zoom in to the last level
const MAX_FIT_ZOOM = 16

type FitToCoordinatesProps = {
  coordinates: Coordinate[] | null
  // the part of the screen between the panels, where the map can be seen
  visibleArea: RefObject<HTMLElement | null>
  // the map buttons inside that part, as a column on the right or a row at the bottom
  mapButtons: RefObject<HTMLElement | null>
}

export function FitToCoordinates({ coordinates, visibleArea, mapButtons }: FitToCoordinatesProps) {
  const { current: map } = useMap()
  // a plain effect waits for the panels to finish moving, this way the camera leaves together with them.
  // on the first frame they are drawn in, or the start of the flight is over before you see it
  useLayoutEffect(() => {
    if (!map || !coordinates || coordinates.length === 0) return
    const bounds = coordinates.reduce(
      (box, coordinate) => box.extend(coordinate),
      new LngLatBounds(coordinates[0], coordinates[0]),
    )

    function fit() {
      const area = visibleArea.current
      if (!map || !area) return
      const mapBox = map.getContainer().getBoundingClientRect()
      const areaBox = area.getBoundingClientRect()
      const buttonsBox = mapButtons.current?.getBoundingClientRect() ?? null
      const areButtonsInRow = buttonsBox !== null && buttonsBox.width > buttonsBox.height
      const freeBottom = areButtonsInRow ? buttonsBox.top : areaBox.bottom
      const freeRight = buttonsBox && !areButtonsInRow ? buttonsBox.left : areaBox.right
      // every screen shares the map: this room replaces what the last screen kept, and after driving it goes flat again
      map.fitBounds(bounds, {
        ...FLIGHT,
        maxZoom: MAX_FIT_ZOOM,
        pitch: 0,
        absolutePadding: true,
        padding: {
          top: areaBox.top - mapBox.top + MARGIN_PIXELS + PIN_HEIGHT_PIXELS,
          bottom: mapBox.bottom - freeBottom + MARGIN_PIXELS + CREDIT_HEIGHT_PIXELS,
          left: areaBox.left - mapBox.left + MARGIN_PIXELS,
          right: mapBox.right - freeRight + MARGIN_PIXELS,
        },
      })
    }

    const frame = requestAnimationFrame(fit)
    // a phone turned on its side has its panels somewhere else
    map.on('resize', fit)
    return () => {
      cancelAnimationFrame(frame)
      map.off('resize', fit)
    }
  }, [map, coordinates, visibleArea, mapButtons])
  return null
}
