// Draw the score, records, lives, credits, and wave state in outlined HUD plates.
function plate(ctx, x, y, w, h) {
  ctx.fillStyle = "#201a39"; ctx.strokeStyle = "#efc96e"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 13); ctx.fill(); ctx.stroke();
}

export function drawHudTop(ctx, { score, best, lives, credits = 2, wave, fever = 0, feverActive = false, feverSeconds = 0, chain = 0 }) {
  plate(ctx, 22, 16, 240, 91);
  ctx.textAlign = "left"; ctx.fillStyle = "#fff1c8";
  ctx.font = "bold 20px Trebuchet MS"; ctx.fillText("STARFLING", 38, 42);
  ctx.font = "bold 25px Trebuchet MS"; ctx.fillText(`LIVES ${lives} · CREDITS ${credits}`, 38, 80);

  plate(ctx, 427, 13, 426, 91);
  ctx.textAlign = "center"; ctx.fillStyle = "#ffe6a3";
  ctx.font = "bold 52px Trebuchet MS"; ctx.fillText(Math.floor(score).toLocaleString("en-US"), 640, 64);
  ctx.font = "bold 19px Trebuchet MS"; ctx.fillStyle = "#fff2ce";
  ctx.fillText(`SCORE  ·  HI ${Math.floor(best).toLocaleString("en-US")}`, 640, 91);

  plate(ctx, 1014, 16, 244, 91);
  ctx.textAlign = "left"; ctx.font = "bold 27px Trebuchet MS"; ctx.fillStyle = "#fff1c8";
  ctx.fillText(`WAVE ${wave}`, 1031, 49);
  ctx.font = "bold 16px Trebuchet MS";
  ctx.fillText(feverActive ? `FEVER x2 · ${Math.ceil(feverSeconds)}s` : "FESTIVAL FEVER", 1031, 74);
  ctx.fillStyle = "#3e3455"; ctx.fillRect(1031, 83, 204, 13);
  ctx.fillStyle = fever >= 1 ? "#ffcc52" : "#df9c50"; ctx.fillRect(1031, 83, 204 * Math.min(1, fever), 13);
  if (chain > 0) { ctx.textAlign = "right"; ctx.fillStyle = "#ffe6a3"; ctx.fillText(`CHAIN x${chain}`, 1235, 75); }
}
