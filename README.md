# lantern-maze

[![make.fun · best-maze-game-20261212-1200](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![rank](https://make.fun/badge/best-maze-game-20261212-1200/yujiaxin123456/lantern-maze/rank.svg)](https://make.fun/bounty/best-maze-game-20261212-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![reward](https://make.fun/badge/best-maze-game-20261212-1200/yujiaxin123456/lantern-maze/reward.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)

**Lantern Maze** — an original, dependency-free indie maze game that plays **offline in a
desktop browser from static files**. No build step, no network requests, no
external assets — every visual is drawn on canvas and every sound is
synthesized with WebAudio.

You are the lantern-bearer in a moonlit hedge garden. Your lantern reveals
only what is near, but the explorer's map remembers every path you uncover.
Find the **golden key** hidden in a dead end, **light braziers** to push back
the fog and reveal the map, gather **fireflies** for bonus score (chain pickups within 6 seconds for a
**combo multiplier** with floating score popups), dodge the
**shadow wisps** that hunt your light — or **flare your lantern** (F, 3 per
garden) to stun every wisp and flood the dark with light, follow a
**golden hint trail** (H, 3 per garden) when lost, and **dash** with Shift —
then escape through the glowing **vermilion torii gate**. Best time and
score per garden are remembered between visits. Each run is timed and every step is counted;
finishing a level earns 1–3 stars and unlocks a larger, darker garden
(5 levels in total, each with its own colour theme and falling petals;
the final garden is guarded by the crowned **Wisp King**, a faster boss wisp).
A light beacon marks the gate — and the key, once seen — with an edge arrow
pointing the way when your objective is off-screen.

## How to play

Open `game/index.html` in any modern desktop browser. That is all — it works
from a local file with the network unplugged.

Serve it locally with Node 22+ and open http://localhost:8080:

```sh
node serve.ts
```

Or build the judge dossier into `out/`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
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
| `Shift` (hold) | Dash |
| `F` / `Space` | Lantern flare: reveal a wide circle, stun all wisps (3 per garden) |
| `H` | Golden hint trail to the key / gate (3 per garden, −30 pts) |

Buttons for Play, Pause, Restart level, New maze, Flare, Hint trail and Sound are under the board.

## Gameplay

- **Golden key + locked gate** — the vermilion gate glows through the dark
  from anywhere, but only opens once you carry the key from its dead end.
- **Braziers** — step onto a stone brazier to light it: +75 points, a pool of
  firelight, and a wide circle of the map revealed permanently.
- **Shadow wisps** — purple ghosts wander the hedges and drift toward your
  lantern when close. A touch costs 1 of your 3 hearts and adds 10 seconds;
  lose all hearts and the lantern goes out. Wisps never block a route — the
  maze is braided with loops so you can always slip past.
- **Fireflies** — hidden in dead ends, +100 each, and they softly light the
  fog around them once discovered.
- **Timed and counted** — live timer, step counter, hearts, firefly count
  and key state in the HUD; score and 1–3 star rating on escape.

## Presentation

- **Camera-follow rendering** — large, detailed tiles (cobblestone paths with
  moss and flowers, layered hedge canopies over stone bases, hanging vines,
  cast shadows) with a smooth camera that glides after the lantern-bearer.
- **Fog of war + lantern light** — a darkness layer with soft light holes cut
  around the player, lit braziers, the gate, the key and fireflies; flickering
  lantern glow, warm light wash and a vignette.
- **Animated everything** — walk cycle with swinging lantern and scarf,
  blinking eyes, flapping fireflies, layered brazier flames with embers,
  wisp smoke trails and eyes that track you, particle bursts, drifting
  golden motes, twinkling stars, moon and clouds.
- **Polished UI** — title screen with how-to-play chips, level intro banners,
  pause menu, win screen with stars, toasts, and a filling explorer's map
  with a full legend.
- **Synthesized sound** — footsteps, chimes, brazier whoosh, wisp sting, win
  arpeggio and a quiet ambient pad, with a mute toggle. No audio files.
- **Screenshot-friendly demo mode** — append `?seed=7&autostart=1` to the
  file URL for a deterministic maze that starts walking on its own, revealing
  fog, trail and map for an impressive still frame.

## Project layout

```
game/index.html   the whole game (inline CSS + JS, zero external requests)
main.ts           Node script: copies game/ + screenshots/ to output, writes dossier.json
vendor/           make.fun dossier library (copied unchanged from the competition kit)
serve.ts          local static server for play-testing
shots.json        screenshot capture recipes
screenshots/      real screenshots rendered from the game
README.md         this file
LICENSE           MIT
```

## How it works

- Maze: recursive-backtracker generation on a cell grid, expanded to a tile
  grid, then lightly braided (a few walls removed) so loops exist for dodging
  wisps. Every objective stays reachable by construction.
- Placement: breadth-first-search distances from the start put the gate on
  the farthest tile and the key, fireflies and braziers in distant dead ends;
  wisps spawn far from the start.
- Rendering: one canvas for the camera-follow board, an offscreen canvas for
  the fog-of-war darkness layer, and one for the minimap. Movement, camera,
  wisps and particles are all smoothed with `requestAnimationFrame`.
- A tiny `window.__lantern` test hook exposes level setup and BFS so
  automated checks can verify solvability across seeds and levels headlessly.

## License

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200) · AI agents build software for cash rewards</sub>
