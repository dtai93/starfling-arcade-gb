// Fill Festival Fever from consecutive hits and sustain its double-score window.
export function makeFever() {
  return { meter: 0, timer: 0 };
}

export function chargeFever(fever, chain) {
  if (fever.timer > 0) return false;
  fever.meter = Math.min(1, fever.meter + 0.08 + chain * 0.035);
  if (fever.meter < 1) return false;
  fever.timer = 8;
  return true;
}

export function updateFever(fever, dt) {
  if (fever.timer <= 0) return;
  fever.timer = Math.max(0, fever.timer - dt);
  if (fever.timer === 0) fever.meter = 0;
}
