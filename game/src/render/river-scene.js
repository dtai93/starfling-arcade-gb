// Paint the moonlit river, Hoi An shop-house bank, and floating candle boats.
import { drawEclipseToad } from "../enemies/eclipse-toad-boss.js";

export function drawRiver(ctx, time, boss = null) {
  const sky = ctx.createLinearGradient(0, 0, 0, 800);
  sky.addColorStop(0, "#252347"); sky.addColorStop(0.57, "#4a3850");
  sky.addColorStop(0.58, "#27304d"); sky.addColorStop(1, "#101c3b");
  ctx.fillStyle = sky; ctx.fillRect(0, 0, 1280, 800);
  ctx.fillStyle = "#ffe6a3"; ctx.beginPath(); ctx.arc(1010, 190, 112, 0, 7); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.2)"; ctx.beginPath(); ctx.arc(975, 157, 21, 0, 7); ctx.fill();
  if (boss?.alive) {
    ctx.fillStyle = `rgba(27,20,48,${boss.moon})`;
    ctx.beginPath(); ctx.arc(1010, 190, 112, 0, Math.PI * 2); ctx.fill();
    drawEclipseToad(ctx, boss);
  }
  for (let i = 0; i < 13; i++) {
    const x = i * 104 - 12, h = 105 + (i * 43 % 74);
    ctx.fillStyle = i % 2 ? "#e1a15e" : "#f0b968";
    ctx.fillRect(x, 355 - h, 99, h);
    ctx.fillStyle = "#5b3547"; ctx.beginPath();
    ctx.moveTo(x - 7, 355 - h); ctx.lineTo(x + 47, 326 - h); ctx.lineTo(x + 106, 355 - h); ctx.fill();
    for (let j = 0; j < 2; j++) {
      ctx.fillStyle = "#382941"; ctx.fillRect(x + 17 + j * 48, 260 - h / 3, 25, 38);
      ctx.fillStyle = "#ffd889"; ctx.fillRect(x + 19 + j * 48, 265 - h / 3, 21, 28);
    }
    ctx.fillStyle = "#b93c47"; ctx.fillRect(x + 10, 347 - h, 22, 8);
    ctx.fillRect(x + 68, 332 - h, 8, 24);
  }
  ctx.strokeStyle = "rgba(255,222,170,.24)"; ctx.lineWidth = 3;
  for (let y = 410; y < 785; y += 68) {
    ctx.beginPath(); ctx.moveTo(0, y + Math.sin(time + y) * 5);
    ctx.bezierCurveTo(300, y - 18, 850, y + 22, 1280, y); ctx.stroke();
  }
  for (let i = 0; i < 5; i++) {
    const x = 120 + i * 240, y = 492 + i % 2 * 86 + Math.sin(time * 1.4 + i) * 5;
    ctx.fillStyle = "rgba(255,201,101,.18)"; ctx.beginPath(); ctx.ellipse(x, y, 42, 16, 0, 0, 7); ctx.fill();
    ctx.fillStyle = "#f3bb64"; ctx.beginPath(); ctx.moveTo(x - 23, y); ctx.lineTo(x + 23, y);
    ctx.lineTo(x + 13, y + 13); ctx.lineTo(x - 13, y + 13); ctx.fill();
    ctx.fillStyle = "#fff2b0"; ctx.beginPath(); ctx.arc(x, y - 4, 5, 0, 7); ctx.fill();
  }
}
