// Seeded xorshift generator keeps play and screenshot scenes repeatable.
let state = 7;

export function seedRandom(seed = 7) {
  state = (seed >>> 0) || 1;
}

export function random() {
  state ^= state << 13;
  state ^= state >>> 17;
  state ^= state << 5;
  return (state >>> 0) / 4294967296;
}

export function between(min, max) {
  return min + random() * (max - min);
}
