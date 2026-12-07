// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router'
import { afterEach, describe, expect, it } from 'vitest'
import { SearchScreen } from '../../src/screens/SearchScreen.tsx'

afterEach(cleanup)

function ShowLocation() {
  const location = useLocation()
  return <p>{`${location.pathname}?${decodeURIComponent(location.search.slice(1))}`}</p>
}

function renderSearch(query: string) {
  render(
    <MemoryRouter initialEntries={[`/search?${query}`]}>
      <Routes>
        <Route path="/search" element={<SearchScreen />} />
        <Route path="/" element={<ShowLocation />} />
        <Route path="/route" element={<ShowLocation />} />
      </Routes>
    </MemoryRouter>,
  )
}

describe('SearchScreen', () => {
  it('chooses a found place and goes back with it', async () => {
    renderSearch('field=to&back=/')
    await userEvent.type(screen.getByRole('searchbox'), 'haar')
    await userEvent.click(screen.getByRole('button', { name: /De Haar Castle/ }))

    const location = await screen.findByText(/^\/\?/)
    expect(location.textContent).toContain('to=4.984137,52.120076')
    expect(location.textContent).toContain('toName=De+Haar+Castle,+Haarzuilens')
  })

  it('does not offer the place where the car already is as a destination', () => {
    renderSearch('field=to&back=/')
    expect(screen.queryByRole('button', { name: /Janskerkhof/ })).toBeNull()
  })

  it('offers your own location as a start, and not the destination', () => {
    renderSearch('field=from&back=/route&to=4.984137,52.120076&toName=De+Haar+Castle')
    expect(screen.getByRole('button', { name: /My location/ })).toBeTruthy()
    expect(screen.queryByRole('button', { name: /De Haar Castle/ })).toBeNull()
  })
})
