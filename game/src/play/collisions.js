// Resolve star-to-target overlaps and return the targets touched this step.
export function starHits(star, targets, radius = 30) {
  if (star.mode === "ready") return [];
  const hit = [];
  for (const target of targets) {
    if (!target.alive || target.hit) continue;
    if (Math.hypot(star.x - target.x, star.y - target.y) < radius + target.radius) {
      target.hit = true; target.alive = false; hit.push(target);
    }
  }
  return hit;
}

export function playerHit(player, target) {
  return player.invulnerable <= 0
    && Math.hypot(player.x - target.x, player.y - target.y) < 42 + target.radius;
}
