// Boot input, the fixed-step simulation, and the river-night renderer.
import { STEP } from "./core/config.js";
import { seedRandom } from "./core/random.js";
import { endInputFrame, held, installInput, tapped } from "./core/input.js";
import { setupCanvas } from "./render/canvas-setup.js";
import { drawRiver } from "./render/river-scene.js";
import { drawNa } from "./render/sprites-na.js";
import { makePlayer, updatePlayer } from "./play/raft-player.js";

const canvas = document.querySelector("#game");
const ctx = setupCanvas(canvas);
installInput(canvas);
seedRandom(Number(new URLSearchParams(location.search).get("seed")) || 7);
let player = makePlayer();
let mode = "title", elapsed = 0, score = 0, wave = 1, lives = 3;
let accumulator = 0, previous = 0;

function restart() {
  player = makePlayer(); mode = "play"; elapsed = 0; score = 0; wave = 1; lives = 3;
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
    if (elapsed > 26) { wave = Math.floor(elapsed / 26) + 1; score += 12; }
  }
  endInputFrame();
}

function plate(text, x, y, size = 25) {
  ctx.font = `bold ${size}px Trebuchet MS, Segoe UI, sans-serif`;
  ctx.textAlign = "center"; ctx.lineWidth = 6; ctx.strokeStyle = "#1b1430";
  ctx.strokeText(text, x, y); ctx.fillStyle = "#fff1c8"; ctx.fillText(text, x, y);
}

function render() {
  drawRiver(ctx, elapsed); drawNa(ctx, player.x, player.y, player.invulnerable);
  if (mode === "title") {
    ctx.fillStyle = "rgba(18,18,43,.62)"; ctx.fillRect(285, 115, 710, 300);
    plate("STARFLING", 640, 185, 68); plate("MID-AUTUMN NIGHT · THU BON RIVER", 640, 232, 24);
    plate("HOW TO FLING", 640, 290, 28);
    plate("HOLD MOUSE TO AIM · RELEASE TO FLING", 640, 329, 22);
    plate("THE STAR RETURNS · CATCH IT TO THROW AGAIN", 640, 363, 21);
    plate("PRESS ENTER TO BEGIN", 640, 465, 26);
  }
  if (mode === "pause") plate("PAUSED · P TO RETURN", 640, 390, 40);
  ctx.textAlign = "left"; ctx.font = "bold 30px Trebuchet MS, sans-serif";
  ctx.fillStyle = "#ffe4a0"; ctx.fillText(`SCORE  ${String(score).padStart(6, "0")}`, 35, 54);
  ctx.fillText(`LIVES ${lives}  ·  CREDITS 2`, 35, 91);
  ctx.textAlign = "right"; ctx.fillText(`WAVE ${wave}`, 1245, 54);
}

function frame(now) {
  if (!previous) previous = now;
  accumulator += Math.min((now - previous) / 1000, 0.1);
  previous = now;
  while (accumulator >= STEP) { update(STEP); accumulator -= STEP; }
  render();
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
