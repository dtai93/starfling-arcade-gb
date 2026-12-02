// Patrol in a kite-bird V, telegraph, then dive toward the raft.
import { drawTelegraph } from "./telegraphs.js";

export function makeHawk(x, y, side = 1) {
  return { kind: "KITE HAWK", x, y, originX: x, side, t: 0, state: "patrol", radius: 25, alive: true, hit: false };
}

export function updateHawk(enemy, player, dt) {
  enemy.t += dt;
  if (enemy.state === "patrol") {
    enemy.x = enemy.originX + Math.sin(enemy.t * 2) * 54;
    if (enemy.t > 1.15) { enemy.state = "warn"; enemy.t = 0; }
  } else if (enemy.state === "warn" && enemy.t > 0.9) {
    enemy.state = "dive"; enemy.t = 0;
  } else if (enemy.state === "dive") {
    enemy.x += Math.sign(player.x - enemy.x) * 145 * dt;
    enemy.y += 230 * dt;
    if (enemy.y > 690) { enemy.state = "patrol"; enemy.t = 0; enemy.y = 90; enemy.originX = enemy.x; }
  }
}

export function drawHawk(ctx, enemy, showLabel = true) {
  ctx.save(); ctx.translate(enemy.x, enemy.y);
  ctx.shadowColor = "#ffd05c"; ctx.shadowBlur = 17;
  ctx.fillStyle = "#e94b4c"; ctx.strokeStyle = "#1b1430"; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-34, -9); ctx.lineTo(-8, -1); ctx.lineTo(0, 18);
  ctx.lineTo(10, -1); ctx.lineTo(36, -12); ctx.lineTo(9, -15); ctx.lineTo(0, -4); ctx.lineTo(-9, -16); ctx.closePath();
  ctx.fill(); ctx.stroke(); ctx.shadowBlur = 0;
  ctx.strokeStyle = "#ffd05c"; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(-26, -8); ctx.lineTo(-8, -3); ctx.moveTo(26, -9); ctx.lineTo(9, -3); ctx.stroke();
  ctx.fillStyle = "#ffdb68"; ctx.beginPath(); ctx.arc(2, -4, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#1b1430"; ctx.beginPath(); ctx.arc(4, -4, 2, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#f4b24c"; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(0, 15); ctx.lineTo(-7, 28); ctx.lineTo(0, 24); ctx.lineTo(7, 31); ctx.stroke();
  ctx.restore();
  if (enemy.state === "warn") drawTelegraph(ctx, enemy.x, enemy.y + 38, enemy.side);
  if (showLabel && (enemy.state === "warn" || enemy.state === "dive")) {
    ctx.font = "bold 18px Trebuchet MS"; ctx.textAlign = "center";
    ctx.strokeStyle = "#1b1430"; ctx.lineWidth = 5; ctx.strokeText(enemy.kind, enemy.x, enemy.y - 31);
    ctx.fillStyle = "#fff2ce"; ctx.fillText(enemy.kind, enemy.x, enemy.y - 31);
  }
}
