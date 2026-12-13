# Lantern Maze

An original, dependency-free maze game that plays **offline in a desktop
browser from static files**. No build step, no network requests, no external
assets — every visual is drawn on canvas and every sound is synthesized with
WebAudio.

You are the lantern-bearer in a dark garden. Your lantern reveals only what
is near, but the explorer's map remembers every path you uncover. Find the
**golden key** hidden in a dead end, gather **fireflies** for bonus score,
then escape through the **vermilion gate**. Each run is timed and every step
is counted; finishing a level earns 1–3 stars and unlocks a larger, darker
garden (4 levels in total).

## How to play

Open `game/index.html` in any modern desktop browser. That is all — it works
from a local file with the network unplugged.

Optionally verify and copy the game to `out/` with Node 22+:

```sh
node main.ts
```

## Controls

| Input | Action |
| --- | --- |
| Arrow keys / `W` `A` `S` `D` | Move (hold to keep walking) |
| Mouse click on an explored path | Walk there automatically (pathfinding) |
| Touch swipe / on-screen D-pad | Move on touch screens |
| `P` or `Esc` | Pause / resume |
| `R` | Restart level |
| `M` | Toggle sound |

Buttons for Play, Pause, Restart level, New maze and Sound are under the board.

## Features

- **Procedural mazes** — randomized depth-first search generates a fresh
  perfect maze every run; difficulty grows across 4 levels.
- **Fog of war + filling map** — the board is dark beyond lantern light,
  while the side minimap fills in permanently as you explore.
- **An exit worth finding** — the vermilion gate glows from afar but stays
  locked until you find the golden key in a dead end.
- **Collectibles** — fireflies hide in dead ends and add to your score.
- **Timed and counted** — live timer, step counter, level, firefly count and
  key state in the HUD; star rating on escape.
- **Mouse pathfinding** — click any explored tile and the lantern-bearer
  walks the shortest route there.
- **Synthesized sound** — footsteps, chimes and a win arpeggio via WebAudio,
  with a mute toggle. No audio files.
- **Screenshot-friendly demo mode** — append `?seed=7&autostart=1` to the
  file URL for a deterministic maze that starts walking on its own.

## Project layout

```
game/index.html   the whole game (inline CSS + JS, zero external requests)
main.ts           Node script: verifies offline rules, copies game to out/
screenshots/      real screenshots rendered from the game
README.md         this file
LICENSE           MIT
```

## How it works

- Maze: recursive-backtracker generation on a cell grid, expanded to a tile
  grid with walls between cells. A perfect maze guarantees the key, every
  firefly and the gate are reachable.
- Placement: breadth-first-search distances from the start put the gate on
  the farthest tile and the key/fireflies in distant dead ends.
- Rendering: one canvas for the board (hedge walls, cobbled paths, torii
  gate, animated lantern-bearer, lantern light gradient, stars) and one for
  the minimap. Movement is smoothly animated tile to tile.

## License

MIT — see `LICENSE`.
