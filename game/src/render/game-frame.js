// Draw the complete game frame from the current simulation state.
import { drawRiver } from "./river-scene.js";
import { drawNa } from "./sprites-na.js";
import { drawAimArc } from "../play/aim-arc.js";
import { drawStar } from "../play/star-boomerang.js";
import { drawPops } from "../play/chain-scoring.js";
import { drawSoot } from "../enemies/soot-puff.js";
import { drawHawk } from "../enemies/kite-hawk.js";
import { drawCandleBoats, drawCandleThief } from "../enemies/candle-thief.js";
import { drawFirecrackerToad } from "../enemies/firecracker-toad.js";
import { drawRainImp, drawRainShots } from "../enemies/rain-imp.js";
import { drawBossTongue, drawBossStatus } from "../enemies/eclipse-toad-boss.js";
import { drawGrazeSparks } from "../play/graze.js";
import { drawHudTop } from "../ui/hud-top.js";
import { drawKeyHint } from "../ui/key-hint-bar.js";
import { drawGameOver } from "../ui/game-over-card.js";
import { drawDeathReason } from "../ui/death-reason.js";
import { drawWaveCard } from "../ui/wave-card.js";
import { drawAttract } from "../ui/title-attract.js";
import { drawCallouts } from "./callouts.js";
import { drawParticles } from "./particles.js";
import { drawScreenFx, shakeWorld } from "./screen-fx.js";
import { drawShotDecor } from "../shots/shot-scenes.js";
import { patternForWave } from "../play/wave-patterns.js";
import { evaluateFeats } from "../play/feats.js";

export function drawGameFrame(ctx, state) {
  const {
    sceneTime, screenFx, eclipseBoss, candleBoats, player, enemies, star, pops,
    callouts, grazeSparks, particles, shotName, wave, waveCardTimer, waveDirector,
    gameState, deathTimer, deathTarget, deathCause, score, hiScores, lifeCredits,
    maxChain, candlesSaved, waveScores, damageCount, totalCandlesSaved,
    feverActivations, bossesDefeated, grazeCount, longFlings, fever, muted,
  } = state;
  ctx.save();
  shakeWorld(ctx, screenFx, sceneTime);
  drawRiver(ctx, sceneTime, eclipseBoss);
  drawBossTongue(ctx, eclipseBoss);
  if (shotName !== "cover") drawBossStatus(ctx, eclipseBoss);
  drawCandleBoats(ctx, candleBoats, sceneTime);
  drawAimArc(ctx, player, state.pointer);
  for (const enemy of enemies) {
    if (enemy.kind === "SOOT PUFF") drawSoot(ctx, enemy, shotName !== "cover");
    else if (enemy.kind === "KITE HAWK") drawHawk(ctx, enemy, shotName !== "cover");
    else if (enemy.kind === "CANDLE THIEF") drawCandleThief(ctx, enemy, shotName !== "cover");
    else if (enemy.kind === "FIRECRACKER TOAD") drawFirecrackerToad(ctx, enemy, shotName !== "cover");
    else if (enemy.kind === "RAIN IMP") { drawRainImp(ctx, enemy, shotName !== "cover"); drawRainShots(ctx, enemy); }
  }
  if (shotName === "cover") drawBossStatus(ctx, eclipseBoss);
  drawStar(ctx, star, shotName !== "cover");
  drawNa(ctx, player.x, player.y, player.invulnerable, player.dashCooldown, sceneTime, shotName !== "cover");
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
  if (gameState.mode === "pause") {
    ctx.font = "bold 40px Trebuchet MS, Segoe UI, sans-serif";
    ctx.textAlign = "center"; ctx.lineWidth = 6; ctx.strokeStyle = "#1b1430";
    ctx.strokeText("PAUSED · P TO RETURN", 640, 390);
    ctx.fillStyle = "#fff1c8"; ctx.fillText("PAUSED · P TO RETURN", 640, 390);
  }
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
    feverSeconds: fever.timer, chain: star.chain, cover: shotName === "cover",
  });
  if (shotName !== "cover") drawKeyHint(ctx, 7, muted);
}
