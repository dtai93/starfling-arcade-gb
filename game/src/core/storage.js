// Load and persist the five best Starfling runs in browser localStorage.
const KEY = "starfling.hiscores.v1";
const INITIALS = /^[A-Z_]{3}$/;
const DEFAULTS = [
  { initials: "NA_", score: 210000, wave: 12, chain: 9 },
  { initials: "TAM", score: 142500, wave: 9, chain: 7 },
  { initials: "LYN", score: 118350, wave: 8, chain: 6 },
  { initials: "MIN", score: 96200, wave: 7, chain: 5 },
  { initials: "HOA", score: 84200, wave: 6, chain: 5 },
];

export function loadScores() {
  try {
    const saved = window.localStorage.getItem(KEY);
    if (!saved) return DEFAULTS.map((row) => ({ ...row }));
    const rows = JSON.parse(saved);
    if (!Array.isArray(rows)) throw new TypeError("Hi-score data is not a list");
    const valid = rows.filter((row) => row
      && typeof row.initials === "string"
      && INITIALS.test(row.initials)
      && Number.isSafeInteger(row.score) && row.score >= 0
      && Number.isSafeInteger(row.wave) && row.wave >= 1
      && Number.isSafeInteger(row.chain) && row.chain >= 0);
    if (valid.length === 0) return DEFAULTS.map((row) => ({ ...row }));
    return valid.sort((a, b) => b.score - a.score).slice(0, 5);
  } catch (error) {
    console.error("Unable to read Starfling hi-scores:", error);
    return DEFAULTS.map((row) => ({ ...row }));
  }
}

export function saveRun(score, wave, chain) {
  const rows = [...loadScores(), {
    initials: "NA_",
    score: Math.max(0, Math.floor(score)),
    wave: Math.max(1, Math.floor(wave)),
    chain: Math.max(0, Math.floor(chain)),
  }];
  rows.sort((a, b) => b.score - a.score);
  const best = rows.slice(0, 5);
  try {
    window.localStorage.setItem(KEY, JSON.stringify(best));
  } catch (error) {
    console.error("Unable to save Starfling hi-scores:", error);
  }
  return best;
}
