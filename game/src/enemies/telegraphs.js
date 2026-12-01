// Paint red chevrons toward the target before an enemy dive.
export function drawTelegraph(ctx, x, y, direction = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(direction, 1);
  ctx.strokeStyle = "#ff514e"; ctx.lineWidth = 9; ctx.lineCap = "round";
  for (let i = 0; i < 3; i++) {
    const ox = (i - 1) * 28;
    ctx.beginPath(); ctx.moveTo(ox - 12, 0); ctx.lineTo(ox, 14); ctx.lineTo(ox + 12, 0); ctx.stroke();
  }
  ctx.restore();
}
