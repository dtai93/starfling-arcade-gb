// Keep impact shake, hit-stop, flashes, and danger tint separate from gameplay.
export function makeScreenFx() {
  return { shake: 0, flash: 0, hitStop: 0 };
}

export function impactScreen(fx, shake = 5, flash = .2) {
  fx.shake = Math.max(fx.shake, shake);
  fx.flash = Math.max(fx.flash, flash);
}

export function stopForFrames(fx, frames = 4) {
  fx.hitStop = Math.max(fx.hitStop, frames);
}

export function updateScreenFx(fx, dt) {
  fx.shake = Math.max(0, fx.shake - dt * 30);
  fx.flash = Math.max(0, fx.flash - dt * 1.8);
}

export function shakeWorld(ctx, fx, time) {
  if (fx.shake <= 0) return;
  ctx.translate(Math.sin(time * 73) * fx.shake, Math.cos(time * 61) * fx.shake * .65);
}

export function drawScreenFx(ctx, fx, lives) {
  if (fx.flash > 0) {
    ctx.fillStyle = `rgba(255,255,255,${Math.min(.3, fx.flash)})`;
    ctx.fillRect(0, 0, 1280, 800);
  }
  if (lives <= 1) {
    const danger = ctx.createRadialGradient(640, 380, 210, 640, 380, 730);
    danger.addColorStop(0, "rgba(187,35,55,0)");
    danger.addColorStop(1, `rgba(187,35,55,${lives === 0 ? .28 : .18})`);
    ctx.fillStyle = danger; ctx.fillRect(0, 0, 1280, 800);
  }
}
