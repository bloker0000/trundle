import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Navigate, Route, Routes } from 'react-router'
import { AnimatedBrowserRouter } from './components/AnimatedBrowserRouter.tsx'
import { MapLines } from './components/map/MapLines.tsx'
import { MapView } from './components/map/MapView.tsx'
import { HomeScreen } from './screens/HomeScreen.tsx'
import { InfoScreen } from './screens/InfoScreen.tsx'
import { NavigateScreen } from './screens/NavigateScreen.tsx'
import { RouteScreen } from './screens/RouteScreen.tsx'
import { SearchScreen } from './screens/SearchScreen.tsx'

const queryClient = new QueryClient({
  defaultOptions: { queries: { refetchOnWindowFocus: false } },
})

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AnimatedBrowserRouter>
        <MapView>
          <MapLines />
          <Routes>
            <Route path="/" element={<HomeScreen />} />
            <Route path="/search" element={<SearchScreen />} />
            <Route path="/route" element={<RouteScreen />} />
            <Route path="/navigate" element={<NavigateScreen />} />
            <Route path="/info" element={<InfoScreen />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </MapView>
      </AnimatedBrowserRouter>
    </QueryClientProvider>
  )
}
