import { Crosshair, Flag } from 'lucide-react'
import { useDeferredValue, useMemo, useRef, useState } from 'react'
import { Navigate, useNavigate, useSearchParams } from 'react-router'
import { DrivePanel } from '../components/DrivePanel.tsx'
import { ManeuverBanner } from '../components/ManeuverBanner.tsx'
import { Sheet } from '../components/Sheet.tsx'
import { SpeedButton } from '../components/SpeedButton.tsx'
import { GlidingPosition } from '../components/map/GlidingPosition.tsx'
import { MapAttribution } from '../components/map/MapAttribution.tsx'
import { DestinationMarker } from '../components/map/PlaceMarkers.tsx'
import { MapScreenTransition } from '../components/transitions.tsx'
import { useCar } from '../hooks/useCar.ts'
import { useDrive } from '../hooks/useDrive.ts'
import { useGoBack } from '../hooks/useGoBack.ts'
import { useMapEvent } from '../hooks/useMapEvent.ts'
import { useNow } from '../hooks/useNow.ts'
import { useRoute } from '../hooks/useRoute.ts'
import { useSpokenAnnouncements } from '../hooks/useSpokenAnnouncements.ts'
import { useTrip } from '../hooks/useTrip.ts'
import { useVoiceSetting } from '../hooks/useVoiceSetting.ts'
import { useWakeLock } from '../hooks/useWakeLock.ts'
import { getAnnouncement } from '../logic/announcements.ts'
import { getProblemMessage } from '../logic/problems.ts'
import { createRouteMeasure, measureProgress } from '../logic/route-progress.ts'
import type { DriveSpeed } from '../services/car.ts'
import { isInPhoneFrame } from '../services/stage-link.ts'
import buttons from '../styles/buttons.module.css'
import mapScreen from '../styles/map-screen.module.css'
import styles from './NavigateScreen.module.css'

const MILLISECONDS_PER_SECOND = 1000
// the faster you go, the more road you need to see
const zoomBySpeed: Record<DriveSpeed, number> = { 1: 17, 4: 16.5, 12: 15.5 }
// any faster and the next turn comes before the voice is done with this one
const MAX_SPOKEN_SPEED = 4

export function NavigateScreen() {
  const navigate = useNavigate()
  const goBack = useGoBack()
  const [params] = useSearchParams()
  const trip = useTrip()
  const car = useCar()
  const now = useNow()
  const [isVoiceOn, setVoiceOn] = useVoiceSetting()
  const [isFollowing, setIsFollowing] = useState(true)
  const visibleArea = useRef<HTMLDivElement>(null)
  useMapEvent('dragstart', () => setIsFollowing(false))
  // the camera turns the map by itself while following, only a turn by hand stops that
  useMapEvent('rotatestart', (event) => {
    if (event.originalEvent) setIsFollowing(false)
  })

  const { data: route, error } = useRoute({
    from: trip.from?.coordinate ?? null,
    to: trip.to?.coordinate ?? null,
    plannedAt: trip.plannedAt,
  })
  useDrive(route ?? null)
  const measure = useMemo(() => (route ? createRouteMeasure(route) : null), [route])
  const progress = useMemo(() => (measure ? measureProgress(measure, car.coordinate) : null), [measure, car.coordinate])
  const hasArrived = progress?.hasArrived ?? false
  // the switch to the arrival card is a transition, so the driving panel can turn into it
  const isArrivalShown = useDeferredValue(hasArrived)

  useWakeLock(!hasArrived)
  useSpokenAnnouncements(progress ? getAnnouncement(progress) : null, isVoiceOn && car.speed <= MAX_SPOKEN_SPEED)

  if (!trip.to) return <Navigate to="/" replace />

  const remainingSeconds = progress?.remainingSeconds ?? 0

  return (
    <MapScreenTransition>
      <main className={mapScreen.screen}>
        <DestinationMarker coordinate={trip.to.coordinate} />
        <GlidingPosition
          coordinate={car.coordinate}
          headingDegrees={progress?.routeBearing ?? 0}
          follow={{ isOn: isFollowing, zoom: zoomBySpeed[car.speed], visibleArea }}
        />

        <ManeuverBanner
          instruction={progress?.nextInstruction ?? null}
          instructionIndex={progress?.nextInstructionIndex ?? -1}
          metersToInstruction={progress?.metersToNextInstruction ?? 0}
          hasArrived={isArrivalShown}
        />

        <div ref={visibleArea} className={mapScreen.visibleArea}>
          {error !== null && (
            <p className={styles.problem} role="alert">
              {getProblemMessage(error)}
            </p>
          )}
          <MapAttribution />
          {!isFollowing && !hasArrived && (
            <button type="button" className={styles.recenter} onClick={() => setIsFollowing(true)}>
              <Crosshair aria-hidden="true" />
              Follow
            </button>
          )}
          {!isInPhoneFrame && !hasArrived && <SpeedButton speed={car.speed} />}
        </div>

        {isArrivalShown ? (
          <Sheet label="Arrived" className={styles.arrival}>
            <Flag className={styles.flag} aria-hidden="true" />
            <p className={styles.arrivalPlace}>{trip.to.label}</p>
            {/* replaces this screen, so back does not lead into a finished drive */}
            <button
              type="button"
              className={`${buttons.primary} ${buttons.large}`}
              onClick={() => navigate('/', { replace: true })}
            >
              Done
            </button>
          </Sheet>
        ) : (
          <DrivePanel
            remainingSeconds={remainingSeconds}
            remainingMeters={progress?.remainingMeters ?? 0}
            arrival={new Date(now + remainingSeconds * MILLISECONDS_PER_SECOND)}
            isVoiceOn={isVoiceOn}
            onToggleVoice={() => setVoiceOn(!isVoiceOn)}
            onStop={() => goBack({ pathname: '/route', search: params.toString() })}
          />
        )}
      </main>
    </MapScreenTransition>
  )
}
