// Boot input, the fixed-step simulation, and the river-night renderer.
import { STEP } from "./core/config.js";
import { random, seedRandom } from "./core/random.js";
import { endInputFrame, held, installInput, pointerState, scriptInputFrame, tapped } from "./core/input.js";
import { setupCanvas } from "./render/canvas-setup.js";
import { makePlayer, updatePlayer } from "./play/raft-player.js";
import { makeStar, updateStar } from "./play/star-boomerang.js";
import { playerHit, starHits } from "./play/collisions.js";
import { scorePop, updatePops } from "./play/chain-scoring.js";
import { makeSoot, updateSoot } from "./enemies/soot-puff.js";
import { makeHawk, updateHawk } from "./enemies/kite-hawk.js";
import { makeCandleFleet, makeCandleThief, updateCandleThief } from "./enemies/candle-thief.js";
import { makeFirecrackerToad, triggerToadBlast, toadBlastHitsPlayer, updateFirecrackerToad } from "./enemies/firecracker-toad.js";
import { makeRainImp, updateRainImp } from "./enemies/rain-imp.js";
import { makeEclipseToadBoss, updateEclipseToad, bossWeakSpot, damageBoss, bossHitsPlayer } from "./enemies/eclipse-toad-boss.js";
import { updateGraze } from "./play/graze.js";
import { makeWaveDirector, updateWaveDirector } from "./play/wave-director.js";
import { continueWithCredit, loseCandleLife, loseLife, makeLifeCredits } from "./play/lives-credits.js";
import { makeGameState, transitionGame } from "./play/game-state.js";
import {
  playDash, playFanfare, playFever, playFling, playGameOver, playGraze, playHit,
  playPop, playReturn, playToadBlast, startFestivalLoop, toggleMute,
} from "./audio/synth.js";
import { chargeFever, makeFever, updateFever } from "./play/festival-fever.js";
import { loadScores, saveRun } from "./core/storage.js";
import { makeCallouts, triggerCallout, updateCallouts } from "./render/callouts.js";
import { burstParticles, updateParticles } from "./render/particles.js";
import { impactScreen, makeScreenFx, stopForFrames, updateScreenFx } from "./render/screen-fx.js";
import { prepareShot } from "./shots/shot-setup.js";
import { drawGameFrame } from "./render/game-frame.js";

const canvas = document.querySelector("#game");
const ctx = setupCanvas(canvas);
installInput(canvas);
seedRandom(Number(new URLSearchParams(location.search).get("seed")) || 7);
const shotName = new URLSearchParams(location.search).get("shot") || "";
window.__shotReady = false;
let player = makePlayer();
let star = makeStar();
let enemies = [], pops = [];
const gameState = makeGameState();
let elapsed = 0, sceneTime = 0, score = 0, wave = 1;
let lifeCredits = makeLifeCredits();
let accumulator = 0, previous = 0;
let deathTimer = 0, deathTarget = null, deathCause = "", pendingGameOver = false;
let muted = false;
let maxChain = 0, candlesSaved = 5;
let candleBoats = makeCandleFleet(), grazeSparks = [];
let fever = makeFever();
let waveCardTimer = 0;
let waveDirector = makeWaveDirector();
let hiScores = loadScores();
let eclipseBoss = null;
let callouts = makeCallouts();
let particles = [];
const screenFx = makeScreenFx();
let damageCount = 0, feverActivations = 0, bossesDefeated = 0, grazeCount = 0, longFlings = 0;
let totalCandlesSaved = 0;
let waveScores = [];

function restart() {
  player = makePlayer(); star = makeStar(); enemies = []; pops = [];
  transitionGame(gameState, "play"); elapsed = 0; sceneTime = 0; score = 0; wave = 1;
  lifeCredits = makeLifeCredits();
  deathTimer = 0; deathTarget = null; deathCause = ""; pendingGameOver = false;
  maxChain = 0; candlesSaved = 5;
  candleBoats = makeCandleFleet(); grazeSparks = [];
  fever = makeFever();
  waveCardTimer = 2.2;
  waveDirector = makeWaveDirector();
  eclipseBoss = null;
  callouts = makeCallouts();
  particles = [];
  screenFx.shake = 0; screenFx.flash = 0; screenFx.hitStop = 0;
  damageCount = 0; feverActivations = 0; bossesDefeated = 0; grazeCount = 0;
  longFlings = 0; totalCandlesSaved = 0;
  waveScores = [];
}

function rewardPop(target) {
  star.chain++;
  maxChain = Math.max(maxChain, star.chain);
  if (star.chain >= 4) triggerCallout(callouts, `${star.chain}-STAR CHAIN!`);
  burstParticles(particles, target.x, target.y, star.chain >= 4 ? 25 : 11);
  if (star.chain >= 4) {
    stopForFrames(screenFx, 4);
    impactScreen(screenFx, 7, .28);
  } else impactScreen(screenFx, 2, .08);
  if (chargeFever(fever, star.chain)) {
    feverActivations++;
    playFever(); triggerCallout(callouts, "FEVER!");
  }
  const pop = scorePop(star.chain, target.x, target.y, star.long);
  pop.points = Math.round(pop.points * currentScoreMultiplier());
  score += pop.points; pops.push(pop);
  playPop(star.chain);
}

function currentScoreMultiplier() {
  return lifeCredits.multiplier * (fever.timer > 0 ? 2 : 1);
}

function playerDamaged(target, cause) {
  if (player.invulnerable > 0 || deathTimer > 0) return;
  damageCount++;
  impactScreen(screenFx, 11, .38);
  burstParticles(particles, player.x, player.y - 20, 20, ["#ff665d", "#ffd77a", "#fff0cf"]);
  loseLife(lifeCredits);
  deathTimer = 0.6; player.invulnerable = 0.9;
  deathTarget = { x: target.x, y: target.y, radius: target.radius || 12 };
  deathCause = cause;
  pendingGameOver = lifeCredits.lives === 0;
  playHit();
}

function update(dt) {
  if (tapped("r")) restart();
  if (tapped("m")) muted = toggleMute();
  if (deathTimer > 0) {
    deathTimer = Math.max(0, deathTimer - dt);
    if (deathTimer === 0 && pendingGameOver) {
      transitionGame(gameState, "gameover");
      hiScores = saveRun(score, wave, maxChain);
      playGameOver();
    }
    endInputFrame(); return;
  }
  if (gameState.mode === "gameover") {
    if (tapped("enter") && continueWithCredit(lifeCredits)) {
      transitionGame(gameState, "play"); pendingGameOver = false; deathCause = ""; deathTarget = null;
      enemies = []; star = makeStar(); player.invulnerable = 1.1; waveCardTimer = 1.8;
    }
    endInputFrame(); return;
  }
  if (gameState.mode === "pause") {
    if (tapped("p")) transitionGame(gameState, "play");
    endInputFrame(); return;
  }
  sceneTime += dt;
  updateCallouts(callouts, dt);
  particles = updateParticles(particles, dt);
  updateScreenFx(screenFx, dt);
  if (gameState.mode !== "title") elapsed += dt;
  updateFever(fever, dt);
  star.fever = fever.timer > 0;
  const pointer = pointerState();
  const dailySeedClick = pointer.released && pointer.x >= 1023 && pointer.x <= 1211 && pointer.y >= 622 && pointer.y <= 655;
  if (gameState.mode === "title" && (tapped("enter") || tapped(" ") || dailySeedClick)) {
    startFestivalLoop();
    transitionGame(gameState, "play"); waveCardTimer = 2.2;
  }
  if (tapped("p") && gameState.mode === "play") transitionGame(gameState, "pause");
  else if (tapped("p") && gameState.mode === "pause") transitionGame(gameState, "play");
  if (gameState.mode === "play") {
    waveCardTimer = Math.max(0, waveCardTimer - dt);
    const direction = Number(held("d") || held("arrowright")) - Number(held("a") || held("arrowleft"));
    if (tapped(" ") && player.dashCooldown === 0) playDash();
    const pointer = pointerState();
    if (pointer.released && star.mode === "ready" && star.charge > 0) playFling();
    if (pointer.released && star.mode === "ready" && star.charge >= 0.6) longFlings++;
    updatePlayer(player, { direction, dash: tapped(" ") }, dt);
    const starWasAway = star.mode !== "ready";
    updateStar(star, player, pointer, dt);
    if (starWasAway && star.mode === "ready" && star.caught) playReturn();
    if (starWasAway && star.mode === "ready" && star.caught && star.lateCatch) {
      score += Math.round(500 * star.caughtChain * currentScoreMultiplier());
      triggerCallout(callouts, "LATE CATCH!");
    }
    const waveTick = updateWaveDirector(waveDirector, dt);
    wave = waveTick.wave;
    if (waveTick.waveStarted) { waveCardTimer = 2.2; playFanfare(); }
    if (waveTick.waveStarted && wave % 5 === 0) eclipseBoss = makeEclipseToadBoss();
    if (waveTick.waveCleared) {
      playFanfare();
      score += Math.round(2000 * currentScoreMultiplier());
      waveScores.push(score);
      candlesSaved = candleBoats.filter((boat) => boat.alive).length;
      totalCandlesSaved += candlesSaved;
      waveCardTimer = 2;
      loseCandleLife(lifeCredits, candlesSaved);
      if (candlesSaved === 0 && lifeCredits.lives === 0) {
        deathTarget = { x: 640, y: 505, radius: 34 };
        deathCause = "NO CANDLE BOATS LEFT AT WAVE END";
        deathTimer = 0.6; pendingGameOver = true;
      }
      candleBoats = makeCandleFleet();
      eclipseBoss = null;
    }
    if (waveTick.spawn) {
      const x = 130 + random() * 1020;
      const type = waveTick.spawn;
      if (type === "soot") {
        const enemy = makeSoot(x, 105, random() * 6);
        enemy.speed *= waveTick.pattern.speed; enemies.push(enemy);
      } else if (type === "hawk") {
        const enemy = makeHawk(x, 100, x < player.x ? 1 : -1);
        enemy.speedScale = waveTick.pattern.speed; enemies.push(enemy);
      } else if (type === "toad") enemies.push(makeFirecrackerToad(x, 520, random() * 6));
      else if (type === "thief") enemies.push(makeCandleThief(x, 110, candleBoats));
      else enemies.push(makeRainImp(x, 120));
    }
    if (eclipseBoss?.alive) {
      updateEclipseToad(eclipseBoss, player, dt);
      const weakSpot = bossWeakSpot(eclipseBoss);
      if (weakSpot && starHits(star, [weakSpot]).length && damageBoss(eclipseBoss)) {
        if (!eclipseBoss.alive) bossesDefeated++;
        triggerCallout(callouts, "WEAK SPOT x3");
        rewardPop({ x: weakSpot.x, y: weakSpot.y });
      }
      if (bossHitsPlayer(eclipseBoss, player)) {
        playerDamaged({ x: eclipseBoss.tongueX, y: eclipseBoss.tongueY, radius: 25 },
          "HIT BY ECLIPSE TOAD TONGUE — WATCH THE RED CHEVRONS");
      }
    }
    for (const enemy of enemies) {
      if (enemy.kind === "SOOT PUFF") updateSoot(enemy, dt, elapsed);
      else if (enemy.kind === "KITE HAWK") updateHawk(enemy, player, dt);
      else if (enemy.kind === "FIRECRACKER TOAD") updateFirecrackerToad(enemy, dt, elapsed);
      else if (enemy.kind === "CANDLE THIEF") {
        updateCandleThief(enemy, candleBoats, dt);
        candlesSaved = candleBoats.filter((boat) => boat.alive).length;
      } else if (enemy.kind === "RAIN IMP") updateRainImp(enemy, player, dt);
      for (const hit of starHits(star, [enemy])) {
        rewardPop(hit);
        if (hit.kind === "FIRECRACKER TOAD") {
          playToadBlast();
          for (const chained of triggerToadBlast(hit, enemies)) rewardPop(chained);
          if (toadBlastHitsPlayer(player, hit)) playerDamaged(hit, "HIT BY FIRECRACKER TOAD BLAST");
        }
      }
      if (enemy.alive && (enemy.kind !== "KITE HAWK" || enemy.state === "dive") && playerHit(player, enemy)) {
        enemy.alive = false;
        playerDamaged(enemy, enemy.kind === "KITE HAWK"
          ? "HIT BY KITE HAWK DIVE — WATCH THE RED CHEVRONS"
          : `HIT BY ${enemy.kind}`);
      }
      if (enemy.kind === "RAIN IMP") {
        for (const shot of enemy.shots) {
          if (playerHit(player, shot)) {
            shot.alive = false; playerDamaged(shot, "HIT BY RAIN IMP FAN — WATCH THE RED CHEVRONS");
          }
        }
      }
    }
    const shots = enemies.filter((enemy) => enemy.kind === "RAIN IMP").flatMap((enemy) => enemy.shots);
    const newGrazes = updateGraze(player, shots, grazeSparks, dt);
    grazeCount += newGrazes.length;
    for (const spark of newGrazes) {
      score += Math.round(spark.value * currentScoreMultiplier());
      playGraze();
    }
    enemies = enemies.filter((enemy) => (enemy.alive || enemy.blast > 0) && enemy.y < 850);
    pops = updatePops(pops, dt);
  }
  endInputFrame();
}

const shotState = {
  gameState, player, star, enemies, pops, score, wave, lifeCredits, eclipseBoss,
  grazeSparks, candleBoats, maxChain, candlesSaved, totalCandlesSaved, waveScores,
  particles, screenFx, damageCount, feverActivations, bossesDefeated, grazeCount,
  longFlings, waveCardTimer, fever,
};
prepareShot(shotName, shotState, STEP, update, scriptInputFrame);
({
  player, star, enemies, pops, score, wave, lifeCredits, eclipseBoss, grazeSparks,
  candleBoats, maxChain, candlesSaved, totalCandlesSaved, waveScores, particles,
  damageCount, feverActivations, bossesDefeated, grazeCount, longFlings,
  waveCardTimer, fever,
} = shotState);
if (shotName) window.__shotReady = true;

function render() {
  drawGameFrame(ctx, {
    sceneTime, screenFx, eclipseBoss, candleBoats, player, enemies, star, pops,
    callouts, grazeSparks, particles, shotName, wave, waveCardTimer, waveDirector,
    gameState, deathTimer, deathTarget, deathCause, score, hiScores, lifeCredits,
    maxChain, candlesSaved, waveScores, damageCount, totalCandlesSaved,
    feverActivations, bossesDefeated, grazeCount, longFlings, fever, muted,
    pointer: pointerState(),
  });
}

function frame(now) {
  if (!previous) previous = now;
  accumulator += Math.min((now - previous) / 1000, 0.1);
  previous = now;
  while (accumulator >= STEP && !window.__shotReady) {
    if (screenFx.hitStop > 0) screenFx.hitStop--;
    else update(STEP);
    accumulator -= STEP;
  }
  render();
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
