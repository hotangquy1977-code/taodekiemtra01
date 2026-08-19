import confetti from 'canvas-confetti';

// Audio Context Singleton using Web Audio API
let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Play a powerful, grand victory fanfare sound when student answers correctly.
 * Rich multi-tone brass arpeggio & shimmering chord (Web Audio API)
 */
export function playGrandCorrectSound() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // Victory Arpeggio Notes (C5, E5, G5, C6, E6)
    const notes = [
      { freq: 523.25, time: 0, duration: 0.12 },    // C5
      { freq: 659.25, time: 0.10, duration: 0.12 }, // E5
      { freq: 783.99, time: 0.20, duration: 0.15 }, // G5
      { freq: 1046.50, time: 0.32, duration: 0.45 },// C6
      { freq: 1318.51, time: 0.45, duration: 0.60 } // E6
    ];

    notes.forEach(({ freq, time, duration }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      // Mix saw + triangle for brassy/triumphant fanfare sound
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + time);

      // Envelope
      gain.gain.setValueAtTime(0, now + time);
      gain.gain.linearRampToValueAtTime(0.28, now + time + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + time + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + time);
      osc.stop(now + time + duration);
    });

    // Add a sparkling shimmer high frequency sweep
    const shimmer = ctx.createOscillator();
    const shimmerGain = ctx.createGain();

    shimmer.type = 'sine';
    shimmer.frequency.setValueAtTime(1567.98, now + 0.35); // G6
    shimmer.frequency.exponentialRampToValueAtTime(2093.00, now + 0.7); // C7

    shimmerGain.gain.setValueAtTime(0, now + 0.35);
    shimmerGain.gain.linearRampToValueAtTime(0.12, now + 0.45);
    shimmerGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);

    shimmer.connect(shimmerGain);
    shimmerGain.connect(ctx.destination);

    shimmer.start(now + 0.35);
    shimmer.stop(now + 0.85);
  } catch (e) {
    console.error('Audio playback error:', e);
  }
}

/**
 * Play a gentle, warm, encouraging tone when student answers incorrectly.
 * Soft marimba-like warm two-tone (G4 to C5 gentle interval)
 */
export function playGentleEncouragementSound() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // Gentle warm notes: E4 followed by A4 (soothing, soft, encouraging)
    const softNotes = [
      { freq: 329.63, time: 0, duration: 0.25 },   // E4
      { freq: 440.00, time: 0.18, duration: 0.40 } // A4
    ];

    softNotes.forEach(({ freq, time, duration }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine'; // Smooth sine wave
      osc.frequency.setValueAtTime(freq, now + time);

      gain.gain.setValueAtTime(0, now + time);
      gain.gain.linearRampToValueAtTime(0.15, now + time + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, now + time + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + time);
      osc.stop(now + time + duration);
    });
  } catch (e) {
    console.error('Audio playback error:', e);
  }
}

/**
 * Trigger grand celebratory confetti and flower/star particles burst ("Tung Bông Tung Hoa")
 */
export function triggerConfettiExplosion() {
  try {
    // Left side burst
    confetti({
      particleCount: 60,
      angle: 60,
      spread: 70,
      origin: { x: 0.1, y: 0.7 },
      colors: ['#2563eb', '#38bdf8', '#f97316', '#fbbf24', '#ec4899', '#10b981'],
      scalar: 1.2,
    });

    // Right side burst
    confetti({
      particleCount: 60,
      angle: 120,
      spread: 70,
      origin: { x: 0.9, y: 0.7 },
      colors: ['#2563eb', '#38bdf8', '#f97316', '#fbbf24', '#ec4899', '#10b981'],
      scalar: 1.2,
    });

    // Center grand delayed floral/star explosion
    setTimeout(() => {
      confetti({
        particleCount: 80,
        spread: 100,
        origin: { y: 0.5 },
        colors: ['#f97316', '#38bdf8', '#fbbf24', '#ec4899', '#10b981', '#ffffff'],
        shapes: ['circle', 'square'],
        scalar: 1.3,
      });
    }, 180);
  } catch (e) {
    console.error('Confetti trigger error:', e);
  }
}
