// Draw compact key caps and labels across the lower edge of the playfield.
export function drawKeyHint(ctx, seed = 7, muted = false) {
  ctx.fillStyle = "rgba(25,21,48,.94)"; ctx.strokeStyle = "#efc96e"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(16, 742, 1248, 45, 12); ctx.fill(); ctx.stroke();
  const items = [["A D", "MOVE"], ["MOUSE", "HOLD AIM"], ["UP", "RELEASE"], ["SPACE", "DASH"], ["P", "PAUSE"], ["M", muted ? "MUTED" : "MUTE"], ["R", "RESTART"]];
  let x = 31;
  for (const [key, label] of items) {
    ctx.font = "bold 20px Trebuchet MS"; const width = key.length * 12 + 16;
    ctx.fillStyle = "#ffda78"; ctx.beginPath(); ctx.roundRect(x, 748, width, 30, 6); ctx.fill();
    ctx.fillStyle = "#211a39"; ctx.textAlign = "center"; ctx.fillText(key, x + width / 2, 771);
    ctx.textAlign = "left"; ctx.fillStyle = "#fff1ce"; ctx.font = "bold 20px Trebuchet MS";
    ctx.fillText(label, x + width + 6, 771); x += width + label.length * 11 + 20;
  }
  ctx.textAlign = "right"; ctx.font = "bold 17px Trebuchet MS"; ctx.fillStyle = "#fff1ce";
  ctx.fillText(`SEED ${seed}`, 1245, 770);
}
