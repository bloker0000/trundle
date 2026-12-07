<div align="center">

<img src="public/icon.svg" width="88" alt="" />

# Trundle

A route planner for microcars, the 45 km/h cars that aren't allowed on the motorway. It runs on a phone in your browser and the car drives itself.

![version](https://img.shields.io/badge/version-1.0.0-232a7c?style=flat-square)

![React 19](https://img.shields.io/badge/React_19-20232a?logo=react&logoColor=61dafb&style=flat-square)
![TypeScript 7](https://img.shields.io/badge/TypeScript_7-3178c6?logo=typescript&logoColor=white&style=flat-square)
![Vite 8](https://img.shields.io/badge/Vite_8-646cff?logo=vite&logoColor=white&style=flat-square)
![MapLibre](https://img.shields.io/badge/MapLibre-295daa?logo=maplibre&logoColor=white&style=flat-square)

[How it works](#how-it-works) | [Quick start](#quick-start) | [Development](#development) | [Folders](#folders) | [License](#license)

<img src="docs/screenshots/home.png" width="250" alt="The map with the twelve places you can drive to" />
<img src="docs/screenshots/route.png" width="250" alt="The route to De Haar Castle, 21 minutes and 14 km" />
<img src="docs/screenshots/drive.png" width="250" alt="Driving, with the next turn in 120 meters" />

</div>

## How it works

- `/` is the page with the phone on it, and `/app/` is the app. The phone shows the app in an iframe, so the app behaves like it does on a real screen.
- On a real phone you go straight to the app, without the drawn one around it.
- The car follows the route at the speed that belongs to each road, up to 12 times as fast. It takes the place of the GPS, the app never asks where you are.
- The 708 routes between the twelve places and their chargers come from GraphHopper on OpenStreetMap data. They were recorded on 3 December 2026 and are plain files in `public/recorded`, so there is no server.
- The road closures and the free chargers are from that day too and don't change anymore.
- Motorways, expressways, cycle paths and roads with a C6, C9 or C12 sign are left out. That's only as good as the map, so it's a demo and not something to drive on.
- Only the map tiles come from outside, from OpenFreeMap.

Trundle is a made-up brand.

## Quick start

You need Node 24.

```bash
npm install
npm run dev # http://localhost:5173
```

## Development

```bash
npm run format # or format:check to only look
npm run lint
npm run check # types
npm test
npm run build
```

The rules the code follows are in [docs/code-rules.md](docs/code-rules.md).

`vercel.json` has the security headers and sends every page under `/app/` to the app. Vite does that last part itself in `dev` and `preview`.

## Folders

| Folder            | What is in it                                                   |
| ----------------- | --------------------------------------------------------------- |
| `app/`            | the HTML page of the app, the one of the stage is `index.html`  |
| `public/recorded` | the routes, chargers and closures                               |
| `src/stage`       | the page around the phone: the phone, the road, the drive speed |
| `src/screens`     | one file per screen of the app                                  |
| `src/components`  | the parts of those screens, with the map in `map/`              |
| `src/logic`       | calculations without React, tested in `tests/logic`             |
| `src/services`    | the car, the clock, the recorded data, the voice                |
| `src/data`        | the twelve places                                               |
| `tests`           | same layout as `src`                                            |

## License

The code is MIT, see [LICENSE](LICENSE).

The files in `public/recorded` are made from map data by OpenStreetMap contributors (ODbL) and NDW open data, and keep their own licenses. The map tiles are from OpenFreeMap.
