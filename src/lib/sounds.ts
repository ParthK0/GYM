// Web Audio API-based sound effects (no external files needed)
const audioCtx = typeof window !== 'undefined' ? new (window.AudioContext || (window as any).webkitAudioContext)() : null;

function playTone(frequency: number, duration: number, type: OscillatorType = 'sine', volume: number = 0.3) {
  if (!audioCtx) return;

  // Resume context if suspended (browser autoplay policy)
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, audioCtx.currentTime);

  gain.gain.setValueAtTime(volume, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);

  osc.start(audioCtx.currentTime);
  osc.stop(audioCtx.currentTime + duration);
}

/** Satisfying "click" for set completion */
export function playSetComplete() {
  playTone(880, 0.1, 'sine', 0.2);
  setTimeout(() => playTone(1100, 0.15, 'sine', 0.15), 80);
}

/** Triumphant sound for workout complete */
export function playWorkoutComplete() {
  playTone(523.25, 0.15, 'sine', 0.25); // C5
  setTimeout(() => playTone(659.25, 0.15, 'sine', 0.25), 120); // E5
  setTimeout(() => playTone(783.99, 0.15, 'sine', 0.25), 240); // G5
  setTimeout(() => playTone(1046.5, 0.3, 'sine', 0.3), 360); // C6
}

/** Quick PR notification chime */
export function playPRSound() {
  playTone(800, 0.1, 'triangle', 0.2);
  setTimeout(() => playTone(1000, 0.1, 'triangle', 0.2), 100);
  setTimeout(() => playTone(1200, 0.1, 'triangle', 0.2), 200);
  setTimeout(() => playTone(1600, 0.2, 'triangle', 0.25), 300);
}

/** Soft "tick" for timer */
export function playTimerTick() {
  playTone(600, 0.05, 'sine', 0.08);
}

/** Water drop sound for hydration */
export function playWaterDrop() {
  playTone(1400, 0.08, 'sine', 0.15);
  setTimeout(() => playTone(900, 0.15, 'sine', 0.1), 60);
}
