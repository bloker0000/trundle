import { Marker, type MarkerOptions } from 'maplibre-gl'
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useMap } from 'react-map-gl/maplibre'
import type { Coordinate } from '../../logic/types.ts'

type MapMarkerProps = Pick<MarkerOptions, 'anchor' | 'offset' | 'rotationAlignment' | 'pitchAlignment'> & {
  coordinate: Coordinate
  rotationDegrees?: number
  // its css has an animation for [data-is-leaving], it goes off the map when that is done
  leavesAnimated?: boolean
  children: ReactNode
}

function animateAway(marker: Marker, content: Node[]) {
  const element = marker.getElement()
  element.replaceChildren(...content)
  element.inert = true
  element.dataset.isLeaving = ''
  element.addEventListener('animationend', () => marker.remove(), { once: true })
}

// the Marker of react-map-gl goes on the map in a plain effect, and react runs those only after the animation
// of a screen change. a marker that both screens show was gone for the whole animation, this one goes on the map
// in the same step as the screen it belongs to
export function MapMarker({
  coordinate,
  rotationDegrees = 0,
  leavesAnimated = false,
  children,
  ...options
}: MapMarkerProps) {
  const { current: map } = useMap()
  // made once, its anchor and alignment stay the same for as long as it is shown
  const [marker] = useState(() =>
    new Marker({ ...options, element: document.createElement('div') }).setLngLat(coordinate),
  )
  const pendingRemoval = useRef(0)

  useLayoutEffect(() => {
    if (!map) return
    cancelAnimationFrame(pendingRemoval.current)
    if (!marker.getElement().isConnected) marker.addTo(map.getMap())
    return () => {
      // react empties the marker right after this, so a copy of what was in it animates away
      const content = leavesAnimated ? [...marker.getElement().childNodes].map((node) => node.cloneNode(true)) : []
      // off the map one frame later: strict mode in development takes every new marker off and puts it
      // straight back, after a screen change only once the animation is done, and putting it back would
      // start its own animation over
      pendingRemoval.current = requestAnimationFrame(() => {
        if (content.length > 0) animateAway(marker, content)
        else marker.remove()
      })
    }
  }, [map, marker, leavesAnimated])

  useLayoutEffect(() => {
    marker.setLngLat(coordinate).setRotation(rotationDegrees)
  }, [marker, coordinate, rotationDegrees])

  return createPortal(children, marker.getElement())
}
