// Draw compact key caps and labels across the lower edge of the playfield.
export function drawKeyHint(ctx, seed = 7, muted = false) {
  const fill = ctx.createLinearGradient(0, 742, 0, 787);
  fill.addColorStop(0, "rgba(43,34,65,.98)"); fill.addColorStop(1, "rgba(25,21,48,.98)");
  ctx.fillStyle = fill; ctx.strokeStyle = "#efc96e"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(16, 742, 1248, 45, 12); ctx.fill(); ctx.stroke();
  const items = [["A D", "MOVE"], ["MOUSE", "HOLD AIM"], ["LMB", "RELEASE FLING"], ["SPACE", "DASH"], ["P", "PAUSE"], ["M", muted ? "MUTED" : "MUTE"], ["R", "RESTART"]];
  let x = 31;
  for (const [key, label] of items) {
    ctx.font = "bold 20px Trebuchet MS"; const width = key.length * 12 + 16;
    ctx.fillStyle = "#ffda78"; ctx.strokeStyle = "#fff0bc"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.roundRect(x, 748, width, 30, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#211a39"; ctx.textAlign = "center"; ctx.fillText(key, x + width / 2, 771);
    ctx.textAlign = "left"; ctx.fillStyle = "#fff1ce"; ctx.font = "bold 20px Trebuchet MS";
    ctx.fillText(label, x + width + 6, 771); x += width + label.length * 11 + 20;
  }
  ctx.textAlign = "right"; ctx.fillStyle = "#ffda78";
  ctx.beginPath(); ctx.roundRect(1167, 748, 82, 30, 7); ctx.fill(); ctx.stroke();
  ctx.font = "bold 17px Trebuchet MS"; ctx.fillStyle = "#211a39";
  ctx.fillText(`SEED ${seed}`, 1241, 770);
}
