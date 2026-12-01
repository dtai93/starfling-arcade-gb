// Describe deterministic gameplay states used to compose the four real-game captures.
import { makeHawk } from "../enemies/kite-hawk.js";
import { makeSoot } from "../enemies/soot-puff.js";
import { makeFirecrackerToad } from "../enemies/firecracker-toad.js";
import { makeRainImp } from "../enemies/rain-imp.js";

export function shotPreset(name) {
  const scene = { mode: "play", score: 128450, wave: 7, lives: 3, candlesRemaining: 5, x: 470, pointer: { x: 830, y: 430, held: true }, enemies: [], callout: "5-STAR CHAIN!" };
  if (name === "aim") {
    scene.score = 48200; scene.wave = 3; scene.x = 455; scene.callout = "HOLD · AIM · RELEASE";
    scene.pointer = { x: 915, y: 440, held: true };
    scene.enemies = [makeHawk(590, 265), makeHawk(770, 245), makeSoot(280, 245), makeSoot(410, 240), makeSoot(940, 245)];
    for (const e of scene.enemies) if (e.kind === "KITE HAWK") e.state = "warn";
  } else if (name === "boss") {
    scene.score = 163720; scene.wave = 10; scene.x = 438; scene.callout = "WEAK SPOT x3";
    scene.pointer = { x: 720, y: 330, held: false };
    scene.enemies = [makeHawk(780, 210)];
  } else if (name === "gameover") {
    scene.mode = "gameover"; scene.score = 186920; scene.wave = 12; scene.lives = 0; scene.x = 468;
    scene.callout = "HIT BY KITE HAWK DIVE — WATCH THE RED CHEVRONS";
    const culprit = makeHawk(650, 505); culprit.state = "warn"; scene.enemies = [culprit];
  } else {
    scene.candlesRemaining = 4;
    const toad = makeFirecrackerToad(870, 430, 1);
    toad.blast = 0.34;
    const leftImp = rainFan(235, 330, scene.x, 565);
    const rightImp = rainFan(1050, 330, scene.x, 565);
    scene.enemies = [
      makeHawk(730, 220, 1), makeHawk(820, 185, -1), makeHawk(910, 220, -1),
      makeSoot(285, 208, 0), makeSoot(365, 165, 1.4), makeSoot(1030, 245, 2.2),
      toad, leftImp, rightImp,
    ];
    for (const e of scene.enemies) if (e.kind === "KITE HAWK") e.state = "warn";
  }
  return scene;
}

function rainFan(x, y, targetX, targetY) {
  const imp = makeRainImp(x, y);
  imp.timer = 1.8;
  const center = Math.atan2(targetY - y, targetX - x);
  for (const spread of [-0.42, -0.21, 0, 0.21, 0.42]) {
    const angle = center + spread;
    imp.shots.push({
      x: x + Math.cos(angle) * 82, y: y + Math.sin(angle) * 82,
      vx: Math.cos(angle) * 215, vy: Math.sin(angle) * 215,
      radius: 8, alive: true, grazed: false,
    });
  }
  return imp;
}

export function drawShotDecor(ctx, name) {
  if (name === "cover") {
    ctx.save(); ctx.translate(690, 500); ctx.rotate(-0.14); ctx.textAlign = "left";
    ctx.fillStyle = "#fff1bd"; ctx.font = "bold 52px Trebuchet MS";
    ctx.strokeStyle = "#251836"; ctx.lineWidth = 12; ctx.strokeText("5-STAR CHAIN!", 0, 0);
    ctx.fillText("5-STAR CHAIN!", 0, 0); ctx.restore();
    drawConfetti(ctx, 820, 195);
    badge(ctx, "+150 x5", 690, 365, "#ffd75f"); badge(ctx, "GRAZE +50", 330, 520, "#8de8e1");
    label(ctx, "4 / 5 CANDLES", 1060, 694);
  } else if (name === "aim") {
    ctx.fillStyle = "rgba(31,25,55,.92)"; ctx.strokeStyle = "#efc96e"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(342, 113, 596, 68, 13); ctx.fill(); ctx.stroke();
    label(ctx, "WAVE 3 · KITE HAWK V", 640, 141);
    label(ctx, "HAWKS DIVE ON 3", 640, 168);
    badge(ctx, "HOLD · AIM · RELEASE", 1010, 690, "#fff0bc");
  } else if (name === "boss") {
    drawBoss(ctx); label(ctx, "ECLIPSE TOAD · MOON 60%", 890, 135);
    bossBar(ctx, "MOON", 153, 0.6, "#f5d276");
    bossBar(ctx, "BOSS HP", 184, 0.72, "#f27467");
    drawFan(ctx, 715, 525); label(ctx, "WEAK SPOT x3", 655, 615); label(ctx, "FEVER x2", 1065, 720);
  } else if (name === "gameover") {
    ctx.strokeStyle = "#ff534f"; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.arc(650, 505, 48, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(615, 455); ctx.lineTo(580, 420); ctx.lineTo(606, 425); ctx.stroke();
    label(ctx, "CAUSE OF DEATH", 650, 445);
  }
}

function badge(ctx, text, x, y, color) {
  ctx.font = "bold 23px Trebuchet MS"; ctx.textAlign = "center";
  const width = Math.max(156, ctx.measureText(text).width + 34);
  ctx.fillStyle = "#211a39"; ctx.strokeStyle = "#f4d184"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(x - width / 2, y - 28, width, 42, 12); ctx.fill(); ctx.stroke();
  ctx.fillStyle = color; ctx.fillText(text, x, y);
}

function label(ctx, text, x, y) {
  ctx.font = "bold 21px Trebuchet MS"; ctx.textAlign = "center";
  ctx.fillStyle = "#fff1bd"; ctx.strokeStyle = "#1b1430"; ctx.lineWidth = 7;
  ctx.strokeText(text, x, y); ctx.fillText(text, x, y);
}

function drawBurst(ctx, x, y) {
  ctx.save(); ctx.translate(x, y); ctx.strokeStyle = "#ffca58"; ctx.lineWidth = 12;
  ctx.beginPath(); ctx.moveTo(-62, 0); ctx.lineTo(62, 0); ctx.moveTo(0, -62); ctx.lineTo(0, 62); ctx.stroke();
  ctx.strokeStyle = "#fff0a5"; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 0, 72, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
}

function drawFan(ctx, x, y) {
  ctx.strokeStyle = "#6fe0ed"; ctx.lineWidth = 9;
  for (const dx of [-92, -46, 0, 46, 92]) {
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + dx, y + 100); ctx.stroke();
    ctx.fillStyle = "#9ce9e8"; ctx.beginPath(); ctx.arc(x + dx, y + 100, 8, 0, 7); ctx.fill();
  }
}

function drawConfetti(ctx, x, y) {
  const bits = [[-46,-20,0],[-25,12,1],[2,-31,0],[24,-9,1],[48,18,0],[-8,30,1],[37,-34,1]];
  bits.forEach(([dx, dy, color], i) => {
    ctx.save(); ctx.translate(x + dx, y + dy); ctx.rotate(i * 0.7);
    ctx.fillStyle = color ? "#ffd55b" : "#f05b50";
    ctx.strokeStyle = "#1b1430"; ctx.lineWidth = 2;
    ctx.fillRect(-6, -11, 12, 22); ctx.strokeRect(-6, -11, 12, 22); ctx.restore();
  });
}

function drawBoss(ctx) {
  ctx.save(); ctx.translate(1000, 378);
  ctx.fillStyle = "#528653"; ctx.strokeStyle = "#1b1430"; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.ellipse(0, 0, 154, 125, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#f4d87a"; ctx.beginPath(); ctx.ellipse(-54, -90, 43, 53, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(54, -90, 43, 53, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#211a39"; ctx.beginPath(); ctx.arc(-47, -88, 10, 0, 7); ctx.arc(48, -88, 10, 0, 7); ctx.fill();
  ctx.strokeStyle = "#211a39"; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(0, 24, 78, 0.1, Math.PI - 0.1); ctx.stroke();
  ctx.strokeStyle = "#ed7180"; ctx.lineWidth = 15; ctx.beginPath();
  ctx.moveTo(4, 45); ctx.quadraticCurveTo(-100, 150, -256, 113); ctx.stroke();
  ctx.fillStyle = "#ffb8a0"; ctx.beginPath(); ctx.arc(-250, 113, 19, 0, 7); ctx.fill(); ctx.stroke();
  ctx.restore();
  ctx.fillStyle = "rgba(26,23,48,.65)"; ctx.beginPath(); ctx.arc(1010, 190, 114, 0, 7); ctx.fill();
}

function bossBar(ctx, title, y, value, color) {
  ctx.textAlign = "right"; ctx.font = "bold 16px Trebuchet MS"; ctx.fillStyle = "#fff2ce";
  ctx.fillText(title, 794, y + 18);
  ctx.fillStyle = "#211a39"; ctx.strokeStyle = "#efc96e"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(805, y, 350, 22, 8); ctx.fill(); ctx.stroke();
  ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(809, y + 4, 342 * value, 14, 5); ctx.fill();
}
