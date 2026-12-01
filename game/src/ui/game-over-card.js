// Show the final run report, death explanation, score history, and local table.
import { drawHiscoreTable } from "./hiscore-table.js";

export function drawGameOver(ctx, stats = {}) {
  const score = Math.floor(stats.score ?? 186920).toLocaleString("en-US");
  const best = Math.floor(stats.best ?? 210000).toLocaleString("en-US");
  const wave = stats.wave ?? 12;
  const chain = stats.chain ?? 9;
  const candles = stats.candles ?? 31;
  const cause = stats.cause || "HIT BY KITE HAWK DIVE — WATCH THE RED CHEVRONS";
  const scores = stats.scores || [
    { initials: "NA_", score: 210000 }, { initials: "NA_", score: 186920 },
    { initials: "TAM", score: 142500 }, { initials: "LYN", score: 118350 }, { initials: "MIN", score: 96200 },
  ];
  ctx.fillStyle = "rgba(18,16,39,.79)"; ctx.fillRect(0, 0, 1280, 800);
  ctx.fillStyle = "rgba(37,28,59,.91)"; ctx.strokeStyle = "#f3ca70"; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(132, 124, 1016, 592, 24); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "#ff534f"; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(1082, 493, 38, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = "#e94b4c"; ctx.strokeStyle = "#1b1430"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(1057, 491); ctx.lineTo(1077, 482); ctx.lineTo(1086, 469);
  ctx.lineTo(1096, 484); ctx.lineTo(1114, 490); ctx.lineTo(1094, 498); ctx.lineTo(1084, 511); ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.textAlign = "center"; ctx.fillStyle = "#fff0bc"; ctx.font = "bold 14px Trebuchet MS";
  ctx.fillText("KITE HAWK", 1082, 546);
  ctx.textAlign = "center"; ctx.fillStyle = "#ffdf85"; ctx.font = "bold 50px Trebuchet MS";
  ctx.fillText("GAME OVER", 640, 184);
  ctx.fillStyle = "#fff4d5"; ctx.font = "bold 26px Trebuchet MS"; ctx.fillText("FINAL SCORE", 640, 222);
  ctx.font = "bold 58px Trebuchet MS"; ctx.fillText(score, 640, 280);
  ctx.textAlign = "left"; ctx.font = "bold 22px Trebuchet MS"; ctx.fillStyle = "#fff1c8";
  ctx.fillText(`BEST ${best}`, 185, 325); ctx.fillText(`WAVE ${wave}`, 445, 325);
  ctx.fillText(`LONGEST CHAIN ${chain}`, 615, 325); ctx.fillText(`CANDLES SAVED ${candles}`, 900, 325);
  ctx.fillStyle = "#df6660"; ctx.font = "bold 19px Trebuchet MS";
  ctx.fillText(`CAUSE: ${cause}`, 185, 365);

  ctx.fillStyle = "#211a39"; ctx.strokeStyle = "#a98b59"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(178, 386, 502, 158, 12); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#ffe9ad"; ctx.font = "bold 17px Trebuchet MS"; ctx.fillText("SCORE PER WAVE", 198, 413);
  const values = (stats.waveScores?.length ? stats.waveScores : [20, 35, 29, 48, 41, 63, 54, 72, 59, 83, 76, 97]).slice(-12);
  const low = Math.min(...values), high = Math.max(...values);
  ctx.strokeStyle = "#ffd45f"; ctx.lineWidth = 5; ctx.beginPath();
  values.forEach((v, i) => {
    const x = 200 + i * 440 / Math.max(1, values.length - 1);
    const y = 520 - ((v - low) / Math.max(1, high - low)) * 82;
    if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
  });
  ctx.stroke();
  drawHiscoreTable(ctx, scores, Number(score.replaceAll(",", "")));
  const rank = stats.rank || (stats.score >= 200000 ? "S" : stats.score >= 100000 ? "A" : stats.score >= 50000 ? "B" : "C");
  ctx.textAlign = "center"; ctx.fillStyle = "#ffe080"; ctx.font = "bold 22px Trebuchet MS";
  ctx.fillText("RANK", 240, 603); ctx.font = "bold 76px Trebuchet MS"; ctx.fillText(rank, 240, 681);
  const medals = stats.feats || [
    { name: "10-STAR CHAIN", icon: "10" },
    { name: "NO-HIT WAVE", icon: "0" },
    { name: "SAVE ALL CANDLES", icon: "5" },
  ];
  const medalX = [465, 680, 925];
  medals.slice(0, 3).forEach((feat, i) => {
    const x = medalX[i];
    ctx.fillStyle = "#ffda78"; ctx.strokeStyle = "#fff1c8"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(x, 598, 23, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#33233a"; ctx.font = "bold 16px Trebuchet MS"; ctx.textAlign = "center";
    ctx.fillText(feat.icon, x, 604);
    ctx.fillStyle = "#fff0bf"; ctx.font = "bold 15px Trebuchet MS";
    ctx.fillText(feat.name, x, 638);
  });
  ctx.fillStyle = "#ffda78"; ctx.font = "bold 26px Trebuchet MS";
  ctx.fillText(stats.canContinue ? "ENTER: CONTINUE · R: RESTART" : "PRESS R — RESTART INSTANTLY", 720, 678);
}
