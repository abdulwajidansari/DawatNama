// Gentle Web Audio synthesizer using Maqam Hijaz harmonics for serene,
// tasteful Islamic-inspired tap chimes and the ceremonial envelope opening tone.

const HIJAZ_MELODY_FREQS = [
  587.33, // D5
  440.0,  // A4
  466.16, // Bb4
  369.99, // F#4
  392.0,  // G4
  440.0,  // A4
  523.25, // C5
  587.33, // D5
];

const SOUND_PREF_KEY = 'dawat_nama_sound_enabled';

let audioCtx: AudioContext | null = null;
let noteIndex = 0;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {
      // Browser may block resume until an explicit gesture
    });
  }
  return audioCtx;
}

export function getSoundEnabled(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const stored = window.localStorage.getItem(SOUND_PREF_KEY);
    if (stored === null) return true;
    return stored === 'true';
  } catch {
    return true;
  }
}

export function setSoundEnabled(enabled: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SOUND_PREF_KEY, enabled ? 'true' : 'false');
  } catch {
    // Ignore storage errors
  }
}

function playSoftPluck(
  ctx: AudioContext,
  freq: number,
  startTime: number,
  duration: number,
  peakGain: number
): void {
  // Fundamental warm sine wave
  const oscMain = ctx.createOscillator();
  oscMain.type = 'sine';
  oscMain.frequency.setValueAtTime(freq, startTime);

  // Soft octave harmonic (gentle glass/oud shimmer)
  const oscHarm = ctx.createOscillator();
  oscHarm.type = 'triangle';
  oscHarm.frequency.setValueAtTime(freq * 2, startTime);

  const harmGain = ctx.createGain();
  harmGain.gain.setValueAtTime(0.16, startTime);

  // Gentle low-pass filter so tone stays mellow and warm
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(1600, startTime);
  filter.frequency.exponentialRampToValueAtTime(520, startTime + duration);

  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, startTime);
  env.gain.linearRampToValueAtTime(peakGain, startTime + 0.02);
  env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  oscMain.connect(filter);
  oscHarm.connect(harmGain);
  harmGain.connect(filter);
  filter.connect(env);
  env.connect(ctx.destination);

  oscMain.start(startTime);
  oscHarm.start(startTime);
  oscMain.stop(startTime + duration + 0.04);
  oscHarm.stop(startTime + duration + 0.04);
}

/**
 * Plays a very soft, melodic Hijaz tap chime suitable for every click/tap.
 */
export function playIslamicTapTone(): void {
  if (!getSoundEnabled()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const freq = HIJAZ_MELODY_FREQS[noteIndex % HIJAZ_MELODY_FREQS.length];
  noteIndex = (noteIndex + 1) % HIJAZ_MELODY_FREQS.length;

  // Primary soft note
  playSoftPluck(ctx, freq, now, 0.55, 0.065);
  // Subtle lower drone/resonance echo
  playSoftPluck(ctx, freq / 2, now + 0.015, 0.75, 0.025);
}

/**
 * Plays a graceful ascending Maqam Hijaz arpeggio when opening the invitation cover.
 */
export function playEnvelopeOpenTone(): void {
  if (!getSoundEnabled()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  // D4 -> F#4 -> A4 -> D5 with gentle resonance
  const notes = [
    { freq: 293.66, offset: 0, duration: 1.8, gain: 0.055 },
    { freq: 369.99, offset: 0.14, duration: 1.65, gain: 0.06 },
    { freq: 440.0, offset: 0.28, duration: 1.6, gain: 0.065 },
    { freq: 587.33, offset: 0.42, duration: 2.1, gain: 0.075 },
  ];

  for (const n of notes) {
    playSoftPluck(ctx, n.freq, now + n.offset, n.duration, n.gain);
  }
  // Soft lingering echo of high A4
  playSoftPluck(ctx, 440.0, now + 0.78, 1.8, 0.032);
}
