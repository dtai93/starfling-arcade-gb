// Give a lily-pad toad a dangerous cross-shaped firecracker burst.
export function makeFirecrackerToad(x, y, phase = 0) {
  return {
    kind: "FIRECRACKER TOAD", x, y, baseY: y, phase, radius: 27,
    alive: true, hit: false, blast: 0, exploded: false,
  };
}

export function updateFirecrackerToad(enemy, dt, time) {
  enemy.phase += dt;
  enemy.y = enemy.baseY + Math.sin(time * 2.4 + enemy.phase) * 9;
  if (enemy.blast > 0) enemy.blast = Math.max(0, enemy.blast - dt);
}

export function triggerToadBlast(enemy, targets) {
  if (enemy.exploded) return [];
  enemy.exploded = true;
  enemy.alive = false;
  enemy.blast = 0.34;
  const caught = [];
  for (const target of targets) {
    if (target === enemy || !target.alive || target.hit) continue;
    const dx = Math.abs(target.x - enemy.x), dy = Math.abs(target.y - enemy.y);
    if ((dx < 112 && dy < 42) || (dy < 112 && dx < 42)) {
      target.hit = true; target.alive = false; caught.push(target);
    }
  }
  return caught;
}

export function toadBlastHitsPlayer(player, enemy) {
  return Math.abs(player.x - enemy.x) < 112 && Math.abs(player.y - enemy.y) < 42
    || Math.abs(player.y - enemy.y) < 112 && Math.abs(player.x - enemy.x) < 42;
}

export function drawFirecrackerToad(ctx, enemy, showLabel = true) {
  if (enemy.blast > 0) {
    const alpha = enemy.blast / 0.34;
    ctx.save(); ctx.globalAlpha = alpha;
    ctx.shadowColor = "#ffb642"; ctx.shadowBlur = 22;
    ctx.strokeStyle = "#f65b49"; ctx.lineWidth = 31;
    ctx.beginPath(); ctx.moveTo(enemy.x - 112, enemy.y); ctx.lineTo(enemy.x + 112, enemy.y);
    ctx.moveTo(enemy.x, enemy.y - 112); ctx.lineTo(enemy.x, enemy.y + 112); ctx.stroke();
    ctx.strokeStyle = "#ffe18a"; ctx.lineWidth = 10; ctx.stroke();
    ctx.fillStyle = "#fff2a1"; ctx.beginPath(); ctx.arc(enemy.x, enemy.y, 23, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  if (!enemy.alive) return;
  ctx.save(); ctx.translate(enemy.x, enemy.y);
  ctx.shadowColor = "#a8ef78"; ctx.shadowBlur = 15;
  ctx.fillStyle = "#71ae62"; ctx.strokeStyle = "#1b1430"; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.ellipse(0, 3, 31, 23, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(-18, -13, 11, 12, 0, 0, 7); ctx.ellipse(18, -13, 11, 12, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#fff0bc"; ctx.beginPath(); ctx.arc(-17, -14, 5, 0, 7); ctx.arc(18, -14, 5, 0, 7); ctx.fill();
  ctx.fillStyle = "#211a39"; ctx.beginPath(); ctx.arc(-16, -14, 2.5, 0, 7); ctx.arc(19, -14, 2.5, 0, 7); ctx.fill();
  ctx.fillStyle = "#467b51"; ctx.beginPath(); ctx.ellipse(0, 28, 43, 9, 0, 0, 7); ctx.fill();
  ctx.restore();
  if (showLabel) {
    ctx.font = "bold 16px Trebuchet MS"; ctx.textAlign = "center";
    ctx.lineWidth = 5; ctx.strokeStyle = "#1b1430"; ctx.strokeText(enemy.kind, enemy.x, enemy.y - 40);
    ctx.fillStyle = "#fff2ce"; ctx.fillText(enemy.kind, enemy.x, enemy.y - 40);
  }
}
