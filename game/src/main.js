// Boot input, the fixed-step simulation, and the river-night renderer.
import { STEP } from "./core/config.js";
import { random, seedRandom } from "./core/random.js";
import { endInputFrame, held, installInput, pointerState, scriptInputFrame, tapped } from "./core/input.js";
import { setupCanvas } from "./render/canvas-setup.js";
import { drawRiver } from "./render/river-scene.js";
import { drawNa } from "./render/sprites-na.js";
import { makePlayer, updatePlayer } from "./play/raft-player.js";
import { drawAimArc } from "./play/aim-arc.js";
import { drawStar, makeStar, updateStar } from "./play/star-boomerang.js";
import { playerHit, starHits } from "./play/collisions.js";
import { drawPops, scorePop, updatePops } from "./play/chain-scoring.js";
import { makeSoot, drawSoot, updateSoot } from "./enemies/soot-puff.js";
import { makeHawk, drawHawk, updateHawk } from "./enemies/kite-hawk.js";
import { makeCandleFleet, makeCandleThief, drawCandleBoats, drawCandleThief, updateCandleThief } from "./enemies/candle-thief.js";
import { makeFirecrackerToad, drawFirecrackerToad, triggerToadBlast, toadBlastHitsPlayer, updateFirecrackerToad } from "./enemies/firecracker-toad.js";
import { makeRainImp, drawRainImp, drawRainShots, updateRainImp } from "./enemies/rain-imp.js";
import { makeEclipseToadBoss, updateEclipseToad, bossWeakSpot, damageBoss, bossHitsPlayer, drawEclipseToad, drawBossTongue, drawBossStatus } from "./enemies/eclipse-toad-boss.js";
import { drawGrazeSparks, updateGraze } from "./play/graze.js";
import { makeWaveDirector, updateWaveDirector } from "./play/wave-director.js";
import { patternForWave } from "./play/wave-patterns.js";
import { continueWithCredit, loseCandleLife, loseLife, makeLifeCredits } from "./play/lives-credits.js";
import { makeGameState, transitionGame } from "./play/game-state.js";
import { drawHudTop } from "./ui/hud-top.js";
import { drawKeyHint } from "./ui/key-hint-bar.js";
import { drawGameOver } from "./ui/game-over-card.js";
import { drawShotDecor, shotPreset } from "./shots/shot-scenes.js";
import { drawDeathReason } from "./ui/death-reason.js";
import {
  playDash, playFanfare, playFever, playFling, playGameOver, playGraze, playHit,
  playPop, playReturn, playToadBlast, startFestivalLoop, toggleMute,
} from "./audio/synth.js";
import { chargeFever, makeFever, updateFever } from "./play/festival-fever.js";
import { drawWaveCard } from "./ui/wave-card.js";
import { drawAttract } from "./ui/title-attract.js";
import { loadScores, saveRun } from "./core/storage.js";
import { drawCallouts, makeCallouts, triggerCallout, updateCallouts } from "./render/callouts.js";
import { evaluateFeats } from "./play/feats.js";
import { burstParticles, drawParticles, updateParticles } from "./render/particles.js";
import { drawScreenFx, impactScreen, makeScreenFx, shakeWorld, stopForFrames, updateScreenFx } from "./render/screen-fx.js";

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

function plate(text, x, y, size = 25) {
  ctx.font = `bold ${size}px Trebuchet MS, Segoe UI, sans-serif`;
  ctx.textAlign = "center"; ctx.lineWidth = 6; ctx.strokeStyle = "#1b1430";
  ctx.strokeText(text, x, y); ctx.fillStyle = "#fff1c8"; ctx.fillText(text, x, y);
}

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

function prepareShot() {
  if (!shotName) return;
  const preset = shotPreset(shotName);
  transitionGame(gameState, "play"); player.x = preset.x;
  for (let i = 0; i < 48; i++) {
    scriptInputFrame({ x: preset.pointer?.x ?? player.x + 280, y: preset.pointer?.y ?? 330, held: true });
    update(STEP);
  }
  scriptInputFrame({ x: preset.pointer?.x ?? player.x + 280, y: preset.pointer?.y ?? 330, released: true });
  update(STEP);
  for (let i = 0; i < 36; i++) { scriptInputFrame(); update(STEP); }
  score = preset.score; wave = preset.wave; lifeCredits = makeLifeCredits();
  eclipseBoss = shotName === "boss" ? makeEclipseToadBoss() : null;
  if (eclipseBoss) {
    eclipseBoss.rise = 1; eclipseBoss.y = 235; eclipseBoss.moon = 0.6;
    eclipseBoss.hp = 6; eclipseBoss.phase = "lash"; eclipseBoss.lash = 1;
    eclipseBoss.tongueX = 620; eclipseBoss.tongueY = 580;
  }
  lifeCredits.lives = preset.lives; transitionGame(gameState, preset.mode);
  player.x = preset.x; player.y = 625; enemies = preset.enemies; pops = [];
  grazeSparks = [];
  if (shotName === "cover") {
    const imp = enemies.find((enemy) => enemy.kind === "RAIN IMP");
    if (imp) {
      const passingShot = { x: player.x + 60, y: player.y, radius: 8, alive: true, grazed: false };
      imp.shots.push(passingShot);
      updateGraze(player, [passingShot], grazeSparks, 0);
    }
  }
  candleBoats = makeCandleFleet();
  for (let i = preset.candlesRemaining; i < candleBoats.length; i++) candleBoats[i].alive = false;
  player.dashCooldown = shotName === "boss" ? 0.68 : 0;
  maxChain = shotName === "gameover" ? 9 : 0;
  candlesSaved = shotName === "gameover" ? 31 : preset.candlesRemaining;
  totalCandlesSaved = candlesSaved;
  waveScores = shotName === "gameover"
    ? [11200, 23600, 19800, 35100, 30200, 48600, 41500, 59300, 52800, 72100, 68100, 186920]
    : [];
  particles = [];
  screenFx.shake = 0; screenFx.flash = 0; screenFx.hitStop = 0;
  if (shotName === "cover") {
    burstParticles(particles, 820, 195, 48, ["#ffda78", "#f27662", "#7ed5d0"]);
    burstParticles(particles, 880, 425, 22, ["#ffe18a", "#f65b49", "#fff0b5"]);
  } else if (shotName === "boss") {
    burstParticles(particles, 715, 525, 18, ["#ffe08a", "#ffb65f", "#fff4c4"]);
  }
  damageCount = shotName === "gameover" ? 1 : 0;
  feverActivations = shotName === "boss" ? 1 : 0;
  bossesDefeated = 0; grazeCount = 0; longFlings = 0;
  waveCardTimer = 0;
  fever = makeFever();
  fever.meter = shotName === "cover" ? 0.8 : shotName === "aim" ? 0.3 : 1;
  if (shotName === "boss") fever.timer = 8;
  star = makeStar();
  if (shotName === "cover" || shotName === "boss") {
    star.mode = "return"; star.x = shotName === "cover" ? 745 : 620;
    star.y = shotName === "cover" ? 430 : 580;
    star.chain = shotName === "cover" ? 5 : 3; star.long = true;
    star.fever = shotName === "boss";
  }
  if (preset.pointer) scriptInputFrame(preset.pointer);
  else scriptInputFrame();
  window.__shotReady = true;
}

prepareShot();

function render() {
  ctx.save();
  shakeWorld(ctx, screenFx, sceneTime);
  drawRiver(ctx, sceneTime, eclipseBoss);
  drawBossTongue(ctx, eclipseBoss);
  drawBossStatus(ctx, eclipseBoss);
  drawCandleBoats(ctx, candleBoats, sceneTime);
  drawAimArc(ctx, player, pointerState());
  for (const enemy of enemies) {
    if (enemy.kind === "SOOT PUFF") drawSoot(ctx, enemy);
    else if (enemy.kind === "KITE HAWK") drawHawk(ctx, enemy);
    else if (enemy.kind === "CANDLE THIEF") drawCandleThief(ctx, enemy);
    else if (enemy.kind === "FIRECRACKER TOAD") drawFirecrackerToad(ctx, enemy);
    else if (enemy.kind === "RAIN IMP") { drawRainImp(ctx, enemy); drawRainShots(ctx, enemy); }
  }
  drawStar(ctx, star);
  drawNa(ctx, player.x, player.y, player.invulnerable, player.dashCooldown, sceneTime);
  drawPops(ctx, pops);
  drawCallouts(ctx, callouts);
  drawGrazeSparks(ctx, grazeSparks);
  drawParticles(ctx, particles);
  ctx.restore();
  drawScreenFx(ctx, screenFx, lifeCredits.lives);
  if (!shotName) drawWaveCard(ctx, wave, waveCardTimer, {
    phase: waveDirector.phase, pattern: patternForWave(wave),
    candles: candleBoats.filter((boat) => boat.alive).length,
  });
  if (gameState.mode === "title") drawAttract(ctx, sceneTime, hiScores);
  if (deathTimer > 0) drawDeathReason(ctx, deathTarget, deathCause);
  if (shotName) drawShotDecor(ctx, shotName);
  if (gameState.mode === "pause") plate("PAUSED · P TO RETURN", 640, 390, 40);
  const best = shotName ? 210000 : Math.max(210000, hiScores[0]?.score ?? 0);
  if (gameState.mode === "gameover") drawGameOver(ctx, {
    score, best, wave, chain: maxChain, candles: candlesSaved, cause: deathCause,
    waveScores,
    feats: shotName === "gameover" ? [
      { name: "10-STAR CHAIN", icon: "10" },
      { name: "NO-HIT WAVE", icon: "0" },
      { name: "SAVE ALL CANDLES", icon: "5" },
    ] : evaluateFeats({
      score, wave, chain: maxChain, candles: totalCandlesSaved, hits: damageCount,
      feverActivations, bossesDefeated, grazes: grazeCount, longFlings,
    }),
    scores: shotName === "gameover" ? undefined : hiScores,
    canContinue: !shotName && lifeCredits.lives === 0 && lifeCredits.credits > 0,
  });
  drawHudTop(ctx, {
    score, best, lives: lifeCredits.lives, credits: lifeCredits.credits,
    wave, fever: fever.meter, feverActive: fever.timer > 0,
    feverSeconds: fever.timer, chain: star.chain,
  });
  drawKeyHint(ctx, 7, muted);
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
