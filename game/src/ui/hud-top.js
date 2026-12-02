// Draw the score, records, lives, credits, and wave state in outlined HUD plates.
function plate(ctx, x, y, w, h) {
  const fill = ctx.createLinearGradient(x, y, x, y + h);
  fill.addColorStop(0, "#302448"); fill.addColorStop(1, "#1c1938");
  ctx.fillStyle = fill; ctx.strokeStyle = "#efc96e"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 13); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "rgba(255,230,163,.22)"; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.roundRect(x + 5, y + 5, w - 10, h - 10, 9); ctx.stroke();
}

export function drawHudTop(ctx, { score, best, lives, credits = 2, wave, fever = 0, feverActive = false, feverSeconds = 0, chain = 0, cover = false }) {
  if (cover) {
    drawCoverHudTop(ctx, { score, best, lives, wave, fever });
    return;
  }
  plate(ctx, 22, 14, 240, 103);
  ctx.textAlign = "left"; ctx.fillStyle = "#fff1c8";
  ctx.font = `bold ${cover ? 24 : 20}px Trebuchet MS`; ctx.fillText("STARFLING", 38, 40);
  ctx.font = `bold ${cover ? 22 : 17}px Trebuchet MS`; ctx.fillText(`LIVES ${lives}`, 38, 72);
  for (let i = 0; i < Math.min(lives, 3); i++) drawRaftIcon(ctx, 119 + i * 31, 57);
  ctx.font = `bold ${cover ? 22 : 17}px Trebuchet MS`; ctx.fillText(`CREDITS ${credits}`, 38, 101);

  plate(ctx, 427, 13, 426, 91);
  ctx.textAlign = "center"; ctx.fillStyle = "#ffe6a3";
  ctx.font = "bold 52px Trebuchet MS"; ctx.fillText(Math.floor(score).toLocaleString("en-US"), 640, 64);
  ctx.font = `bold ${cover ? 22 : 19}px Trebuchet MS`; ctx.fillStyle = "#fff2ce";
  ctx.fillText(`SCORE  ·  HI ${Math.floor(best).toLocaleString("en-US")}`, 640, 91);

  plate(ctx, 1014, 14, 244, 103);
  ctx.textAlign = "left"; ctx.font = "bold 27px Trebuchet MS"; ctx.fillStyle = "#fff1c8";
  ctx.fillText(`WAVE ${wave}`, 1031, 47);
  ctx.font = `bold ${cover ? 22 : 15}px Trebuchet MS`;
  ctx.fillText(feverActive ? `FEVER x2 · ${Math.ceil(feverSeconds)}s` : `FEVER ${Math.round(fever * 100)}%`, 1031, 73);
  if (chain > 0 && !cover) {
    ctx.textAlign = "right"; ctx.fillStyle = "#ffe6a3"; ctx.fillText(`CHAIN x${chain}`, 1238, 73);
  }
  ctx.fillStyle = "#3e3455"; ctx.beginPath(); ctx.roundRect(1031, 84, 204, 14, 7); ctx.fill();
  const meter = ctx.createLinearGradient(1031, 84, 1235, 98);
  meter.addColorStop(0, "#df9c50"); meter.addColorStop(1, fever >= 1 ? "#ffe071" : "#efbd58");
  ctx.fillStyle = meter;
  if (fever > 0) { ctx.beginPath(); ctx.roundRect(1031, 84, 204 * Math.min(1, fever), 14, 7); ctx.fill(); }
}

function drawCoverHudTop(ctx, { score, best, lives, wave, fever }) {
  plate(ctx, 22, 14, 390, 64);
  ctx.textAlign = "left"; ctx.fillStyle = "#fff1c8";
  ctx.font = "bold 30px Trebuchet MS";
  ctx.fillText(`STARFLING · LIVES ${lives}`, 38, 55);

  plate(ctx, 427, 13, 426, 91);
  ctx.textAlign = "center"; ctx.fillStyle = "#ffe6a3";
  ctx.font = "bold 52px Trebuchet MS";
  ctx.fillText(Math.floor(score).toLocaleString("en-US"), 640, 64);
  ctx.font = "bold 22px Trebuchet MS"; ctx.fillStyle = "#fff2ce";
  ctx.fillText(`SCORE · HI ${Math.floor(best).toLocaleString("en-US")}`, 640, 91);

  plate(ctx, 978, 14, 280, 86);
  ctx.textAlign = "left"; ctx.font = "bold 22px Trebuchet MS"; ctx.fillStyle = "#fff1c8";
  ctx.fillText(`WAVE ${wave} · FEVER ${Math.round(fever * 100)}%`, 995, 47);
  ctx.fillStyle = "#3e3455"; ctx.beginPath(); ctx.roundRect(995, 62, 246, 17, 8); ctx.fill();
  const meter = ctx.createLinearGradient(995, 62, 1241, 79);
  meter.addColorStop(0, "#df9c50"); meter.addColorStop(1, fever >= 1 ? "#ffe071" : "#efbd58");
  ctx.fillStyle = meter;
  if (fever > 0) { ctx.beginPath(); ctx.roundRect(995, 62, 246 * Math.min(1, fever), 17, 8); ctx.fill(); }
}

function drawRaftIcon(ctx, x, y) {
  ctx.fillStyle = "#d59b55"; ctx.strokeStyle = "#1b1430"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x, y + 7); ctx.lineTo(x + 23, y + 7);
  ctx.lineTo(x + 19, y + 13); ctx.lineTo(x + 4, y + 13); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "#f4d276"; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(x + 5, y + 5); ctx.lineTo(x + 18, y + 5); ctx.stroke();
}
