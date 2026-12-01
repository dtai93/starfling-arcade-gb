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

  ctx.fillStyle = "rgba(18,18,43,.94)"; ctx.strokeStyle = "#f3ca70"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(275, 120, 730, 355, 20); ctx.fill(); ctx.stroke();
  ctx.textAlign = "center"; ctx.fillStyle = "#ffdf85"; ctx.font = "bold 68px Trebuchet MS";
  ctx.fillText("STARFLING", 640, 200);
  ctx.fillStyle = "#fff1c8"; ctx.font = "bold 22px Trebuchet MS";
  ctx.fillText("MID-AUTUMN NIGHT · THU BON RIVER", 640, 239);
  ctx.fillStyle = "#ffe080"; ctx.font = "bold 28px Trebuchet MS";
  ctx.fillText("HOW TO FLING", 640, 292);
  ctx.fillStyle = "#fff0bc"; ctx.font = "bold 23px Trebuchet MS";
  ctx.fillText("1 · HOLD MOUSE TO AIM", 640, 333);
  ctx.fillText("2 · RELEASE · STAR RETURNS", 640, 369);
  ctx.fillText("3 · CATCH IT TO THROW AGAIN", 640, 405);
  ctx.fillStyle = "#ffdf85"; ctx.font = "bold 25px Trebuchet MS";
  ctx.fillText("PRESS ENTER TO BEGIN", 640, 450);
}
