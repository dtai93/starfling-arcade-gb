// Mark the collision source during the short death freeze and explain its attack.
export function drawDeathReason(ctx, target, reason) {
  if (!target) return;
  ctx.save();
  ctx.strokeStyle = "#ff504e"; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.arc(target.x, target.y, target.radius + 22, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(target.x - 42, target.y - 58);
  ctx.lineTo(target.x - 76, target.y - 92); ctx.lineTo(target.x - 46, target.y - 86); ctx.stroke();
  const text = reason || "HIT BY ENEMY";
  ctx.font = "bold 20px Trebuchet MS"; ctx.textAlign = "center";
  const width = Math.min(780, ctx.measureText(text).width + 44);
  const x = Math.max(width / 2 + 20, Math.min(1260 - width / 2, target.x));
  const plateY = Math.max(122, Math.min(680, target.y + target.radius + 42));
  ctx.fillStyle = "#251b3d"; ctx.strokeStyle = "#ff6258"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(x - width / 2, plateY, width, 48, 12); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#fff1c8"; ctx.fillText(text, x, plateY + 31);
  ctx.restore();
}
