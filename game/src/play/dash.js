// Short raft dash with a quarter-second invulnerability window.
export function updateDash(player, input, dt) {
  player.dashCooldown = Math.max(0, player.dashCooldown - dt);
  player.invulnerable = Math.max(0, player.invulnerable - dt);
  if (input.dash && player.dashCooldown === 0) {
    player.dashCooldown = 1;
    player.invulnerable = 0.25;
    player.x += input.direction * 74;
  }
  player.x = Math.max(90, Math.min(1190, player.x));
}
