// Build deterministic showcase states through the game's scripted input path.
import { makePlayer } from "../play/raft-player.js";
import { makeStar } from "../play/star-boomerang.js";
import { makeCandleFleet } from "../enemies/candle-thief.js";
import { makeEclipseToadBoss } from "../enemies/eclipse-toad-boss.js";
import { updateGraze } from "../play/graze.js";
import { makeLifeCredits } from "../play/lives-credits.js";
import { makeFever } from "../play/festival-fever.js";
import { transitionGame } from "../play/game-state.js";
import { burstParticles } from "../render/particles.js";
import { shotPreset } from "./shot-scenes.js";

export function prepareShot(shotName, state, step, update, scriptInputFrame) {
  if (!shotName) return;
  const preset = shotPreset(shotName);
  transitionGame(state.gameState, "play");
  state.player.x = preset.x;
  for (let i = 0; i < 48; i++) {
    scriptInputFrame({ x: preset.pointer?.x ?? state.player.x + 280,
      y: preset.pointer?.y ?? 330, held: true });
    update(step);
  }
  scriptInputFrame({ x: preset.pointer?.x ?? state.player.x + 280,
    y: preset.pointer?.y ?? 330, released: true });
  update(step);
  for (let i = 0; i < 36; i++) { scriptInputFrame(); update(step); }

  state.score = preset.score;
  state.wave = preset.wave;
  state.lifeCredits = makeLifeCredits();
  state.eclipseBoss = shotName === "boss" ? makeEclipseToadBoss() : null;
  if (state.eclipseBoss) {
    Object.assign(state.eclipseBoss, {
      rise: 1, y: 235, moon: 0.6, hp: 6, phase: "lash", lash: 1,
      tongueX: 620, tongueY: 580,
    });
  }
  state.lifeCredits.lives = preset.lives;
  transitionGame(state.gameState, preset.mode);
  state.player.x = preset.x;
  state.player.y = 625;
  state.enemies = preset.enemies;
  state.pops = [];
  state.grazeSparks = [];
  if (shotName === "cover") {
    const imp = state.enemies.find((enemy) => enemy.kind === "RAIN IMP");
    if (imp) {
      const passingShot = {
        x: state.player.x + 60, y: state.player.y, radius: 8, alive: true, grazed: false,
      };
      imp.shots.push(passingShot);
      updateGraze(state.player, [passingShot], state.grazeSparks, 0);
    }
  }
  state.candleBoats = makeCandleFleet();
  for (let i = preset.candlesRemaining; i < state.candleBoats.length; i++) {
    state.candleBoats[i].alive = false;
  }
  state.player.dashCooldown = shotName === "boss" ? 0.68 : 0;
  state.maxChain = shotName === "gameover" ? 9 : 0;
  state.candlesSaved = shotName === "gameover" ? 31 : preset.candlesRemaining;
  state.totalCandlesSaved = state.candlesSaved;
  state.waveScores = shotName === "gameover"
    ? [11200, 23600, 19800, 35100, 30200, 48600, 41500, 59300, 52800, 72100, 68100, 186920]
    : [];
  state.particles = [];
  state.screenFx.shake = 0;
  state.screenFx.flash = 0;
  state.screenFx.hitStop = 0;
  if (shotName === "cover") {
    burstParticles(state.particles, 820, 195, 48, ["#ffda78", "#f27662", "#7ed5d0"]);
    burstParticles(state.particles, 880, 425, 22, ["#ffe18a", "#f65b49", "#fff0b5"]);
  } else if (shotName === "boss") {
    burstParticles(state.particles, 715, 525, 18, ["#ffe08a", "#ffb65f", "#fff4c4"]);
  }
  state.damageCount = shotName === "gameover" ? 1 : 0;
  state.feverActivations = shotName === "boss" ? 1 : 0;
  state.bossesDefeated = 0;
  state.grazeCount = 0;
  state.longFlings = 0;
  state.waveCardTimer = 0;
  state.fever = makeFever();
  state.fever.meter = shotName === "cover" ? 0.8 : shotName === "aim" ? 0.3 : 1;
  if (shotName === "boss") state.fever.timer = 8;
  state.star = makeStar();
  if (shotName === "cover" || shotName === "boss") {
    state.star.mode = "return";
    state.star.x = shotName === "cover" ? 680 : 620;
    state.star.y = shotName === "cover" ? 605 : 580;
    state.star.chain = shotName === "cover" ? 5 : 3;
    state.star.long = true;
    state.star.fever = shotName === "boss";
  }
  if (preset.pointer) scriptInputFrame(preset.pointer);
  else scriptInputFrame();
}
