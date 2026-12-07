import { useSyncExternalStore } from 'react'
import { getVoiceSetting, setVoiceSetting, subscribeToVoiceSetting } from '../services/voice-setting.ts'

export function useVoiceSetting() {
  const isVoiceOn = useSyncExternalStore(subscribeToVoiceSetting, getVoiceSetting)
  return [isVoiceOn, setVoiceSetting] as const
}
