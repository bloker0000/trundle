import { useEffect, useRef } from 'react'
import type { Announcement } from '../logic/announcements.ts'
import { speak, stopSpeaking } from '../services/speech.ts'

export function useSpokenAnnouncements(announcement: Announcement | null, isVoiceOn: boolean) {
  useEffect(() => stopSpeaking, [])

  // the distance in the text keeps changing, the key says when there is something new to say
  const lastSpokenKey = useRef<string | null>(null)
  useEffect(() => {
    if (!announcement || !isVoiceOn || announcement.key === lastSpokenKey.current) return
    lastSpokenKey.current = announcement.key
    speak(announcement.text)
  }, [announcement, isVoiceOn])
}
