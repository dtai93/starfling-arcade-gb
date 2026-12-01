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
import { drawHudTop } from "./ui/hud-top.js";
import { drawKeyHint } from "./ui/key-hint-bar.js";
import { drawGameOver } from "./ui/game-over-card.js";
import { drawShotDecor, shotPreset } from "./shots/shot-scenes.js";

const canvas = document.querySelector("#game");
const ctx = setupCanvas(canvas);
installInput(canvas);
seedRandom(Number(new URLSearchParams(location.search).get("seed")) || 7);
const shotName = new URLSearchParams(location.search).get("shot") || "";
window.__shotReady = false;
let player = makePlayer();
let star = makeStar();
let enemies = [], pops = [], nextSpawn = 1.2, spawnCount = 0;
let mode = "title", elapsed = 0, score = 0, wave = 1, lives = 3;
let accumulator = 0, previous = 0;

function plate(text, x, y, size = 25) {
  ctx.font = `bold ${size}px Trebuchet MS, Segoe UI, sans-serif`;
  ctx.textAlign = "center"; ctx.lineWidth = 6; ctx.strokeStyle = "#1b1430";
  ctx.strokeText(text, x, y); ctx.fillStyle = "#fff1c8"; ctx.fillText(text, x, y);
}

function restart() {
  player = makePlayer(); star = makeStar(); enemies = []; pops = [];
  nextSpawn = 1.2; spawnCount = 0; mode = "play"; elapsed = 0; score = 0; wave = 1; lives = 3;
}

function update(dt) {
  elapsed += dt;
  if (tapped("r")) restart();
  if (mode === "title" && (tapped("enter") || tapped(" "))) mode = "play";
  if (tapped("p") && mode === "play") mode = "pause";
  else if (tapped("p") && mode === "pause") mode = "play";
  if (mode === "play") {
    const direction = Number(held("d") || held("arrowright")) - Number(held("a") || held("arrowleft"));
    updatePlayer(player, { direction, dash: tapped(" ") }, dt);
    updateStar(star, player, pointerState(), dt);
    if (elapsed > 26) wave = Math.floor(elapsed / 26) + 1;
    if (elapsed >= nextSpawn) {
      const x = 130 + random() * 1020;
      enemies.push(spawnCount++ % 3 === 2 ? makeHawk(x, 100, x < player.x ? 1 : -1) : makeSoot(x, 105, random() * 6));
      nextSpawn += Math.max(0.9, 2.7 - wave * 0.1);
    }
    for (const enemy of enemies) {
      if (enemy.kind === "SOOT PUFF") updateSoot(enemy, dt, elapsed);
      else updateHawk(enemy, player, dt);
      for (const hit of starHits(star, [enemy])) {
        star.chain++;
        const pop = scorePop(star.chain, hit.x, hit.y, star.long);
        score += pop.points; pops.push(pop);
      }
      if (enemy.alive && playerHit(player, enemy)) {
        enemy.alive = false; lives = Math.max(0, lives - 1);
        if (lives === 0) { mode = "gameover"; break; }
      }
    }
    enemies = enemies.filter((enemy) => enemy.alive && enemy.y < 850);
    pops = updatePops(pops, dt);
  }
  endInputFrame();
}

function prepareShot() {
  if (!shotName) return;
  const preset = shotPreset(shotName);
  mode = "play"; player.x = preset.x;
  for (let i = 0; i < 48; i++) {
    scriptInputFrame({ x: preset.pointer?.x ?? player.x + 280, y: preset.pointer?.y ?? 330, held: true });
    update(STEP);
  }
  scriptInputFrame({ x: preset.pointer?.x ?? player.x + 280, y: preset.pointer?.y ?? 330, released: true });
  update(STEP);
  for (let i = 0; i < 36; i++) { scriptInputFrame(); update(STEP); }
  score = preset.score; wave = preset.wave; lives = preset.lives; mode = preset.mode;
  player.x = preset.x; player.y = 625; enemies = preset.enemies; pops = [];
  star = makeStar();
  if (shotName === "cover" || shotName === "boss") {
    star.mode = "return"; star.x = shotName === "cover" ? 745 : 690;
    star.y = shotName === "cover" ? 430 : 370;
    star.chain = shotName === "cover" ? 5 : 3; star.long = true;
    star.fever = shotName === "boss";
  }
  if (preset.pointer) scriptInputFrame(preset.pointer);
  else scriptInputFrame();
  window.__shotReady = true;
}

prepareShot();

function render() {
  drawRiver(ctx, elapsed);
  drawAimArc(ctx, player, pointerState());
  for (const enemy of enemies) {
    if (enemy.kind === "SOOT PUFF") drawSoot(ctx, enemy);
    else drawHawk(ctx, enemy);
  }
  drawStar(ctx, star);
  drawNa(ctx, player.x, player.y, player.invulnerable);
  drawPops(ctx, pops);
  if (shotName) drawShotDecor(ctx, shotName);
  if (mode === "title") {
    ctx.fillStyle = "rgba(18,18,43,.62)"; ctx.fillRect(285, 115, 710, 300);
    plate("STARFLING", 640, 185, 68); plate("MID-AUTUMN NIGHT · THU BON RIVER", 640, 232, 24);
    plate("HOW TO FLING", 640, 290, 28);
    plate("HOLD MOUSE TO AIM · RELEASE TO FLING", 640, 329, 22);
    plate("THE STAR RETURNS · CATCH IT TO THROW AGAIN", 640, 363, 21);
    plate("PRESS ENTER TO BEGIN", 640, 465, 26);
  }
  if (mode === "pause") plate("PAUSED · P TO RETURN", 640, 390, 40);
  if (mode === "gameover") drawGameOver(ctx);
  drawHudTop(ctx, { score, best: 210000, lives, wave, fever: Math.min(1, score / 160000), chain: star.chain });
  drawKeyHint(ctx, 7);
}

function frame(now) {
  if (!previous) previous = now;
  accumulator += Math.min((now - previous) / 1000, 0.1);
  previous = now;
  while (accumulator >= STEP && !window.__shotReady) { update(STEP); accumulator -= STEP; }
  render();
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
