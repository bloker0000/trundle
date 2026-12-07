import '@fontsource-variable/gabarito'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { needsPhoneFrame } from './logic/needs-phone-frame.ts'
import { Stage } from './stage/Stage.tsx'
import './styles/global.css'

const rootElement = document.getElementById('root')
if (!rootElement) throw new Error('index.html has no #root element')

if (needsPhoneFrame()) {
  createRoot(rootElement).render(
    <StrictMode>
      <Stage />
    </StrictMode>,
  )
} else {
  window.location.replace('/app/')
}
