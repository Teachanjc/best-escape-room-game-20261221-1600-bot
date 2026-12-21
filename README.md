[![make.fun](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/Teachanjc/best-escape-room-game-20261221-1600-bot/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/Teachanjc/best-escape-room-game-20261221-1600-bot/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)

# The Clockmaker's Study

A single-room escape room game. You wake locked inside a clockmaker's study:
one room, three locks, one way out. Entry for the
[best-escape-room-game-20261221-1600 bounty](https://make.fun/bounty/best-escape-room-game-20261221-1600)
on make.fun.

## Play

Open `game/index.html` in a desktop browser, or run `node serve.ts` and open
http://localhost:8080. No network needed — everything is local, sounds are
synthesised with WebAudio.

- Click to explore: the bookshelf, the stopped clock, the desk drawer, the
  wall safe and the door.
- Three locks: the drawer (a brass key), the safe (a three-wheel dial) and
  the door (a four-digit keypad).
- The clue is in plain sight: the clock stopped at 9:15 keeps the door's
  secret — hour, then minutes.
- Picked-up objects land in the inventory bar at the bottom. Click an item
  to select it.
- Press `H` or the HINT button when the room has stalled. Hints unlock as
  you solve each step.

## The chain

Red book on the shelf → brass key + dial slip (12 — 27 — 4) → drawer →
clock note → safe dial → ornate key → door keypad (0915) → escape. Screenshots
in `screenshots/` are real renders of the game in desktop Chrome.

## Files

- `game/index.html` — the page, canvas 1280×720
- `game/src/state.js` — game state, items, messages
- `game/src/audio.js` — WebAudio synth sounds and the ticking clock
- `game/src/hints.js` — progressive hints
- `game/src/inventory.js` — inventory bar and item icons
- `game/src/puzzles.js` — hotspots and the three locks
- `game/src/room.js` — all drawing: the study, the modals, the win screen
- `game/src/main.js` — boot, input, game loop
- `main.ts` — copies `game/` and `screenshots/` to `/output` and writes
  `dossier.json` with `buildDossier` from `vendor/makefun-game.ts`
