# code rules

the goal: someone who never saw this repo reads any file without help. that beats short code and clever code.

## basics

- do it the way the docs say: react.dev, the vite docs, the maplibre and react-map-gl docs.
- a known library before your own code. hand roll only when nothing fits, and say why in 1 comment.
- readable beats short. plain and boring is good.
- cleaning up never breaks anything. the app works exactly the same after, so check before and after.

## names

- english and written out: variables, functions, files, json keys, css classes and variables.
- no abbreviations or single letters. `i` and `j` as a loop index, `x` `y` `z` only for real coordinates, `_` for unused. `event` not `e`, `coordinate` not `coord`.
- functions start with a verb (`findNearestPlace`, `measureProgress`), booleans read as yes or no (`isDriving`, `hasArrived`).
- a value with a unit says it, written out: `durationSeconds`, `DASH_METERS`, `headingDegrees`.
- camelCase for values and functions, PascalCase for components and types, UPPER_CASE for constants, kebab-case for the other files.

## structure

- the folders are in the readme. `src/logic` is calculations without react, tested in `tests/logic`.
- 1 file, component or function does 1 thing. past 300 lines lint stops you: split it.
- one source of truth. colours, shadows, sizes and timing live in `src/styles/global.css`, never as a hex or rgb in a component. the map reads its colours from there too.
- styles are css modules next to their component, the shared ones are in `src/styles`.
- the trip lives in the url, so back, reload and a shared link all keep it.

## react

- no state you can calculate from props, other state or the url.
- browser things and state outside react (media queries, storage, the car, the clock) go through `useSyncExternalStore`, not an effect with setState.
- every timer, listener and animation frame gets cleaned up when its component goes.
- everything that moves by itself checks reduced motion.

## code

- 1 thing per line. no nested ternaries, use an early return or a small component.
- lines under 120 characters, prettier keeps them there. only text may run longer, like a long string.
- no dead code: no unused css, exports nobody imports or dependencies nobody uses. git remembers, dont comment code out.

## numbers

- no magic numbers. a number gets a name that says what it is: `DRAW_MILLISECONDS = 1100`, not a loose `1100`.
- numbers that belong together sit in 1 object at the top of the file, like `{ far: 6, near: 30 }`.
- a number in 2 places is 1 constant. one that has to match the css says so in 1 comment.
- free: 0, 1, 2, -1 and 100. `src/data` and `tests` are exempt, their numbers are coordinates and examples.

## comments

- english, short, lowercase.
- only a why: a trap, a workaround, why a number has this value. never what the code already says. if code needs a comment to say what it does, rename or split it.
- short but never cryptic, someone new gets the reason from the comment alone.
- no banners, no jsdoc on props.

## git

- small commits, 1 commit is 1 thing.
- commit messages short and lowercase, what you did: `route draws itself from start to destination`.

## tools

before every commit, without errors or warnings:

| command          | what it does                                                   |
| ---------------- | -------------------------------------------------------------- |
| `npm run format` | prettier fixes the layout (`format:check` only looks)          |
| `npm run lint`   | oxlint: react rules, names, numbers, nested `? :`, file length |
| `npm run check`  | do the types add up                                            |
| `npm test`       | vitest                                                         |
| `npm run build`  | does it build                                                  |

github runs the same on every push to main and every pull request. tools dont catch everything (verbs, a number with a bad name), so read your own diff.
