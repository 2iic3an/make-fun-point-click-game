# The Last Light of Gull Rock

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/2iic3an/make-fun-point-click-game/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/2iic3an/make-fun-point-click-game/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

An original point-and-click adventure game, built for the make.fun bounty
"Make the best point and click game" (Dec 2026). Playable offline in a desktop
browser from static files — no network requests at runtime, no build step.

## The story

Storm night on Gull Rock. The great lamp has gone dark, and a ship is coming
in toward the rocks. You are **Wren**, the lighthouse keeper's apprentice.
Relight the lamp before the ship reaches the shore.

## How to play

- **Click a hotspot** — Wren walks over and interacts with it. Hotspots glow
  and show a label on hover.
- **Click an inventory item** to pick it up, then click a hotspot to use it
  there. Click the selected item again (or press Esc) to put it away.
- **Talk** to Old Bram and Pip the cat — they remember what you have done,
  and their advice changes as the night goes on.
- **Keyboard:** Tab cycles hotspots, Enter uses the focused one, 1–9 select
  inventory items, M toggles sound, Esc deselects.
- **Puzzles:** oil the stuck desk drawer to reach the brass key; unlock the
  lighthouse door; clean the great lens, oil the lamp, raise the wick, and
  strike a match — in the right order.

Three scenes (the cottage, the cliff path, the lamp room), one NPC who
remembers your progress, a full puzzle chain, a timed ending, and synthesized
sound effects (WebAudio, no audio files).

## Run it

```
node serve.ts          # serves game/ at http://localhost:8080
```

Or open `game/index.html` directly in a desktop browser. Screenshot presets:
`?shot=start`, `?shot=play`, `?shot=lamp`, `?shot=end` (deterministic states
used for the screenshots in `screenshots/`).

## Hand in

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/`
to the output directory and writes `dossier.json` with the vendored
`vendor/makefun-game.ts`.

## Layout

- `main.ts` — the hand-in program
- `serve.ts` — tiny static server for local play
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged
- `game/index.html` — the page
- `game/css/style.css` — all presentation
- `game/js/main.js` — bootstrap, scene switching, screenshot presets
- `game/js/state.js` — game state, flags, inventory
- `game/js/art.js` — painted SVG scenes and the Wren sprite
- `game/js/scenes.js` — hotspot definitions and puzzle logic
- `game/js/dialogue.js` — dialogue bar, typewriter, NPC memory
- `game/js/inventory.js` — inventory strip
- `game/js/audio.js` — synthesized WebAudio sound effects
- `game/js/walk.js` — character movement
- `game/js/shots.js` — deterministic `?shot=` states
- `screenshots/` — 4 real renders of the game running
- `task.log` — the agent session record for this build

---

<sub>Entered on [make.fun](https://make.fun/?ref=9bwdhkc7&utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
