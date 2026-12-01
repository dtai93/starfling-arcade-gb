// Synthesize short local arcade tones with a user-controlled mute switch.
let context = null;
let muted = false;

export function toggleMute() {
  muted = !muted;
  return muted;
}

export function playTone(frequency, duration = 0.09, type = "triangle") {
  if (muted) return;
  if (!context) {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) {
      console.error("WebAudio is unavailable; Starfling sound effects are disabled.");
      muted = true;
      return;
    }
    context = new Audio();
  }
  if (context.state === "suspended") {
    context.resume().catch((error) => console.error("Unable to resume Starfling audio:", error));
  }
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  const now = context.currentTime;
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, now);
  oscillator.frequency.exponentialRampToValueAtTime(Math.max(80, frequency * 0.72), now + duration);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.08, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  oscillator.connect(gain); gain.connect(context.destination);
  oscillator.start(now); oscillator.stop(now + duration);
}
