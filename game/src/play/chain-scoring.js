// Reward consecutive targets touched by one fling with rising score and pop text.
export function scorePop(chain, x, y, longFling = false) {
  const multiplier = longFling ? 1.5 : 1;
  const points = Math.round(150 * chain * multiplier);
  return { x, y, points, chain, life: 0.9 };
}

export function updatePops(pops, dt) {
  for (const pop of pops) { pop.life -= dt; pop.y -= 36 * dt; }
  return pops.filter((pop) => pop.life > 0);
}

export function drawPops(ctx, pops) {
  ctx.textAlign = "center"; ctx.font = "bold 26px Trebuchet MS";
  for (const pop of pops) {
    ctx.fillStyle = `rgba(255,235,174,${Math.min(1, pop.life * 2)})`;
    ctx.fillText(`+${pop.points} x${pop.chain}`, pop.x, pop.y);
  }
}
