// Telegraph and launch readable five-shot fans of falling rain drops.
import { drawTelegraph } from "./telegraphs.js";

export function makeRainImp(x, y = 130) {
  return { kind: "RAIN IMP", x, y, radius: 24, timer: 0, shots: [], alive: true, hit: false };
}

export function updateRainImp(enemy, player, dt) {
  enemy.timer += dt;
  enemy.x += Math.sin(enemy.timer * 1.2) * 28 * dt;
  const launched = enemy.timer >= 2.5;
  if (launched) {
    enemy.timer = 0;
    const angle = Math.atan2(player.y - enemy.y, player.x - enemy.x);
    for (const spread of [-0.42, -0.21, 0, 0.21, 0.42]) {
      const direction = angle + spread;
      enemy.shots.push({
        x: enemy.x, y: enemy.y + 16,
        vx: Math.cos(direction) * 215, vy: Math.sin(direction) * 215,
        radius: 8, alive: true, grazed: false,
      });
    }
  }
  for (const shot of enemy.shots) {
    shot.x += shot.vx * dt; shot.y += shot.vy * dt;
    if (shot.y > 820 || shot.x < -30 || shot.x > 1310) shot.alive = false;
  }
  enemy.shots = enemy.shots.filter((shot) => shot.alive);
  return launched;
}

export function drawRainImp(ctx, enemy, showLabel = true) {
  if (enemy.timer > 1.45) drawTelegraph(ctx, enemy.x, enemy.y + 43, 1);
  ctx.save(); ctx.translate(enemy.x, enemy.y);
  ctx.shadowColor = "#74e8fa"; ctx.shadowBlur = 18;
  ctx.fillStyle = "#64c9df"; ctx.strokeStyle = "#1b1430"; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(-13, 2, 16, 0, 7); ctx.arc(5, -8, 21, 0, 7); ctx.arc(20, 3, 14, 0, 7); ctx.fill(); ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = "#d6f8ff"; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(-18, -15); ctx.quadraticCurveTo(-31, -31, -40, -23);
  ctx.moveTo(14, -23); ctx.quadraticCurveTo(22, -39, 34, -28); ctx.stroke();
  ctx.fillStyle = "#fff0bc"; ctx.beginPath(); ctx.ellipse(8, -8, 7, 9, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#1b1430"; ctx.beginPath(); ctx.arc(10, -8, 2.5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  if (showLabel) {
    ctx.font = "bold 17px Trebuchet MS"; ctx.textAlign = "center";
    ctx.lineWidth = 5; ctx.strokeStyle = "#1b1430"; ctx.strokeText(enemy.kind, enemy.x, enemy.y - 34);
    ctx.fillStyle = "#fff2ce"; ctx.fillText(enemy.kind, enemy.x, enemy.y - 34);
  }
}

export function drawRainShots(ctx, enemy) {
  for (const shot of enemy.shots) {
    ctx.save(); ctx.translate(shot.x, shot.y);
    ctx.fillStyle = "#73dce9"; ctx.strokeStyle = "#1b1430"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, -11); ctx.quadraticCurveTo(13, 5, 0, 12);
    ctx.quadraticCurveTo(-13, 5, 0, -11); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
}
