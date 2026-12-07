// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { DrivePanel } from '../../src/components/DrivePanel.tsx'

afterEach(cleanup)

function renderPanel(overrides: Partial<Parameters<typeof DrivePanel>[0]> = {}) {
  const props = {
    remainingSeconds: 125,
    remainingMeters: 1500,
    arrival: new Date(2026, 10, 23, 14, 5),
    isVoiceOn: true,
    onToggleVoice: vi.fn(),
    onStop: vi.fn(),
    ...overrides,
  }
  render(<DrivePanel {...props} />)
  return props
}

describe('DrivePanel', () => {
  it('shows the time left with seconds, the distance and the arrival time', () => {
    renderPanel()
    const panel = screen.getByRole('region', { name: 'Drive' })
    expect(panel.textContent).toContain('2:05 left')
    expect(panel.textContent).toContain('1.5 km')
    expect(panel.textContent).toContain('arrive 14:05')
  })

  it('stops when you press the cross', async () => {
    const props = renderPanel()
    await userEvent.click(screen.getByRole('button', { name: 'Stop navigating' }))
    expect(props.onStop).toHaveBeenCalledOnce()
  })

  it('shows whether the voice is on', () => {
    renderPanel({ isVoiceOn: false })
    expect(screen.getByRole('button', { name: 'Spoken directions' }).getAttribute('aria-pressed')).toBe('false')
  })
})
