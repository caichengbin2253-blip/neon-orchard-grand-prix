# Neon Orchard Grand Prix — a tiny sunset kart racer

![make.fun](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)
![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/caichengbin2253-blip/neon-orchard-grand-prix/rank.svg)
![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/caichengbin2253-blip/neon-orchard-grand-prix/reward.svg)

Entry for the [“Make the best kart racer game” bounty on make.fun](https://make.fun/bounty/best-kart-racer-game-20261222-1600).

Eight karts, one plum-and-lantern orchard circuit at sunset, three laps.
You start on the grid, chase seven named rivals through S-curves and a
lookout climb, smash glowing item crates for boosts, shields and a
magnet, drift through corners to charge a boost, and cross the chequered
finish line first to lift the Orchard Cup.

## How to play

Open `game/index.html` in desktop Chrome. That's it — no server, no
build step, no network requests, `file://` works. Everything is drawn
and synthesised by the game's own code: no libraries, no image or
audio files.

- **W / ↑** accelerate (or hold the mouse button), **S / ↓** brake
- **A D / ← →** steer — moving the mouse steers too
- **SPACE** (hold while steering) drift; release for a drift boost
- **E** (or double-click / right-click) use the item in your slot
- **P** pause, **M** mute, **ENTER** start / race again

## What's in the race

- A complete original circuit: start gantry and chequered line, orchard
  sweeps, a river-bend drop, lantern S-curves, a steep lookout climb
  and a plunge back to the straight — with hills, fog and a sunset sky.
- A starting grid of 8 karts with names, colours and a countdown.
- 7 AI rivals (Mira, Boris, Pippa, Kaz, Lena, Otto, Suki) with their
  own pace, lane wobble, gentle rubber-banding and bump collisions.
- Glowing **item crates** across the road: Starfruit Boost, Chili Dash,
  Bubble Shield and Orchard Magnet.
- Lap counter (3 laps), live place, standings tower, circuit minimap,
  race clock, speedometer, drift-charge bar and an item slot.
- A finish you can cross first: podium screen with the full result
  table and your race time.
- Synthesised engine hum, beeps and jingles via WebAudio; particles,
  exhaust flames, speed lines and confetti.

## Screenshots

`screenshots/` holds four real renders of the game's own code
(starting grid, mid-race lap 2, final-lap boost, winning finish),
captured from `game/index.html?shot=grid|race|item|finish`.

## Layout

- `game/index.html` — the whole game, one static file.
- `main.ts` — Node 22 entry point: copies `game/` and `screenshots/`
  to the output directory and writes `dossier.json`.
- `vendor/makefun-game.ts` — the make.fun kit library, unchanged.
- `screenshots/` — the four renders above.
- `LICENSE` — MIT.
