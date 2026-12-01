// Advance deterministic wave clocks and announce spawn, clear, and start events.
import { patternForWave } from "./wave-patterns.js";

export function makeWaveDirector(wave = 1) {
  return { wave, phase: "active", timer: 0, spawnTimer: 0.8, spawned: 0 };
}

export function updateWaveDirector(director, dt) {
  let waveStarted = false, waveCleared = false, spawn = null;
  const pattern = patternForWave(director.wave);
  director.timer += dt;
  if (director.phase === "breather") {
    if (director.timer + dt * 1e-6 >= 2) {
      director.wave++;
      director.phase = "active";
      director.timer = 0;
      director.spawnTimer = 0.8;
      director.spawned = 0;
      waveStarted = true;
    }
  } else {
    director.spawnTimer += dt;
    if (director.timer + dt * 1e-6 >= pattern.duration) {
      director.phase = "breather";
      director.timer = 0;
      waveCleared = true;
    } else if (director.spawned < pattern.count && director.spawnTimer >= pattern.interval) {
      director.spawnTimer = 0;
      spawn = pattern.mix[director.spawned % pattern.mix.length];
      director.spawned++;
    }
  }
  return {
    wave: director.wave, phase: director.phase, timer: director.timer,
    pattern: patternForWave(director.wave), waveStarted, waveCleared, spawn,
  };
}
