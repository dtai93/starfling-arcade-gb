// Synthesize Starfling effects and a soft hand-drum loop with WebAudio only.
let context = null;
let master = null;
let muted = false;
let unavailable = false;
let loopTimer = null;
let nextBeat = 0;
let beatIndex = 0;
const DRUM_PATTERN = [1, 0, .45, 0, 1, 0, .65, .25];

function audio() {
  if (context || unavailable) return context;
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) {
    console.error("WebAudio is unavailable; Starfling sound effects are disabled.");
    unavailable = true; muted = true; return null;
  }
  context = new Audio();
  master = context.createGain();
  master.gain.value = muted ? 0 : .68;
  master.connect(context.destination);
  return context;
}

function resume() {
  const ctx = audio();
  if (ctx && ctx.state === "suspended") {
    ctx.resume().catch((error) => console.error("Unable to resume Starfling audio:", error));
  }
}

export function toggleMute() {
  muted = !muted;
  if (master && context) master.gain.setTargetAtTime(muted ? 0 : .68, context.currentTime, .025);
  return muted;
}

function tone(frequency, duration = .09, type = "triangle", volume = .075, delay = 0) {
  if (muted) return;
  resume();
  if (!context || !master) return;
  const start = context.currentTime + delay;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  oscillator.frequency.exponentialRampToValueAtTime(Math.max(55, frequency * .72), start + duration);
  gain.gain.setValueAtTime(.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + .012);
  gain.gain.exponentialRampToValueAtTime(.0001, start + duration);
  oscillator.connect(gain); gain.connect(master);
  oscillator.start(start); oscillator.stop(start + duration);
}

export function playTone(frequency, duration = .09, type = "triangle") {
  tone(frequency, duration, type);
}

export function playFling() {
  tone(290, .18, "sawtooth", .045); tone(610, .12, "triangle", .035, .035);
}

export function playReturn() {
  tone(920, .2, "sine", .055); tone(690, .17, "triangle", .035, .08);
}

export function playPop(chain = 1) {
  const pitch = Math.min(1150, 390 + chain * 78);
  tone(pitch, .075, "triangle", .065); tone(pitch * 1.5, .055, "sine", .025, .025);
}

export function playDash() {
  tone(165, .16, "sawtooth", .055); tone(420, .12, "triangle", .025, .03);
}

export function playHit() {
  tone(125, .32, "sawtooth", .09); tone(82, .28, "sine", .05, .025);
}

export function playToadBlast() {
  tone(105, .24, "square", .055); tone(260, .16, "triangle", .035, .03);
}

export function playGraze() {
  tone(1320, .045, "sine", .035);
}

export function playFever() {
  tone(660, .16, "triangle", .05); tone(990, .2, "sine", .05, .11);
}

export function playFanfare() {
  tone(523, .15, "triangle", .045);
  tone(659, .15, "triangle", .045, .12);
  tone(784, .24, "sine", .055, .24);
}

export function playGameOver() {
  tone(440, .22, "triangle", .05);
  tone(330, .25, "triangle", .05, .19);
  tone(220, .45, "sine", .06, .4);
}

export function startFestivalLoop() {
  resume();
  if (!context || loopTimer !== null) return;
  nextBeat = context.currentTime + .08; beatIndex = 0;
  loopTimer = setInterval(() => {
    if (!context || muted || context.currentTime < nextBeat) return;
    const strength = DRUM_PATTERN[beatIndex % DRUM_PATTERN.length];
    if (strength > 0) tone(105 + strength * 18, .13, "sine", .035 * strength);
    if (beatIndex % 4 === 2) tone(760, .08, "triangle", .018);
    beatIndex++;
    nextBeat += .25;
  }, 50);
}
