// room for the phone with something next to it. a real phone, also on its side, gets the app itself
const PHONE_FRAME_QUERY = '(min-width: 700px) and (min-height: 560px)'

export function needsPhoneFrame(): boolean {
  return window.matchMedia(PHONE_FRAME_QUERY).matches
}
