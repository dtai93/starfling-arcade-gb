// Draw Na and her outlined bamboo raft as a readable illustrated sprite.
export function drawNa(ctx, x, y, invulnerable = 0, dashCooldown = 0) {
  ctx.save();
  if (invulnerable > 0) ctx.globalAlpha = 0.55 + Math.sin(invulnerable * 45) * 0.35;
  ctx.lineWidth = 5; ctx.strokeStyle = "#1b1430";
  ctx.fillStyle = "#ae794b"; ctx.fillRect(x - 118, y + 41, 236, 17); ctx.strokeRect(x - 118, y + 41, 236, 17);
  if (dashCooldown > 0) {
    ctx.strokeStyle = "#ffe08a"; ctx.lineWidth = 5; ctx.beginPath();
    ctx.arc(x, y - 10, 68, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - dashCooldown));
    ctx.stroke();
  }
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath(); ctx.moveTo(x + i * 31, y + 42); ctx.lineTo(x + i * 31, y + 57); ctx.stroke();
  }
  ctx.fillStyle = "#cf3946"; ctx.beginPath(); ctx.ellipse(x, y - 12, 31, 51, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#f1c99a"; ctx.beginPath(); ctx.arc(x, y - 73, 26, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#21172e"; ctx.beginPath(); ctx.arc(x + 9, y - 77, 3.5, 0, 7); ctx.fill();
  ctx.strokeStyle = "#21172e"; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x - 21, y - 91); ctx.quadraticCurveTo(x + 4, y - 131, x + 24, y - 92); ctx.stroke();
  ctx.fillStyle = "#ffdfa0"; ctx.font = "bold 28px Trebuchet MS, sans-serif"; ctx.textAlign = "center"; ctx.fillText("NA", x, y + 101);
  ctx.restore();
}
