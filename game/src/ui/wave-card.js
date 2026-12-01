// Announce each named enemy mix and candle count during transitions.
export function drawWaveCard(ctx, wave, timer, info = {}) {
  if (timer <= 0) return;
  const alpha = Math.min(1, timer * 1.5);
  ctx.save(); ctx.globalAlpha = alpha;
  ctx.fillStyle = "#201a39"; ctx.strokeStyle = "#efc96e"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(335, 121, 610, 74, 14); ctx.fill(); ctx.stroke();
  ctx.textAlign = "center"; ctx.fillStyle = "#ffe5a0"; ctx.font = "bold 24px Trebuchet MS";
  if (info.phase === "breather") {
    ctx.fillText("WAVE CLEAR +2,000", 640, 151);
    ctx.fillStyle = "#fff2ce"; ctx.font = "bold 19px Trebuchet MS";
    ctx.fillText(`CANDLES SAVED ${info.candles ?? 0}/5 · NEXT WAVE IN A MOMENT`, 640, 180);
    ctx.restore(); return;
  }
  const pattern = info.pattern || {};
  ctx.fillText(`WAVE ${wave} · ${pattern.name || "SOOT PUFF DRIFT"}`, 640, 151);
  ctx.fillStyle = "#fff2ce"; ctx.font = "bold 18px Trebuchet MS";
  ctx.fillText(`${pattern.count || 8} FOES · HAWKS DIVE ON ${pattern.diveOn || 3} · WATCH THE CHEVRONS`, 640, 180);
  ctx.restore();
}
