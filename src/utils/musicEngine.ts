// Gentle, dreamy Web Audio API romantic music-box & warm felt-piano synthesizer
// Supports both the built-in romantic melody and user-uploaded audio files.
// Never autoplays before explicit user interaction.

const NOTE_FREQS: Record<string, number> = {
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  Bb3: 233.08,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880.0,
};

interface MelodyStep {
  melody?: keyof typeof NOTE_FREQS;
  harmony?: (keyof typeof NOTE_FREQS)[];
}

// Gentle 3/4 romantic waltz in F major (48 eighth-note steps -> ~21 seconds per loop)
const ROMANTIC_WALTZ: MelodyStep[] = [
  // Bar 1: Fmaj7
  { melody: 'A4', harmony: ['F3', 'C4'] },
  { melody: 'C5' },
  { melody: 'F5', harmony: ['A3'] },
  { melody: 'E5' },
  { melody: 'C5', harmony: ['C4'] },
  { melody: 'A4' },
  // Bar 2: Dm7
  { melody: 'D5', harmony: ['D3', 'A3'] },
  { melody: 'C5' },
  { melody: 'A4', harmony: ['F3'] },
  { melody: 'F4' },
  { melody: 'G4', harmony: ['A3'] },
  { melody: 'A4' },
  // Bar 3: Bbmaj7
  { melody: 'Bb4', harmony: ['Bb3', 'F4'] },
  { melody: 'D5' },
  { melody: 'F5', harmony: ['D4'] },
  { melody: 'D5' },
  { melody: 'C5', harmony: ['F4'] },
  { melody: 'Bb4' },
  // Bar 4: C7sus4 -> C7
  { melody: 'G4', harmony: ['C3', 'G3'] },
  { melody: 'A4' },
  { melody: 'C5', harmony: ['E4'] },
  { melody: 'Bb4' },
  { melody: 'G4', harmony: ['E3'] },
  {},
  // Bar 5: Fmaj7
  { melody: 'A4', harmony: ['F3', 'C4'] },
  { melody: 'C5' },
  { melody: 'G5', harmony: ['A3'] },
  { melody: 'F5' },
  { melody: 'E5', harmony: ['C4'] },
  { melody: 'C5' },
  // Bar 6: Dm9
  { melody: 'D5', harmony: ['D3', 'A3'] },
  { melody: 'E5' },
  { melody: 'F5', harmony: ['F4'] },
  { melody: 'E5' },
  { melody: 'D5', harmony: ['A3'] },
  { melody: 'C5' },
  // Bar 7: Gm7
  { melody: 'Bb4', harmony: ['G3', 'D4'] },
  { melody: 'A4' },
  { melody: 'G4', harmony: ['Bb3'] },
  { melody: 'A4' },
  { melody: 'C5', harmony: ['D4'] },
  { melody: 'Bb4' },
  // Bar 8: C -> F resolution
  { melody: 'A4', harmony: ['C3', 'G3', 'E4'] },
  { melody: 'G4' },
  { melody: 'F4', harmony: ['F3', 'C4'] },
  {},
  { melody: 'C5', harmony: ['A3'] },
  {},
];

class RomanticMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private stepTimer: number | null = null;
  private currentStep = 0;
  private playing = false;
  private audioEl: HTMLAudioElement | null = null;
  private customAudioUrl: string | null = null;

  public setCustomAudio(dataUrl: string | null): void {
    const wasPlaying = this.playing;
    this.stop();
    this.customAudioUrl = dataUrl;
    if (wasPlaying) {
      void this.play();
    }
  }

  public isPlaying(): boolean {
    return this.playing;
  }

  public async toggle(): Promise<boolean> {
    if (this.playing) {
      this.pause();
      return false;
    }
    await this.play();
    return true;
  }

  public async play(): Promise<void> {
    if (this.playing) return;

    if (this.customAudioUrl) {
      if (!this.audioEl || this.audioEl.src !== this.customAudioUrl) {
        this.audioEl = new Audio(this.customAudioUrl);
        this.audioEl.loop = true;
        this.audioEl.volume = 0.55;
      }
      try {
        await this.audioEl.play();
        this.playing = true;
        return;
      } catch {
        // Fallback to built-in synth if custom file cannot play
      }
    }

    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }

    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }

    if (!this.masterGain) {
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.001, this.masterGain.gain.value), now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.28, now + 0.6);

    this.playing = true;
    this.scheduleNext();
  }

  public pause(): void {
    if (!this.playing) return;
    this.playing = false;

    if (this.audioEl) {
      this.audioEl.pause();
    }

    if (this.stepTimer !== null) {
      window.clearTimeout(this.stepTimer);
      this.stepTimer = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
    }
  }

  public stop(): void {
    this.pause();
    this.currentStep = 0;
    if (this.audioEl) {
      this.audioEl.currentTime = 0;
      this.audioEl = null;
    }
  }

  private scheduleNext(): void {
    if (!this.playing || !this.ctx || !this.masterGain) return;

    const step = ROMANTIC_WALTZ[this.currentStep % ROMANTIC_WALTZ.length];
    this.currentStep = (this.currentStep + 1) % ROMANTIC_WALTZ.length;

    const now = this.ctx.currentTime;

    if (step.melody) {
      this.triggerBellNote(NOTE_FREQS[step.melody], now, 1.5, 0.32);
    }

    if (step.harmony) {
      step.harmony.forEach((noteName, index) => {
        this.triggerWarmPadNote(NOTE_FREQS[noteName], now + index * 0.025, 2.2, 0.14);
      });
    }

    this.stepTimer = window.setTimeout(() => {
      this.scheduleNext();
    }, 430);
  }

  private triggerBellNote(freq: number, startTime: number, duration: number, peakGain: number): void {
    if (!this.ctx || !this.masterGain) return;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const noteGain = this.ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, startTime);

    // Subtle music-box shimmer overtone
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2400, startTime);
    filter.frequency.exponentialRampToValueAtTime(750, startTime + duration);

    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.18, startTime);
    overtoneGain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.45);

    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.linearRampToValueAtTime(peakGain, startTime + 0.025);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc1.connect(filter);
    osc2.connect(overtoneGain);
    overtoneGain.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(startTime + duration + 0.05);
    osc2.stop(startTime + duration + 0.05);
  }

  private triggerWarmPadNote(freq: number, startTime: number, duration: number, peakGain: number): void {
    if (!this.ctx || !this.masterGain) return;

    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(720, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.05);
  }
}

export const musicEngine = new RomanticMusicEngine();
