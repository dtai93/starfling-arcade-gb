// Paint layered Hoi An shop-houses with warm windows and festival paperwork.
const INK = "#1b1430";

export function drawShopHouses(ctx, time) {
  for (let i = 0; i < 12; i++) {
    const x = i * 118 - 24;
    const width = 112 + (i % 3) * 8;
    const height = 88 + (i * 37 % 66);
    const top = 358 - height;
    const wall = ["#e8ac63", "#f0bf72", "#d99459"][i % 3];
    ctx.fillStyle = "#49354c";
    ctx.beginPath();
    ctx.moveTo(x - 10, top + 8); ctx.lineTo(x + width * 0.48, top - 28);
    ctx.lineTo(x + width + 10, top + 8); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke();
    ctx.fillStyle = wall; ctx.fillRect(x, top + 5, width, height - 5);
    ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.strokeRect(x, top + 5, width, height - 5);
    ctx.fillStyle = "#c8794d"; ctx.fillRect(x + 5, top + 8, 8, height - 10);
    ctx.fillStyle = "#ffda8d"; ctx.fillRect(x + 15, top + height - 27, width - 18, 19);
    for (let w = 0; w < 2; w++) {
      const wx = x + 20 + w * (width - 51);
      const wy = top + 28 + (i % 2) * 5;
      ctx.fillStyle = "#3b2b42"; ctx.fillRect(wx - 3, wy - 3, 32, 41);
      ctx.fillStyle = i % 4 === 0 ? "#fff0a8" : "#ffd17b";
      ctx.fillRect(wx, wy, 26, 35);
      ctx.strokeStyle = "#704352"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(wx + 13, wy); ctx.lineTo(wx + 13, wy + 35);
      ctx.moveTo(wx, wy + 17); ctx.lineTo(wx + 26, wy + 17); ctx.stroke();
      ctx.fillStyle = "#b9434b"; ctx.fillRect(wx - 5, wy - 7, 36, 5);
    }
    ctx.fillStyle = "#b53645";
    ctx.fillRect(x + width * 0.5 - 9, top + 9, 18, 22);
    ctx.fillRect(x + width * 0.5 - 3, top + 28, 6, 12);
    if (i % 2 === 0) {
      ctx.strokeStyle = "#a52e43"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(x + 13, top + 54); ctx.lineTo(x + 13, top + 82); ctx.stroke();
      for (let flag = 0; flag < 3; flag++) {
        const fy = top + 60 + flag * 8 + Math.sin(time * 2 + i + flag) * 2;
        ctx.fillStyle = flag % 2 ? "#f5c55e" : "#c43a49";
        ctx.beginPath(); ctx.moveTo(x + 14, fy); ctx.lineTo(x + 31, fy + 5);
        ctx.lineTo(x + 14, fy + 10); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
    }
  }
  ctx.fillStyle = "#1d2340";
  ctx.fillRect(0, 352, 1280, 10);
  ctx.fillStyle = "#e3a65c";
  ctx.fillRect(0, 356, 1280, 4);
  ctx.fillStyle = "rgba(255,215,139,.14)";
  ctx.fillRect(0, 365, 1280, 34);
}
