// Drive a held-to-aim paper star through its outbound and returning arcs.
export function makeStar() {
  return { x: 510, y: 565, active: false, mode: "ready", charge: 0, angle: -Math.PI / 2, t: 0, chain: 0 };
}

export function updateStar(star, player, pointer, dt) {
  if (star.mode === "ready") {
    star.x = player.x; star.y = player.y - 60;
    if (pointer.held) {
      star.charge += dt;
      star.angle = Math.atan2(pointer.y - star.y, pointer.x - star.x);
    }
    if (pointer.released && star.charge > 0) {
      star.mode = "out"; star.t = 0; star.chain = 0;
      star.caught = false; star.lateCatch = false;
      star.long = star.charge >= 0.6; star.charge = 0;
    }
    return;
  }
  star.t += dt;
  const range = star.long ? 420 : 290;
  if (star.mode === "out") {
    const progress = Math.min(1, star.t / (star.long ? 0.78 : 0.55));
    const bend = Math.sin(progress * Math.PI) * 55;
    star.x = player.x + Math.cos(star.angle) * range * progress - Math.sin(star.angle) * bend;
    star.y = player.y - 60 + Math.sin(star.angle) * range * progress + Math.cos(star.angle) * bend;
    if (progress === 1) { star.mode = "return"; star.t = 0; }
    return;
  }
  const dx = player.x - star.x, dy = player.y - 60 - star.y;
  const distance = Math.hypot(dx, dy), step = (star.long ? 570 : 760) * dt;
  if (distance <= step + 45) {
    star.mode = "ready"; star.t = 0; star.caught = true;
    star.caughtChain = star.chain; star.lateCatch = star.long && star.chain > 0;
    star.chain = 0;
    return;
  }
  star.x += dx / distance * step;
  star.y += dy / distance * step;
}

export function drawStar(ctx, star, showChain = true) {
  if (star.mode === "ready") return;
  const radius = star.fever ? 46 : 23;
  ctx.save(); ctx.translate(star.x, star.y); ctx.rotate(star.t * 9);
  ctx.shadowColor = star.fever ? "#ffcf49" : "#fff0a5";
  ctx.shadowBlur = star.fever ? 32 : 14;
  ctx.fillStyle = star.fever ? "#ffbd39" : "#ffda62";
  ctx.strokeStyle = "#1b1430"; ctx.lineWidth = 5;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5;
    const r = i % 2 ? radius * 0.42 : radius;
    const x = Math.cos(a) * r, y = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
  if (showChain && star.chain > 0) {
    ctx.fillStyle = "#fff4d1"; ctx.font = "bold 20px Trebuchet MS";
    ctx.textAlign = "center"; ctx.fillText(`x${star.chain}`, star.x, star.y - 30);
  }
}
