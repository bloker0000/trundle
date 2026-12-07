import { useSyncExternalStore } from 'react'
import { getPhoneStatus, subscribeToPhone } from './phone-link.ts'

export function usePhoneStatus() {
  return useSyncExternalStore(subscribeToPhone, getPhoneStatus)
}
