Phase 1 foundation
- Added the static HTML canvas game, 16:10 DPR setup, seeded RNG, fixed-step loop, and keyboard/pointer input.
- Implemented raft movement, dash, held-to-aim returning star, dotted arc, collisions, and chain score pops.
- Added Soot Puffs, telegraphed Kite Hawks, the first HUD, and a labeled key-hint bar.
- Added four deterministic scripted shot scenes, a title attract, live wave cards, and four 1280x800 JPEGs.
- Added hit-stop death feedback, run-specific final score/cause, local hi-score persistence, and muted WebAudio effects.
- Added the README, MIT license, and a Node hand-in script using the required dossier caps.
- Verified browser captures, JavaScript syntax, and the copied dossier output; vendor and owner files remain unchanged.
- Next: add more enemy types and wave patterns, credits/continues, candle rescues, boss combat, and a looping festival drum pattern.

## Phase 2 - Waves, enemies, lives
- Added candle boats and thieves, chainable toad blasts, rain-imp fans, and graze rewards.
- Added named enemy mixes, fixed-duration waves, +2,000 clears, and candle-count breathers.
- Added lives and credits, paid continues with a score penalty, and the empty-candle loss rule.
- Centralized title, play, pause, and game-over state while preserving same-frame R restarts.
- Kept hit feedback readable and made kite hawks dangerous only during their warned dive.
- Updated the cover with real toad, rain-imp projectiles, and a detector-triggered graze spark.
- Captured and inspected all four 1280x800 JPEGs and verified the packaged output.
- Checked wave timing, blast radius, graze scoring, JavaScript syntax, and browser rendering.

## Phase 3 - Boss, fever, game over, feats
- Added the Eclipse Toad boss on fifth-wave starts, with rising moon cover, warned tongue lashes, a vulnerable tip, and live moon/HP bars.
- Made the boss target the raft, accept one three-point hit per lash, and leave the scene when its wave ends.
- Completed eight-second Festival Fever with a gold double-size star, x2 scoring, and a visible countdown.
- Added fixed-step animated chain, fever, weak-spot, and long-fling catch callouts with risk bonus scoring.
- Added twelve run-stat feats and medal icons, plus normalized local records with validated three-character initials.
- Added actual wave-score sparkline data, score-based rank, local hi-score table, and a clearer title attract guide.
- Refreshed all four 1280x800 game captures and visually checked their HUD, action, score cards, and text placement.
- Verified the boss state transitions, browser renders, module syntax, and packaged game/dossier output.

## Phase 4 - Look, juice, audio
- Repainted the Thu Bon river with layered Hoi An shop-houses, paper decorations, moon bloom, water reflections, and candle ripples.
- Reworked Na's hair, face, tunic, sash, and bamboo raft; added bright silhouette accents to each enemy.
- Added seeded paper bursts, impact shake, four-frame chain hit-stop, white flash, and low-life edge tint.
- Restyled the top HUD and keycaps, added raft life icons, and moved boss bars clear of its face.
- Added synthesized fling, catch, chain, Fever, dash, hit, graze, blast, wave, and game-over sounds plus a mute-aware festival drum loop.
- Refreshed and inspected all four 1280x800 JPEG scenes; every capture remained below 256 KiB with no browser console errors.
- Pushed each art, sprite, effects, and HUD milestone; audio milestone is the final Phase 4 change.
- Repositioned the cover star onto its dotted return arc, reviewed the final set, and verified packaged output with `node main.ts`.
## Phase 5 - Final screenshots
- Cover critique: the chain callout read strongly, but the mouse release hint was inaccurate; changed the keycap to LMB RELEASE FLING.
- Aim critique: dotted arc, wave card, and red hawk telegraphs were readable at thumbnail scale; kept their composition.
- Boss critique: Eclipse Toad, moon cover, both bars, Fever state, and weak-spot callout were visible; kept the composition.
- Game-over critique: score report and death reason read clearly, but the culprit portrait clipped at the right edge; moved it inside the card.
- Captured and inspected the full four-shot set across three passes; third-pass render sizes matched the previous pass.
- Final screenshots are 1280x800 JPEGs under 256 KiB; the gshot runs reported no browser console errors.

## Phase 6 - Final review
- Separated deterministic shot setup and full-frame rendering from the boot loop; all game modules now stay within 300 lines.
- Re-captured and inspected the cover, aim, boss, and game-over screenshots at 1280x800; all remain below 256 KiB.
- Verified the plain title page and every scripted screenshot in headless Chrome with no game console errors.
- Exercised Enter, A movement, held mouse aim/release, and R restart through real Chrome input events.
- Parsed all 43 JavaScript modules and checked source comments, seeded randomness, and static-only game assets.
- Ran `main.ts` twice into `out/`; dossier hashes matched, with the game entry and four screenshots copied correctly.
- Confirmed README sections, screenshot metadata, MIT license, ignore rules, and unchanged vendor/owner files.

## Phase 7 - Cover refinement
- Removed enemy-name overlays and the bottom key strip from the cover only; removed the stray raft-name label.
- Enlarged cover HUD labels on their plates and retained the score, lives, wave, and Fever meter.
- Made the Eclipse Toad the oversized cover centerpiece, partially obscuring the moon behind the Hoi An houses.
- Added prominent MOON and BOSS HP bars, a plated WEAK SPOT x3 callout, and a plated 5-STAR CHAIN headline.
- Kept live gameplay mechanics and non-cover HUD presentation unchanged.
- Re-captured all four deterministic 1280x800 JPEG scenes and checked the full-size images plus a 250px thumbnail contact sheet.
- Added a pre-copy check for exactly four JPEG screenshots; the required dossier caps remain unchanged.
- Verified two `node main.ts` runs produced identical dossier hashes and copied all four screenshots under the byte limit.
- Targeted the cover HUD to eight text runs while preserving score, lives, wave, and Fever visibility.
- Combined the title with the life count, enlarged that plate, and removed cover-only credits clutter.
- Enlarged the Eclipse Toad and placed it behind the Hoi An shopfronts, partly covering the full moon.
- Kept the labeled Moon and boss-health bars, enlarged the weak-spot cue, and retained the 5-STAR CHAIN headline.
- Re-captured all four deterministic screenshots and inspected each full-size image.
- Reviewed a temporary 250px four-shot contact sheet; cover title, toad silhouette, and chain callout remain distinct.
- Tightened `main.ts` to validate the exact four screenshot names and per-file byte cap.
- Ran `node main.ts` twice; dossier output hashes matched and all JPEGs remained within the limit.
