// Draw the five best local runs and highlight the matching final score.
export function drawHiscoreTable(ctx, scores, currentScore, x = 720, y = 412) {
  ctx.textAlign = "left"; ctx.fillStyle = "#fff0bc";
  ctx.font = "bold 17px Trebuchet MS"; ctx.fillText("HI-SCORE TABLE · LOCAL", x, y);
  scores.slice(0, 5).forEach((row, i) => {
    ctx.fillStyle = row.score === currentScore ? "#ffda78" : "#fff0c8";
    ctx.font = "bold 19px Trebuchet MS";
    ctx.fillText(
      `${i + 1}.  ${row.initials}  ${Math.floor(row.score).toLocaleString("en-US")}`,
      x, y + 33 + i * 27,
    );
  });
}
