import { formatClockTime } from '../logic/format.ts'
import type { PhoneStatus, StageCommand } from '../logic/stage-messages.ts'
import { getCar, setDrivePaused, setDriveSpeed, subscribeToCar } from './car.ts'
import { getNow, subscribeToClock } from './clock.ts'

export const isInPhoneFrame = window.parent !== window

let lastSent = ''

// the car moves ten times a second, the page around the phone only hears it when something it shows changes
function sendStatus() {
  const { isDriving, isPaused, speed } = getCar()
  const clockTime = formatClockTime(new Date(getNow()))
  const status: PhoneStatus = { type: 'phone-status', clockTime, isDriving, isPaused, speed }
  const text = JSON.stringify(status)
  if (text === lastSent) return
  lastSent = text
  window.parent.postMessage(status, window.location.origin)
}

function handleCommand({ data, origin, source }: MessageEvent<StageCommand>) {
  if (origin !== window.location.origin || source !== window.parent) return
  if (data.type === 'set-speed') setDriveSpeed(data.speed)
  if (data.type === 'set-paused') setDrivePaused(data.isPaused)
}

// lives as long as the page, so nothing unsubscribes
export function connectToStage() {
  window.addEventListener('message', handleCommand)
  subscribeToCar(sendStatus)
  subscribeToClock(sendStatus)
  sendStatus()
}
