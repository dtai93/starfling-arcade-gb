// Draw Na and her outlined bamboo raft as a readable illustrated sprite.
export function drawNa(ctx, x, y, invulnerable = 0, dashCooldown = 0, time = 0, showName = true) {
  ctx.save();
  if (invulnerable > 0) ctx.globalAlpha = 0.55 + Math.sin(invulnerable * 45) * 0.35;
  const sway = Math.sin(time * 5) * 3;
  ctx.fillStyle = "rgba(255,215,140,.18)"; ctx.beginPath();
  ctx.ellipse(x, y + 57, 150, 21, 0, 0, Math.PI * 2); ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = "#1b1430"; ctx.lineJoin = "round";
  ctx.fillStyle = "#ae794b"; ctx.beginPath();
  ctx.moveTo(x - 126, y + 42); ctx.lineTo(x + 126, y + 42);
  ctx.lineTo(x + 114, y + 60); ctx.lineTo(x - 112, y + 60); ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "#e3b46d"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x - 107, y + 48); ctx.lineTo(x + 107, y + 48);
  ctx.moveTo(x - 99, y + 56); ctx.lineTo(x + 100, y + 56); ctx.stroke();
  if (dashCooldown > 0) {
    ctx.strokeStyle = "#ffe08a"; ctx.lineWidth = 5; ctx.beginPath();
    ctx.arc(x, y - 10, 68, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - dashCooldown));
    ctx.stroke();
  }
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath(); ctx.moveTo(x + i * 31, y + 42); ctx.lineTo(x + i * 31, y + 59); ctx.stroke();
  }
  ctx.fillStyle = "#791e3b"; ctx.beginPath(); ctx.ellipse(x, y - 12, 37, 53, sway * .003, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#cf3946"; ctx.beginPath(); ctx.ellipse(x, y - 12, 31, 49, sway * .003, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#f36a58"; ctx.beginPath();
  ctx.moveTo(x - 4, y - 52); ctx.quadraticCurveTo(x + 21, y - 10, x + 5, y + 26);
  ctx.quadraticCurveTo(x - 5, y + 3, x - 4, y - 52); ctx.fill();
  ctx.strokeStyle = "#1b1430"; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = "#e24a4e"; ctx.beginPath();
  ctx.moveTo(x - 24, y - 35); ctx.lineTo(x - 49, y - 8 + sway); ctx.lineTo(x - 36, y + 4);
  ctx.lineTo(x - 19, y - 14); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 24, y - 35); ctx.lineTo(x + 45, y - 11); ctx.lineTo(x + 35, y + 1);
  ctx.lineTo(x + 19, y - 14); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "#f4d276"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(x + 23, y - 28);
  ctx.quadraticCurveTo(x + 59, y - 24 + sway, x + 65, y - 39 + sway);
  ctx.quadraticCurveTo(x + 44, y - 24 + sway, x + 75, y - 17 + sway); ctx.stroke();
  ctx.fillStyle = "#f4d276"; ctx.fillRect(x - 25, y + 12, 50, 7);
  ctx.beginPath(); ctx.moveTo(x - 10, y - 60); ctx.lineTo(x, y - 46); ctx.lineTo(x + 10, y - 60); ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#f1c99a"; ctx.beginPath(); ctx.arc(x, y - 73, 27, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#21172e"; ctx.beginPath(); ctx.arc(x + 10, y - 77, 3.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x - 8, y - 78, 2.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "rgba(231,112,105,.55)"; ctx.beginPath(); ctx.ellipse(x + 13, y - 69, 5, 3, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#9c5260"; ctx.lineWidth = 2; ctx.beginPath();
  ctx.arc(x + 9, y - 66, 6, 0.15, 1.05); ctx.stroke();
  ctx.fillStyle = "#21172e"; ctx.beginPath();
  ctx.moveTo(x - 25, y - 77); ctx.quadraticCurveTo(x - 34, y - 114, x - 8, y - 111);
  ctx.quadraticCurveTo(x + 12, y - 126, x + 29, y - 105);
  ctx.quadraticCurveTo(x + 38, y - 83, x + 24, y - 69);
  ctx.lineTo(x + 20, y - 93); ctx.lineTo(x + 2, y - 97);
  ctx.lineTo(x - 14, y - 88); ctx.lineTo(x - 19, y - 67); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "#57415d"; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(x - 13, y - 105); ctx.quadraticCurveTo(x + 3, y - 111, x + 18, y - 104); ctx.stroke();
  ctx.fillStyle = "#ffd76c"; ctx.beginPath(); ctx.arc(x - 17, y - 96, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  if (showName) {
    ctx.fillStyle = "#ffdfa0"; ctx.font = "bold 28px Trebuchet MS, sans-serif"; ctx.textAlign = "center";
    ctx.fillText("NA", x, y + 101);
  }
  ctx.restore();
}
