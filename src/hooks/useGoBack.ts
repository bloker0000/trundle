import { useCallback } from 'react'
import { useLocation, useNavigate, type To } from 'react-router'

// back in history, like the back button of the phone. a link opened straight on a screen has no history
// in trundle yet, then it goes to the screen above it instead
export function useGoBack() {
  const navigate = useNavigate()
  const location = useLocation()
  return useCallback(
    (fallback: To) => {
      if (location.key === 'default') navigate(fallback, { replace: true })
      else navigate(-1)
    },
    [navigate, location.key],
  )
}
