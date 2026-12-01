// Animate a demo fling behind the wordmark and show a small local-record panel.
import { drawStar } from "../play/star-boomerang.js";

export function drawAttract(ctx, time, scores) {
  const demo = {
    mode: "return",
    x: 810 + Math.sin(time * 1.15) * 145,
    y: 570 + Math.sin(time * 1.8) * 38,
    t: time,
    chain: 3,
    fever: false,
  };
  drawStar(ctx, demo);

  ctx.fillStyle = "rgba(31,25,55,.94)"; ctx.strokeStyle = "#efc96e"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(982, 452, 270, 218, 16); ctx.fill(); ctx.stroke();
  ctx.textAlign = "center"; ctx.fillStyle = "#ffe4a0"; ctx.font = "bold 21px Trebuchet MS";
  ctx.fillText("HI-SCORE TABLE", 1117, 487);
  scores.slice(0, 3).forEach((row, i) => {
    ctx.fillStyle = i === 0 ? "#ffdb76" : "#fff0c7";
    ctx.font = "bold 19px Trebuchet MS";
    ctx.fillText(`${i + 1}.  ${row.initials}  ${Math.floor(row.score).toLocaleString("en-US")}`, 1117, 525 + i * 31);
  });
  ctx.fillStyle = "#211a39"; ctx.strokeStyle = "#f3ca70"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(1023, 622, 188, 33, 9); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#fff1c8"; ctx.font = "bold 17px Trebuchet MS"; ctx.fillText("DAILY SEED 7", 1117, 645);
}
