// Drift a named one-hit soot puff downward in a readable sine wave.
export function makeSoot(x, y, phase = 0) {
  return { kind: "SOOT PUFF", x, y, baseX: x, phase, speed: 42, radius: 25, alive: true, hit: false };
}

export function updateSoot(enemy, dt, time) {
  enemy.y += enemy.speed * dt;
  enemy.x = enemy.baseX + Math.sin(time * 2 + enemy.phase) * 70;
}

export function drawSoot(ctx, enemy) {
  ctx.fillStyle = "#8c7c9f"; ctx.strokeStyle = "#1b1430"; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(enemy.x, enemy.y, enemy.radius, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#d8c8dd"; ctx.beginPath(); ctx.arc(enemy.x - 8, enemy.y - 7, 6, 0, 7); ctx.fill();
  ctx.fillStyle = "#24192e"; ctx.beginPath(); ctx.arc(enemy.x + 8, enemy.y - 4, 4, 0, 7); ctx.fill();
  ctx.font = "bold 18px Trebuchet MS"; ctx.textAlign = "center";
  ctx.strokeStyle = "#1b1430"; ctx.lineWidth = 5; ctx.strokeText(enemy.kind, enemy.x, enemy.y - 37);
  ctx.fillStyle = "#fff2ce"; ctx.fillText(enemy.kind, enemy.x, enemy.y - 37);
}
