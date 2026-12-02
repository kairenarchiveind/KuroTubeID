// Kawaii Web Audio API sound synthesizer for interactive Tako mascot
// Synthesizes instantaneous, zero-latency sounds on device without needing external audio files

import { getSharedAudioContext } from '../../utils/sharedAudioContext';

export type KawaiiSoundType =
  | 'happy'
  | 'sad'
  | 'scared'
  | 'angry'
  | 'jealous'
  | 'love'
  | 'excited'
  | 'winking'
  | 'pop'
  | 'squeak'
  | 'tickle'
  | 'snack';

const getAudioContext = (): AudioContext | null => {
  try {
    return getSharedAudioContext();
  } catch {
    return null;
  }
};

export const playKawaiiSound = (type: KawaiiSoundType = 'happy', volumeRatio: number = 0.25) => {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(volumeRatio, now);
    masterGain.connect(ctx.destination);

    switch (type) {
      case 'happy':
      case 'pop': {
        // Cheerful cute bell pop: C6 -> G6
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1046.5, now); // C6
        osc.frequency.exponentialRampToValueAtTime(1567.98, now + 0.12); // G6
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.connect(gain);
        gain.connect(masterGain);
        osc.start(now);
        osc.stop(now + 0.2);
        break;
      }

      case 'sad': {
        // Melancholic descending whimper: F5 -> D5 -> Bb4
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(698.46, now); // F5
        osc.frequency.linearRampToValueAtTime(587.33, now + 0.15); // D5
        osc.frequency.linearRampToValueAtTime(466.16, now + 0.35); // Bb4
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
        osc.connect(gain);
        gain.connect(masterGain);
        osc.start(now);
        osc.stop(now + 0.38);
        break;
      }

      case 'scared': {
        // Trembling high jitter vibrato
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(880, now); // A5

        lfo.type = 'sine';
        lfo.frequency.setValueAtTime(24, now); // 24Hz fast fear tremble
        lfoGain.gain.setValueAtTime(90, now); // Frequency modulation depth
        lfo.connect(osc.frequency);

        gain.gain.setValueAtTime(0.22, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);

        osc.connect(gain);
        gain.connect(masterGain);

        lfo.start(now);
        osc.start(now);
        lfo.stop(now + 0.32);
        osc.stop(now + 0.32);
        break;
      }

      case 'angry': {
        // Grumble growl: low sharp sawtooth with rapid decay
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(180, now);
        osc.frequency.exponentialRampToValueAtTime(110, now + 0.2);
        gain.gain.setValueAtTime(0.28, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.connect(gain);
        gain.connect(masterGain);
        osc.start(now);
        osc.stop(now + 0.25);
        break;
      }

      case 'jealous': {
        // Sarcastic / grumpy pouting slide: Ab5 -> F5 with pitch wobble
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(830.61, now);
        osc.frequency.exponentialRampToValueAtTime(698.46, now + 0.08);
        osc.frequency.exponentialRampToValueAtTime(622.25, now + 0.22);
        gain.gain.setValueAtTime(0.25, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.connect(gain);
        gain.connect(masterGain);
        osc.start(now);
        osc.stop(now + 0.24);
        break;
      }

      case 'love': {
        // Sweet double chime: E5 + B5
        [659.25, 987.77].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + idx * 0.07);
          gain.gain.setValueAtTime(0.22, now + idx * 0.07);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.3);
          osc.connect(gain);
          gain.connect(masterGain);
          osc.start(now + idx * 0.07);
          osc.stop(now + idx * 0.07 + 0.3);
        });
        break;
      }

      case 'excited': {
        // Rapid arpeggio chime: C5 -> E5 -> G5 -> C6
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now + idx * 0.04);
          gain.gain.setValueAtTime(0.2, now + idx * 0.04);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.04 + 0.22);
          osc.connect(gain);
          gain.connect(masterGain);
          osc.start(now + idx * 0.04);
          osc.stop(now + idx * 0.04 + 0.22);
        });
        break;
      }

      case 'tickle': {
        // High-pitched playful giggling trill
        for (let i = 0; i < 3; i++) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(1200 + i * 150, now + i * 0.06);
          gain.gain.setValueAtTime(0.18, now + i * 0.06);
          gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.1);
          osc.connect(gain);
          gain.connect(masterGain);
          osc.start(now + i * 0.06);
          osc.stop(now + i * 0.06 + 0.1);
        }
        break;
      }

      case 'snack': {
        // Cute munch crunch: pop pop
        [440, 520, 600].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + idx * 0.08);
          gain.gain.setValueAtTime(0.25, now + idx * 0.08);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.07);
          osc.connect(gain);
          gain.connect(masterGain);
          osc.start(now + idx * 0.08);
          osc.stop(now + idx * 0.08 + 0.07);
        });
        break;
      }

      default: {
        // Fallback cute squeak
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, now);
        osc.frequency.exponentialRampToValueAtTime(1400, now + 0.1);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        osc.connect(gain);
        gain.connect(masterGain);
        osc.start(now);
        osc.stop(now + 0.15);
        break;
      }
    }
  } catch {
    // Fail silently
  }
};
