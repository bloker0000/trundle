import '@fontsource-variable/gabarito'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App.tsx'
import { needsPhoneFrame } from './logic/needs-phone-frame.ts'
import { connectToStage, isInPhoneFrame } from './services/stage-link.ts'
import './styles/global.css'

const rootElement = document.getElementById('root')
if (!rootElement) throw new Error('app/index.html has no #root element')

if (!isInPhoneFrame && needsPhoneFrame()) {
  window.location.replace('/')
} else {
  if (isInPhoneFrame) {
    document.documentElement.dataset.inPhoneFrame = ''
    connectToStage()
  }
  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
