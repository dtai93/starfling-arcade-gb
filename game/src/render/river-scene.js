// Paint layered moonlight and reflections for the Thu Bon river playfield.
import { drawEclipseToad } from "../enemies/eclipse-toad-boss.js";
import { drawShopHouses } from "./shop-houses.js";

export function drawRiver(ctx, time, boss = null) {
  const sky = ctx.createLinearGradient(0, 0, 0, 800);
  sky.addColorStop(0, "#201d42"); sky.addColorStop(0.42, "#40334e");
  sky.addColorStop(0.5, "#76505a"); sky.addColorStop(0.51, "#26304d");
  sky.addColorStop(1, "#101b39");
  ctx.fillStyle = sky; ctx.fillRect(0, 0, 1280, 800);
  for (let i = 0; i < 17; i++) {
    const x = (i * 173 + 45) % 1280;
    const y = 42 + (i * 61) % 225;
    ctx.fillStyle = i % 3 ? "rgba(255,226,169,.62)" : "rgba(255,244,204,.9)";
    ctx.beginPath(); ctx.arc(x, y, i % 4 === 0 ? 2.5 : 1.5, 0, Math.PI * 2); ctx.fill();
  }
  for (let i = 0; i < 4; i++) {
    const x = (i * 337 + time * (8 + i * 2)) % 1500 - 120;
    const y = 92 + i * 51;
    ctx.strokeStyle = "rgba(255,213,167,.12)"; ctx.lineWidth = 10;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 48, y - 10, x + 102, y); ctx.stroke();
  }
  const glow = ctx.createRadialGradient(1010, 190, 24, 1010, 190, 205);
  glow.addColorStop(0, "rgba(255,229,159,.3)"); glow.addColorStop(1, "rgba(255,229,159,0)");
  ctx.fillStyle = glow; ctx.fillRect(790, 0, 440, 410);
  ctx.fillStyle = "#ffe8a6"; ctx.beginPath(); ctx.arc(1010, 190, 112, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "rgba(255,247,205,.6)"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(1010, 190, 120 + Math.sin(time * 1.2) * 2, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = "rgba(255,255,255,.22)"; ctx.beginPath(); ctx.arc(975, 157, 24, 0, Math.PI * 2); ctx.fill();
  if (boss?.alive) {
    ctx.fillStyle = `rgba(27,20,48,${boss.moon})`;
    ctx.beginPath(); ctx.arc(1010, 190, 112, 0, Math.PI * 2); ctx.fill();
    if (!boss.coverHero) drawEclipseToad(ctx, boss);
  }
  if (boss?.alive && boss.coverHero) drawEclipseToad(ctx, boss);
  for (let layer = 0; layer < 2; layer++) {
    ctx.fillStyle = layer ? "rgba(24,28,57,.56)" : "rgba(34,30,62,.42)";
    for (let i = 0; i < 19; i++) {
      const x = i * 75 - 18 + layer * 24;
      const h = 27 + (i * 23 % 45);
      ctx.fillRect(x, 352 - h, 70, h);
      ctx.fillStyle = layer ? "rgba(255,192,113,.65)" : "rgba(255,205,126,.38)";
      ctx.fillRect(x + 13, 332 - h / 2, 5, 8); ctx.fillRect(x + 42, 332 - h / 2, 5, 8);
      ctx.fillStyle = layer ? "rgba(24,28,57,.56)" : "rgba(34,30,62,.42)";
    }
  }
  drawShopHouses(ctx, time);
  const water = ctx.createLinearGradient(0, 390, 0, 800);
  water.addColorStop(0, "#293351"); water.addColorStop(.42, "#202b4b"); water.addColorStop(1, "#121c3b");
  ctx.fillStyle = water; ctx.fillRect(0, 400, 1280, 400);
  for (let y = 420; y < 785; y += 52) {
    const drift = Math.sin(time * .65 + y * .025) * 15;
    ctx.strokeStyle = y % 3 ? "rgba(255,223,174,.22)" : "rgba(100,185,196,.12)";
    ctx.lineWidth = y % 3 ? 3 : 7;
    ctx.beginPath(); ctx.moveTo(-20 + drift, y);
    ctx.bezierCurveTo(285, y - 19, 800, y + 21, 1300 - drift, y - 2); ctx.stroke();
    ctx.strokeStyle = "rgba(255,239,195,.12)"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, y + 7); ctx.quadraticCurveTo(640, y + 15, 1280, y + 5); ctx.stroke();
  }
  for (let i = 0; i < 30; i++) {
    const x = (i * 137 + time * (12 + i % 4 * 3)) % 1330 - 25;
    const y = 426 + (i * 47) % 345;
    ctx.fillStyle = i % 2 ? "rgba(255,216,145,.4)" : "rgba(120,196,203,.25)";
    ctx.beginPath(); ctx.ellipse(x, y, 10 + i % 4 * 3, 1.5, 0, 0, Math.PI * 2); ctx.fill();
  }
  const moonPath = ctx.createLinearGradient(0, 430, 0, 790);
  moonPath.addColorStop(0, "rgba(255,224,153,.22)"); moonPath.addColorStop(1, "rgba(255,224,153,0)");
  ctx.fillStyle = moonPath; ctx.beginPath(); ctx.moveTo(970, 405); ctx.lineTo(1050, 405);
  ctx.lineTo(1148, 790); ctx.lineTo(853, 790); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 7; i++) {
    const rippleX = 1008 + Math.sin(time * .9 + i) * (20 + i * 15);
    const rippleY = 462 + i * 39 + Math.sin(time + i) * 6;
    ctx.strokeStyle = `rgba(255,231,173,${.35 - i * .035})`;
    ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(rippleX, rippleY, 20 + i * 11, 3 + i, 0, 0, Math.PI * 2); ctx.stroke();
  }
  for (let i = 0; i < 5; i++) {
    const x = 120 + i * 240, y = 492 + i % 2 * 86 + Math.sin(time * 1.4 + i) * 5;
    const halo = ctx.createRadialGradient(x, y - 4, 2, x, y - 4, 64);
    halo.addColorStop(0, "rgba(255,215,120,.45)"); halo.addColorStop(1, "rgba(255,215,120,0)");
    ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(x, y - 4, 64, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(255,201,101,.28)"; ctx.beginPath(); ctx.ellipse(x, y, 45, 17, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#f3bb64"; ctx.beginPath(); ctx.moveTo(x - 23, y); ctx.lineTo(x + 23, y);
    ctx.lineTo(x + 14, y + 13); ctx.lineTo(x - 14, y + 13); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#1b1430"; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = "#fff2b0"; ctx.beginPath(); ctx.ellipse(x, y - 6, 5, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "rgba(255,235,174,.75)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(x, y + 17, 32 + Math.sin(time * 1.5 + i) * 5, 5, 0, 0, Math.PI * 2); ctx.stroke();
  }
}
