// Move Na's raft and resolve dash input each fixed simulation step.
import { updateDash } from "./dash.js";

export function makePlayer() {
  return { x: 510, y: 625, speed: 330, dashCooldown: 0, invulnerable: 0 };
}

export function updatePlayer(player, input, dt) {
  player.x += input.direction * player.speed * dt;
  updateDash(player, input, dt);
}
