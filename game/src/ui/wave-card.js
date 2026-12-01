// Announce the wave and readable enemy pattern during the opening seconds.
export function drawWaveCard(ctx, wave, timer) {
  if (timer <= 0) return;
  const alpha = Math.min(1, timer * 1.5);
  ctx.save(); ctx.globalAlpha = alpha;
  ctx.fillStyle = "#201a39"; ctx.strokeStyle = "#efc96e"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(335, 121, 610, 74, 14); ctx.fill(); ctx.stroke();
  ctx.textAlign = "center"; ctx.fillStyle = "#ffe5a0"; ctx.font = "bold 24px Trebuchet MS";
  const pattern = wave % 3 === 0 ? "KITE HAWK V" : wave % 3 === 1 ? "SOOT PUFF DRIFT" : "PUFFS · DIVING HAWKS";
  ctx.fillText(`WAVE ${wave} · ${pattern}`, 640, 151);
  ctx.fillStyle = "#fff2ce"; ctx.font = "bold 18px Trebuchet MS";
  ctx.fillText("WATCH THE RED CHEVRONS · FLING THROUGH THE FORMATION", 640, 180);
  ctx.restore();
}
