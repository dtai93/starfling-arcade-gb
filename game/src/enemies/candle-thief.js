// Keep candle boats afloat and let named moths steal them at the waterline.
export function makeCandleFleet(count = 5) {
  return Array.from({ length: count }, (_, index) => ({
    x: 120 + index * 260, y: 501 + (index % 2) * 32, alive: true, phase: index * 1.7,
  }));
}

export function makeCandleThief(x, y, boats) {
  const target = boats.find((boat) => boat.alive);
  return {
    kind: "CANDLE THIEF", x, y, target: target || null,
    radius: 22, t: 0, alive: true, hit: false,
  };
}

export function updateCandleThief(enemy, boats, dt) {
  enemy.t += dt;
  if (!enemy.target || !enemy.target.alive) enemy.target = boats.find((boat) => boat.alive) || null;
  if (!enemy.target) { enemy.x += Math.sin(enemy.t * 5) * 35 * dt; enemy.y += 52 * dt; return false; }
  const dx = enemy.target.x - enemy.x;
  enemy.x += Math.sign(dx) * Math.min(Math.abs(dx), 78 * dt);
  enemy.y += 62 * dt;
  if (enemy.y >= enemy.target.y - 28 && Math.abs(dx) < 52) {
    enemy.target.alive = false;
    enemy.alive = false;
    return true;
  }
  return false;
}

export function drawCandleBoats(ctx, boats, time) {
  for (const boat of boats) {
    if (!boat.alive) continue;
    const bob = Math.sin(time * 2 + boat.phase) * 3;
    ctx.save(); ctx.translate(boat.x, boat.y + bob);
    ctx.fillStyle = "#dfa34f"; ctx.strokeStyle = "#1b1430"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(26, 0); ctx.lineTo(15, 11); ctx.lineTo(-15, 11); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.shadowColor = "#ffe49a"; ctx.shadowBlur = 18;
    ctx.fillStyle = "#fff0ad"; ctx.beginPath(); ctx.ellipse(0, -7, 5, 10, 0, 0, 7); ctx.fill();
    ctx.restore();
  }
}

export function drawCandleThief(ctx, enemy, showLabel = true) {
  ctx.save(); ctx.translate(enemy.x, enemy.y);
  ctx.shadowColor = "#d8a8ff"; ctx.shadowBlur = 15;
  ctx.fillStyle = "#c8a9d8"; ctx.strokeStyle = "#1b1430"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(0, 0, 15, 10, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(-13, -10, 10, 15, -0.5, 0, 7); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(13, -10, 10, 15, 0.5, 0, 7); ctx.fill(); ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.fillStyle = "#f9e6ff"; ctx.beginPath(); ctx.arc(-14, -12, 4, 0, Math.PI * 2);
  ctx.arc(14, -12, 4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#35213f"; ctx.beginPath(); ctx.arc(-13, -12, 2, 0, Math.PI * 2);
  ctx.arc(15, -12, 2, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#1b1430"; ctx.lineWidth = 3;
  for (const side of [-1, 1]) { ctx.beginPath(); ctx.moveTo(side * 6, 6); ctx.lineTo(side * 15, 24); ctx.stroke(); }
  ctx.strokeStyle = "#e8c377"; ctx.lineWidth = 2;
  for (const side of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(side * 7, -8); ctx.quadraticCurveTo(side * 13, -27, side * 23, -25); ctx.stroke();
  }
  ctx.restore();
  if (showLabel) {
    ctx.font = "bold 17px Trebuchet MS"; ctx.textAlign = "center";
    ctx.lineWidth = 5; ctx.strokeStyle = "#1b1430"; ctx.strokeText(enemy.kind, enemy.x, enemy.y - 28);
    ctx.fillStyle = "#fff2ce"; ctx.fillText(enemy.kind, enemy.x, enemy.y - 28);
  }
}
