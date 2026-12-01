// Prepare a DPR-aware fixed-resolution canvas for the 16:10 playfield.
import { HEIGHT, WIDTH } from "../core/config.js";

export function setupCanvas(canvas) {
  const ctx = canvas.getContext("2d", { alpha: false });
  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(WIDTH * ratio);
    canvas.height = Math.round(HEIGHT * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.imageSmoothingEnabled = true;
  };
  window.addEventListener("resize", resize);
  resize();
  return ctx;
}
