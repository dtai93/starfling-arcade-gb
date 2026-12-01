// Describe named enemy mixes and pacing for every deterministic wave.
const patterns = [
  { name: "SOOT PUFF DRIFT", mix: ["soot", "soot", "hawk"] },
  { name: "KITE HAWK V", mix: ["hawk", "soot", "hawk"] },
  { name: "CANDLE SNATCH", mix: ["thief", "soot", "toad", "hawk"] },
  { name: "RAIN ON THE RIVER", mix: ["imp", "soot", "hawk", "toad"] },
  { name: "FESTIVAL CROSSFIRE", mix: ["toad", "hawk", "imp", "thief"] },
  { name: "PAPER WINGS & RAIN", mix: ["hawk", "imp", "hawk", "soot"] },
];

export function patternForWave(wave) {
  const index = (wave - 1) % patterns.length;
  const tier = Math.floor((wave - 1) / patterns.length);
  const base = patterns[index];
  return {
    name: base.name,
    mix: base.mix,
    duration: Math.min(34, 24 + ((wave - 1) % 4) * 2),
    interval: Math.max(0.82, 2.55 - tier * 0.2 - (wave - 1) * 0.055),
    speed: 1 + Math.min(0.8, (wave - 1) * 0.055),
    count: 8 + Math.min(20, wave * 2),
    diveOn: Math.max(2, 4 - Math.floor(wave / 4)),
  };
}
