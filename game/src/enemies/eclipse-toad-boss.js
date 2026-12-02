// Run the Eclipse Toad's rising entrance and warned tongue-lash cycle.
export function makeEclipseToadBoss() {
  return {
    kind: "ECLIPSE TOAD", x: 1000, y: 430, rise: 0, hp: 9, maxHp: 9,
    moon: 0, phase: "rise", timer: 0, tongueX: 600, tongueY: 430,
    lash: 0, weakHit: false, radius: 150, alive: true,
  };
}

export function updateEclipseToad(boss, player, dt) {
  if (!boss || !boss.alive) return;
  boss.timer += dt;
  boss.rise = Math.min(1, boss.rise + dt * 0.55);
  boss.y = 430 - boss.rise * 195;
  boss.moon = Math.min(0.6, boss.rise * 0.6);
  if (boss.phase === "rise" && boss.rise >= 1) {
    boss.phase = "warn"; boss.timer = 0; boss.weakHit = false;
  } else if (boss.phase === "warn") {
    boss.tongueX = player.x; boss.tongueY = player.y - 45;
    if (boss.timer >= 0.9) { boss.phase = "lash"; boss.timer = 0; boss.weakHit = false; }
  } else if (boss.phase === "lash") {
    boss.lash = Math.min(1, boss.timer / 0.3);
    if (boss.timer >= 0.3) { boss.phase = "retract"; boss.timer = 0; }
  } else if (boss.phase === "retract") {
    boss.lash = Math.max(0, 1 - boss.timer / 0.55);
    if (boss.timer >= 1.1) { boss.phase = "warn"; boss.timer = 0; boss.weakHit = false; }
  }
}

export function bossWeakSpot(boss) {
  if (!boss || !boss.alive || boss.phase !== "lash") return null;
  return { x: boss.tongueX, y: boss.tongueY, radius: 34, alive: true, hit: boss.weakHit };
}

export function damageBoss(boss) {
  if (!boss || !boss.alive || boss.phase !== "lash" || boss.weakHit) return false;
  boss.weakHit = true;
  boss.hp = Math.max(0, boss.hp - 3);
  if (boss.hp === 0) boss.alive = false;
  return true;
}

export function bossHitsPlayer(boss, player) {
  if (!boss || !boss.alive || boss.phase !== "lash" || boss.lash < 0.7) return false;
  return Math.hypot(player.x - boss.tongueX, player.y - boss.tongueY) < 52
    && player.invulnerable <= 0;
}

export function drawEclipseToad(ctx, boss) {
  if (!boss || !boss.alive) return;
  ctx.save(); ctx.translate(boss.x, boss.y); ctx.scale(boss.artScale || 1, boss.artScale || 1);
  ctx.fillStyle = "#528653"; ctx.strokeStyle = "#1b1430"; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.ellipse(0, 0, 154, 125, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  for (const x of [-54, 54]) {
    ctx.fillStyle = "#f4d87a"; ctx.beginPath(); ctx.ellipse(x, -90, 43, 53, 0, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#211a39"; ctx.beginPath(); ctx.arc(x + (x < 0 ? 7 : -7), -88, 10, 0, 7); ctx.fill();
  }
  ctx.strokeStyle = "#211a39"; ctx.lineWidth = 12;
  ctx.beginPath(); ctx.arc(0, 24, 78, 0.1, Math.PI - 0.1); ctx.stroke();
  ctx.restore();
}

export function drawBossTongue(ctx, boss) {
  if (!boss || !boss.alive || boss.lash <= 0) return;
  const tipX = boss.tongueX, tipY = boss.tongueY;
  ctx.strokeStyle = "#ed7180"; ctx.lineWidth = 15; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(boss.x - 4, boss.y + 45);
  ctx.quadraticCurveTo((boss.x + tipX) / 2, boss.y + 150, tipX, tipY); ctx.stroke();
  ctx.fillStyle = "#ffb8a0"; ctx.beginPath(); ctx.arc(tipX, tipY, 20, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#1b1430"; ctx.lineWidth = 4; ctx.stroke();
  if (boss.phase === "warn") {
    ctx.fillStyle = "#ff5755"; ctx.font = "bold 28px Trebuchet MS"; ctx.textAlign = "center";
    ctx.fillText("⌄  ⌄  ⌄", boss.tongueX, boss.tongueY - 55);
  }
}

export function drawBossStatus(ctx, boss) {
  if (!boss || !boss.alive) return;
  if (boss.coverHero) {
    ctx.fillStyle = "rgba(31,25,55,.96)"; ctx.strokeStyle = "#efc96e"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(24, 126, 438, 112, 13); ctx.fill(); ctx.stroke();
    ctx.textAlign = "center"; ctx.fillStyle = "#fff1bd"; ctx.font = "bold 23px Trebuchet MS";
    ctx.fillText("ECLIPSE TOAD · MOON", 243, 158);
    drawCoverBossBar(ctx, "", 173, boss.moon, "#f5d276");
    drawCoverBossBar(ctx, "BOSS HP", 205, boss.hp / boss.maxHp, "#f27467");
    return;
  }
  ctx.textAlign = "center"; ctx.fillStyle = "#fff1bd";
  ctx.font = "bold 21px Trebuchet MS";
  ctx.strokeStyle = "#1b1430"; ctx.lineWidth = 6;
  const title = `ECLIPSE TOAD · MOON ${Math.round(boss.moon * 100)}%`;
  ctx.textAlign = "center"; ctx.strokeText(title, 650, 140); ctx.fillText(title, 650, 140);
  drawBossBar(ctx, "MOON", 153, boss.moon, "#f5d276");
  drawBossBar(ctx, "BOSS HP", 184, boss.hp / boss.maxHp, "#f27467");
}

function drawCoverBossBar(ctx, title, y, value, color) {
  if (title) {
    ctx.textAlign = "left"; ctx.font = "bold 22px Trebuchet MS"; ctx.fillStyle = "#fff2ce";
    ctx.fillText(title, 36, y + 21);
  }
  ctx.fillStyle = "#211a39"; ctx.strokeStyle = "#efc96e"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(140, y, 310, 24, 8); ctx.fill(); ctx.stroke();
  ctx.fillStyle = color; ctx.beginPath();
  ctx.roundRect(144, y + 4, 302 * Math.max(0, Math.min(1, value)), 16, 5); ctx.fill();
}

function drawBossBar(ctx, title, y, value, color) {
  ctx.textAlign = "right"; ctx.font = "bold 16px Trebuchet MS"; ctx.fillStyle = "#fff2ce";
  ctx.fillText(title, 76, y + 18);
  ctx.fillStyle = "#211a39"; ctx.strokeStyle = "#efc96e"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(86, y, 350, 22, 8); ctx.fill(); ctx.stroke();
  ctx.fillStyle = color; ctx.beginPath();
  ctx.roundRect(90, y + 4, 342 * Math.max(0, Math.min(1, value)), 14, 5); ctx.fill();
}
