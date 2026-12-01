// Show the outbound-and-return curve so the player can judge a fling before release.
export function drawAimArc(ctx, player, pointer) {
  if (!pointer.held) return;
  const sx = player.x, sy = player.y - 60;
  const angle = Math.atan2(pointer.y - sy, pointer.x - sx);
  const range = Math.hypot(pointer.x - sx, pointer.y - sy) > 160 ? 420 : 290;
  ctx.save(); ctx.fillStyle = "#fff1bd"; ctx.strokeStyle = "#fff1bd";
  ctx.setLineDash([3, 10]); ctx.lineWidth = 3; ctx.beginPath();
  for (let i = 0; i <= 24; i++) {
    const p = i / 24, bend = Math.sin(p * Math.PI) * 55;
    const x = sx + Math.cos(angle) * range * p - Math.sin(angle) * bend;
    const y = sy + Math.sin(angle) * range * p + Math.cos(angle) * bend;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.quadraticCurveTo(sx + range * 0.6, sy + 150, sx, sy);
  ctx.stroke(); ctx.setLineDash([]);
  ctx.beginPath(); ctx.arc(pointer.x, pointer.y, 13, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
}
