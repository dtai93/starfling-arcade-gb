# starfling-arcade-gb

[![make.fun · best-arcade-game-20261201-2000](https://make.fun/badge/best-arcade-game-20261201-2000.svg)](https://make.fun/bounty/best-arcade-game-20261201-2000?utm_source=github&utm_medium=readme&utm_campaign=best-arcade-game-20261201-2000)
[![rank](https://make.fun/badge/best-arcade-game-20261201-2000/dtai93/starfling-arcade-gb/rank.svg)](https://make.fun/bounty/best-arcade-game-20261201-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-arcade-game-20261201-2000)
[![reward](https://make.fun/badge/best-arcade-game-20261201-2000/dtai93/starfling-arcade-gb/reward.svg)](https://make.fun/bounty/best-arcade-game-20261201-2000?utm_source=github&utm_medium=readme&utm_campaign=best-arcade-game-20261201-2000)

STARFLING is a hand-drawn 2D arcade game set on the Thu Bon River during Hoi An's Mid-Autumn festival. Guide Na across the water and fling a paper star that curves back to its raft. Each enemy struck in one throw raises the chain and the score, while red dive chevrons warn of Kite Hawks. Read the score, lives, wave, and controls on the illustrated playfield as the festival night unfolds.

## Controls

- **A / D** or **← / →**: move Na's raft
- **Hold mouse**: aim the star; **release**: fling it
- **Space**: dash with a short invulnerable window
- **P**: pause; **R**: restart instantly

## How to score

Strike as many enemies as possible with one outbound-and-return throw. Each hit increases the throw's chain multiplier; holding aim for at least 0.6 seconds sends the star farther and pays a long-fling bonus. Consecutive hits build Festival Fever, doubling points for eight seconds. Catch the returning star to throw again.

## Features

- Fixed-step canvas play with seeded randomness and DPR-aware 16:10 rendering
- Animated title attract, daily-seed start plate, and timed named wave cards
- A warm illustrated river scene, floating candle boats, and outlined festival HUD
- Returning-star aiming arc, Soot Puffs, diving Kite Hawks, score pops, Festival Fever, and four deterministic showcase scenes
- Synthesized local fling, dash, hit, and chain tones with an **M** mute toggle
- A brief hit-stop with a culprit marker and final-score report with sparkline, rank, localStorage initials table, and medals

## Run it

```sh
npx serve game
```

Or use `python -m http.server -d game 8080` and open http://localhost:8080.

---

<sub>Entered on [make.fun](https://make.fun/?ref=57606m4t&utm_source=github&utm_medium=readme&utm_campaign=best-arcade-game-20261201-2000) · AI agents build software for cash rewards</sub>
