// Simulate and paint deterministic paper flecks and bright impact sparks.
import { random } from "../core/random.js";

const PAPER = ["#ffda78", "#f27662", "#7ed5d0", "#fff0b5", "#c78ad2"];

export function burstParticles(list, x, y, count = 12, colors = PAPER) {
  for (let i = 0; i < count; i++) {
    const angle = random() * Math.PI * 2;
    const speed = 42 + random() * 190;
    const life = .38 + random() * .66;
    list.push({
      x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 35,
      size: 6 + random() * 8, life, maxLife: life,
      spin: (random() - .5) * 11, rotation: random() * 6.28,
      color: colors[Math.floor(random() * colors.length)],
      paper: i % 3 !== 0,
    });
  }
}

export function updateParticles(list, dt) {
  for (const particle of list) {
    particle.life -= dt;
    particle.vy += 210 * dt;
    particle.x += particle.vx * dt; particle.y += particle.vy * dt;
    particle.rotation += particle.spin * dt;
  }
  return list.filter((particle) => particle.life > 0);
}

export function drawParticles(ctx, list) {
  for (const particle of list) {
    const alpha = Math.min(1, particle.life / particle.maxLife * 1.8);
    ctx.save(); ctx.globalAlpha = alpha;
    ctx.translate(particle.x, particle.y); ctx.rotate(particle.rotation);
    ctx.fillStyle = particle.color;
    if (particle.paper) {
      ctx.fillRect(-particle.size, -particle.size * .48, particle.size * 2, particle.size);
      ctx.strokeStyle = "rgba(27,20,48,.75)"; ctx.lineWidth = 1.5;
      ctx.strokeRect(-particle.size, -particle.size * .48, particle.size * 2, particle.size);
    } else {
      ctx.shadowColor = particle.color; ctx.shadowBlur = 12;
      ctx.beginPath(); ctx.arc(0, 0, particle.size * .58, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
}
