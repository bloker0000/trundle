import { setWorkerUrl } from 'maplibre-gl'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url'

// maplibre looks for its worker next to its own file, but vite moves that file, so we give the worker url ourselves
setWorkerUrl(workerUrl)
