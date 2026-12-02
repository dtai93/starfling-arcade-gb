// Drift a named one-hit soot puff downward in a readable sine wave.
export function makeSoot(x, y, phase = 0) {
  return { kind: "SOOT PUFF", x, y, baseX: x, phase, speed: 42, radius: 25, alive: true, hit: false };
}

export function updateSoot(enemy, dt, time) {
  enemy.y += enemy.speed * dt;
  enemy.x = enemy.baseX + Math.sin(time * 2 + enemy.phase) * 70;
}

export function drawSoot(ctx, enemy, showLabel = true) {
  ctx.save(); ctx.shadowColor = "#d9b8ff"; ctx.shadowBlur = 16;
  ctx.fillStyle = "#665b84"; ctx.strokeStyle = "#1b1430"; ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(enemy.x - 12, enemy.y + 3, enemy.radius * .72, 0, Math.PI * 2);
  ctx.arc(enemy.x + 10, enemy.y - 5, enemy.radius * .77, 0, Math.PI * 2);
  ctx.arc(enemy.x + 1, enemy.y + 12, enemy.radius * .54, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke(); ctx.restore();
  ctx.strokeStyle = "rgba(228,202,255,.75)"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(enemy.x - 2, enemy.y - 3, enemy.radius - 3, 3.5, 5.7); ctx.stroke();
  ctx.fillStyle = "#a99ab9"; ctx.beginPath();
  ctx.arc(enemy.x - 24, enemy.y - 16, 3, 0, Math.PI * 2);
  ctx.arc(enemy.x + 27, enemy.y + 13, 4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#d8c8dd"; ctx.beginPath(); ctx.arc(enemy.x - 8, enemy.y - 7, 6, 0, 7); ctx.fill();
  ctx.fillStyle = "#24192e"; ctx.beginPath(); ctx.arc(enemy.x + 8, enemy.y - 4, 4, 0, 7); ctx.fill();
  if (showLabel) {
    ctx.font = "bold 18px Trebuchet MS"; ctx.textAlign = "center";
    ctx.strokeStyle = "#1b1430"; ctx.lineWidth = 5; ctx.strokeText(enemy.kind, enemy.x, enemy.y - 37);
    ctx.fillStyle = "#fff2ce"; ctx.fillText(enemy.kind, enemy.x, enemy.y - 37);
  }
}
