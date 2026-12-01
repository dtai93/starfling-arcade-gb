// Track lives, paid continues, and the score penalty applied after continuing.
export function makeLifeCredits() {
  return { lives: 3, credits: 2, multiplier: 1 };
}

export function loseLife(state) {
  state.lives = Math.max(0, state.lives - 1);
  return state.lives;
}

export function loseCandleLife(state, candlesRemaining) {
  return candlesRemaining === 0 ? loseLife(state) : state.lives;
}

export function continueWithCredit(state) {
  if (state.lives > 0 || state.credits <= 0) return false;
  state.credits--;
  state.lives = 1;
  state.multiplier *= 0.5;
  return true;
}
