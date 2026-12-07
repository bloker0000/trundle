import { useLayoutEffect, useRef, type RefObject } from 'react'
import { useMap } from 'react-map-gl/maplibre'
import { useReducedMotion } from '../../hooks/useReducedMotion.ts'
import { getCatchUpView, type CameraView, type FollowedPoint } from '../../logic/catch-up.ts'
import { easeInOutSine, getFollowShare, getShortestTurn, lerpAngle, lerpCoordinate } from '../../logic/motion.ts'
import type { Coordinate } from '../../logic/types.ts'
import { NO_PADDING } from './camera.ts'

const FOLLOW_PITCH_DEGREES = 45
// you sit low on the screen, so you see more of the road ahead than behind you
const ROAD_AHEAD_SHARE = 0.4
// the camera comes to you over this time when following starts or the speed changes, after that you can zoom yourself
const CATCH_UP_MILLISECONDS = 1500
// how quickly the camera closes the gap to you, smaller is tighter
const FOLLOW_TIME_CONSTANT_MILLISECONDS = 110
// it turns calmer than it moves, or the map whips around in every corner
const TURN_TIME_CONSTANT_MILLISECONDS = 260
// below these differences the camera is on you, and the map does not have to draw again
const SETTLED_DEGREES = 1e-7
const SETTLED_BEARING_DEGREES = 0.05

type FollowPositionProps = {
  coordinate: Coordinate
  bearingDegrees: number
  isFollowing: boolean
  zoom: number
  // the part of the screen where the map can be seen, you drive in the middle of that
  visibleArea: RefObject<HTMLElement | null>
}

function followPoint(from: FollowedPoint, to: FollowedPoint, elapsedMilliseconds: number): FollowedPoint {
  const moveShare = getFollowShare(elapsedMilliseconds, FOLLOW_TIME_CONSTANT_MILLISECONDS)
  const turnShare = getFollowShare(elapsedMilliseconds, TURN_TIME_CONSTANT_MILLISECONDS)
  return {
    coordinate: lerpCoordinate(from.coordinate, to.coordinate, moveShare),
    bearingDegrees: lerpAngle(from.bearingDegrees, to.bearingDegrees, turnShare),
  }
}

// the camera eases towards you a bit every frame, instead of a new animation for every position
export function FollowPosition({ coordinate, bearingDegrees, isFollowing, zoom, visibleArea }: FollowPositionProps) {
  const { current: map } = useMap()
  const isMotionReduced = useReducedMotion()
  const target = useRef<FollowedPoint>({ coordinate, bearingDegrees })

  useLayoutEffect(() => {
    target.current = { coordinate, bearingDegrees }
  }, [coordinate, bearingDegrees])

  // every screen shares the map, so after driving it turns back flat and north up, without the room above you.
  // a layout effect like the fit of the next screen, or it would come later and stop that flight
  useLayoutEffect(() => {
    if (!map) return
    return () => {
      map.easeTo({ pitch: 0, bearing: 0, padding: NO_PADDING })
    }
  }, [map])

  useLayoutEffect(() => {
    if (!map || !isFollowing) return
    const getView = (): CameraView => ({
      center: map.getCenter().toArray(),
      bearing: map.getBearing(),
      zoom: map.getZoom(),
      pitch: map.getPitch(),
      padding: { ...NO_PADDING, ...map.getPadding() },
    })
    const leaveForPoint = () => ({
      // on its first frame, see step
      startedAt: null as number | null,
      from: getView(),
      pointThen: target.current,
      pointNow: target.current,
      goal: {
        zoom,
        pitch: FOLLOW_PITCH_DEGREES,
        padding: {
          ...NO_PADDING,
          top: map.getContainer().clientHeight * ROAD_AHEAD_SHARE,
          left: visibleArea.current?.offsetLeft ?? 0,
        },
      },
    })
    let catchUp = leaveForPoint()
    let lastFrame = performance.now()
    let frame = 0

    function catchUpAgain() {
      catchUp = leaveForPoint()
    }

    const step = (now: number) => {
      // the first frame can carry a time from just before it was asked for
      const elapsed = isMotionReduced ? Infinity : Math.max(0, now - lastFrame)
      lastFrame = now
      catchUp.startedAt ??= now
      const catchUpShare = (now - catchUp.startedAt) / CATCH_UP_MILLISECONDS
      if (catchUpShare < 1) {
        catchUp.pointNow = followPoint(catchUp.pointNow, target.current, elapsed)
        map.jumpTo(getCatchUpView(catchUp, isMotionReduced ? 1 : easeInOutSine(catchUpShare)))
      } else {
        const { center, bearing } = getView()
        const { coordinate: goal, bearingDegrees: goalBearing } = target.current
        const isSettled =
          Math.abs(goal[0] - center[0]) < SETTLED_DEGREES &&
          Math.abs(goal[1] - center[1]) < SETTLED_DEGREES &&
          Math.abs(getShortestTurn(bearing, goalBearing)) < SETTLED_BEARING_DEGREES
        if (!isSettled) {
          const next = followPoint({ coordinate: center, bearingDegrees: bearing }, target.current, elapsed)
          map.jumpTo({ center: next.coordinate, bearing: next.bearingDegrees })
        }
      }
      frame = requestAnimationFrame(step)
    }

    frame = requestAnimationFrame(step)
    map.on('resize', catchUpAgain)
    return () => {
      cancelAnimationFrame(frame)
      map.off('resize', catchUpAgain)
    }
  }, [map, isFollowing, isMotionReduced, zoom, visibleArea])

  return null
}
