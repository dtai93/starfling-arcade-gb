// Reward each enemy projectile once when it skims Na without making contact.
export function updateGraze(player, shots, sparks, dt) {
  for (const spark of sparks) { spark.life -= dt; spark.y -= 24 * dt; }
  sparks.splice(0, sparks.length, ...sparks.filter((spark) => spark.life > 0));
  const rewards = [];
  for (const shot of shots) {
    if (!shot.alive || shot.grazed) continue;
    const distance = Math.hypot(player.x - shot.x, player.y - shot.y);
    const contact = 42 + (shot.radius || 0);
    if (distance > contact && distance <= contact + 18) {
      shot.grazed = true;
      const spark = { x: shot.x, y: shot.y, life: 0.62, value: 50 };
      sparks.push(spark); rewards.push(spark);
    }
  }
  return rewards;
}

export function drawGrazeSparks(ctx, sparks) {
  for (const spark of sparks) {
    const alpha = Math.min(1, spark.life * 2);
    ctx.save(); ctx.globalAlpha = alpha;
    ctx.strokeStyle = "#82efe0"; ctx.lineWidth = 4;
    for (let i = 0; i < 6; i++) {
      const angle = i * Math.PI / 3;
      ctx.beginPath(); ctx.moveTo(spark.x, spark.y);
      ctx.lineTo(spark.x + Math.cos(angle) * 13, spark.y + Math.sin(angle) * 13); ctx.stroke();
    }
    ctx.font = "bold 21px Trebuchet MS"; ctx.textAlign = "center";
    ctx.fillStyle = "#b9fff0"; ctx.strokeStyle = "#1b1430"; ctx.lineWidth = 5;
    ctx.strokeText("+50 GRAZE", spark.x, spark.y - 20);
    ctx.fillText("+50 GRAZE", spark.x, spark.y - 20);
    ctx.restore();
  }
}
