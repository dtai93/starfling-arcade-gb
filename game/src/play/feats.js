// Award named festival medals from the completed run's recorded milestones.
export const FEATS = [
  { name: "FIRST FLING", icon: "1", test: (s) => s.score >= 150 },
  { name: "CHAIN ARTIST", icon: "5", test: (s) => s.chain >= 5 },
  { name: "10-STAR CHAIN", icon: "10", test: (s) => s.chain >= 10 },
  { name: "NO-HIT WAVE", icon: "0", test: (s) => s.wave >= 1 && s.hits === 0 },
  { name: "SAVE ALL CANDLES", icon: "5", test: (s) => s.candles >= 5 },
  { name: "FEVER DREAM", icon: "F", test: (s) => s.feverActivations >= 1 },
  { name: "BOSS BUSTER", icon: "B", test: (s) => s.bossesDefeated >= 1 },
  { name: "GRAZE MASTER", icon: "G", test: (s) => s.grazes >= 10 },
  { name: "LONG THROW", icon: "L", test: (s) => s.longFlings >= 3 },
  { name: "WAVE FIVE", icon: "5", test: (s) => s.wave >= 5 },
  { name: "RIVER KEEPER", icon: "R", test: (s) => s.candles >= 20 },
  { name: "SCORE 100K", icon: "100", test: (s) => s.score >= 100000 },
];

export function evaluateFeats(stats) {
  return FEATS.filter((feat) => feat.test(stats));
}
