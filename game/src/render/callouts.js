// Animate high-impact gameplay callouts on the deterministic simulation clock.
export function makeCallouts() {
  return { text: "", timer: 0, duration: 1.15 };
}

export function triggerCallout(state, text) {
  state.text = text;
  state.timer = state.duration;
}

export function updateCallouts(state, dt) {
  state.timer = Math.max(0, state.timer - dt);
}

export function drawCallouts(ctx, state) {
  if (!state.text || state.timer <= 0) return;
  const progress = 1 - state.timer / state.duration;
  const popIn = Math.min(1, progress * 8);
  const fade = Math.min(1, state.timer * 2.5);
  ctx.save();
  ctx.translate(640, 395);
  ctx.rotate(-0.14);
  ctx.scale(0.65 + popIn * 0.35, 0.65 + popIn * 0.35);
  ctx.textAlign = "center";
  ctx.font = "bold 58px Trebuchet MS, Segoe UI, sans-serif";
  ctx.globalAlpha = fade;
  ctx.lineWidth = 13;
  ctx.lineJoin = "round";
  ctx.strokeStyle = "#1b1430";
  ctx.strokeText(state.text, 0, 0);
  ctx.fillStyle = "#fff0bc";
  ctx.fillText(state.text, 0, 0);
  ctx.restore();
}
