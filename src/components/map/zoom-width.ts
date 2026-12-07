import type { ExpressionSpecification } from 'maplibre-gl'

const FAR_ZOOM = 8
const NEAR_ZOOM = 18
const ZOOM_CURVE = 1.4

export type ZoomWidth = { far: number; near: number }

// lines grow with the zoom level, thin on the overview and wide on street level
export function growWithZoom({ far, near }: ZoomWidth): ExpressionSpecification {
  return ['interpolate', ['exponential', ZOOM_CURVE], ['zoom'], FAR_ZOOM, far, NEAR_ZOOM, near]
}
