// Boot the first illustrated Thu Bon River playfield.
const canvas = document.querySelector("#game");
const ctx = canvas.getContext("2d");
const W = 1280;
const H = 800;

function resize() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function draw() {
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#252347");
  sky.addColorStop(0.58, "#343253");
  sky.addColorStop(0.59, "#252342");
  sky.addColorStop(1, "#101c3b");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = "#ffe6a3";
  ctx.beginPath(); ctx.arc(1010, 190, 112, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.25)";
  ctx.beginPath(); ctx.arc(970, 155, 20, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = "#e7a65b";
  for (let x = 0; x < W; x += 174) {
    const h = 130 + (x * 17 % 45);
    ctx.fillRect(x, 355 - h, 165, h);
    ctx.fillStyle = "#56354b";
    ctx.beginPath(); ctx.moveTo(x - 8, 355 - h); ctx.lineTo(x + 78, 315 - h); ctx.lineTo(x + 173, 355 - h); ctx.fill();
    ctx.fillStyle = "#e7a65b";
    for (let wx = x + 24; wx < x + 145; wx += 46) {
      ctx.fillStyle = "#44304a"; ctx.fillRect(wx, 260 - h / 3, 25, 42); ctx.fillStyle = "#e7a65b";
    }
    ctx.fillStyle = "#c74343"; ctx.fillRect(x + 12, 340 - h, 28, 8);
  }

  ctx.fillStyle = "#283452";
  ctx.fillRect(0, 355, W, 445);
  ctx.strokeStyle = "rgba(255,218,156,.22)"; ctx.lineWidth = 3;
  for (let y = 410; y < 770; y += 72) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.bezierCurveTo(290, y - 18, 840, y + 18, W, y); ctx.stroke();
  }
  for (let i = 0; i < 5; i++) {
    const x = 120 + i * 240, y = 500 + i % 2 * 83;
    ctx.fillStyle = "rgba(255,205,107,.18)"; ctx.beginPath(); ctx.ellipse(x, y, 42, 15, 0, 0, 7); ctx.fill();
    ctx.fillStyle = "#f7c66e"; ctx.beginPath(); ctx.moveTo(x - 22, y); ctx.lineTo(x + 22, y); ctx.lineTo(x + 12, y + 13); ctx.lineTo(x - 12, y + 13); ctx.fill();
    ctx.fillStyle = "#fff2ad"; ctx.beginPath(); ctx.arc(x, y - 5, 5, 0, 7); ctx.fill();
  }

  ctx.fillStyle = "#b88755"; ctx.fillRect(415, 666, 260, 18);
  ctx.strokeStyle = "#211a31"; ctx.lineWidth = 5; ctx.strokeRect(415, 666, 260, 18);
  ctx.fillStyle = "#cf3e43"; ctx.beginPath(); ctx.ellipse(545, 613, 29, 48, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#f3ca91"; ctx.beginPath(); ctx.arc(545, 559, 25, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#24192e"; ctx.beginPath(); ctx.arc(554, 558, 3, 0, 7); ctx.fill();
  ctx.fillStyle = "#f0c84f"; ctx.font = "bold 30px Trebuchet MS, sans-serif"; ctx.fillText("NA", 526, 727);
}

window.addEventListener("resize", resize);
resize();
draw();
