import type { DriveSpeed } from '../services/car.ts'

// what the app in the phone frame and the page around it tell each other

export type PhoneStatus = {
  type: 'phone-status'
  clockTime: string
  isDriving: boolean
  isPaused: boolean
  speed: DriveSpeed
}

export type StageCommand = { type: 'set-speed'; speed: DriveSpeed } | { type: 'set-paused'; isPaused: boolean }
