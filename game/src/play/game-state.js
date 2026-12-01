// Validate the title, play, pause, and game-over state transitions.
const allowed = {
  title: ["play"],
  play: ["pause", "gameover", "title"],
  pause: ["play", "title"],
  gameover: ["play", "title"],
};

export function makeGameState(initial = "title") {
  if (!Object.hasOwn(allowed, initial)) throw new Error(`Unknown game state: ${initial}`);
  return { mode: initial };
}

export function transitionGame(state, next) {
  if (state.mode === next) return state.mode;
  if (next !== "play" && !allowed[state.mode].includes(next)) {
    throw new Error(`Invalid game state transition: ${state.mode} -> ${next}`);
  }
  state.mode = next;
  return state.mode;
}
