// Gentle romantic music-box synthesizer using Web Audio API (no external MP3 dependencies)

interface NoteEvent {
  freq: number;
  duration: number; // in beats
  harmony?: number;
}

// Gentle music-box arrangement of "Happy Birthday" + dreamy soft arpeggio turnaround in F Major
const BPM = 92;
const BEAT_SEC = 60 / BPM;

const MELODY: NoteEvent[] = [
  // "Happy birthday to you"
  { freq: 261.63, duration: 0.75, harmony: 174.61 }, // C4
  { freq: 261.63, duration: 0.25 },                   // C4
  { freq: 293.66, duration: 1.0, harmony: 174.61 },  // D4
  { freq: 261.63, duration: 1.0, harmony: 220.0 },   // C4
  { freq: 349.23, duration: 1.0, harmony: 261.63 },  // F4
  { freq: 329.63, duration: 2.0, harmony: 261.63 },  // E4

  // "Happy birthday to you"
  { freq: 261.63, duration: 0.75, harmony: 196.0 },  // C4
  { freq: 261.63, duration: 0.25 },                   // C4
  { freq: 293.66, duration: 1.0, harmony: 196.0 },   // D4
  { freq: 261.63, duration: 1.0, harmony: 233.08 },  // C4
  { freq: 392.0, duration: 1.0, harmony: 261.63 },   // G4
  { freq: 349.23, duration: 2.0, harmony: 220.0 },   // F4

  // "Happy birthday dear Laya"
  { freq: 261.63, duration: 0.75, harmony: 174.61 }, // C4
  { freq: 261.63, duration: 0.25 },                   // C4
  { freq: 523.25, duration: 1.0, harmony: 261.63 },  // C5
  { freq: 440.0, duration: 1.0, harmony: 261.63 },   // A4
  { freq: 349.23, duration: 1.0, harmony: 233.08 },  // F4
  { freq: 329.63, duration: 1.0, harmony: 220.0 },   // E4
  { freq: 293.66, duration: 1.5, harmony: 233.08 },  // D4

  // "Happy birthday to you"
  { freq: 466.16, duration: 0.75, harmony: 233.08 }, // Bb4
  { freq: 466.16, duration: 0.25 },                   // Bb4
  { freq: 440.0, duration: 1.0, harmony: 261.63 },   // A4
  { freq: 349.23, duration: 1.0, harmony: 220.0 },   // F4
  { freq: 392.0, duration: 1.0, harmony: 261.63 },   // G4
  { freq: 349.23, duration: 2.5, harmony: 174.61 },  // F4

  // Gentle warm interlude pause
  { freq: 261.63, duration: 0.75, harmony: 174.61 },
  { freq: 349.23, duration: 0.75 },
  { freq: 440.0, duration: 1.5, harmony: 261.63 },
];

class RomanticMusicBox {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private timerId: number | null = null;
  private noteIndex = 0;
  private masterGain: GainNode | null = null;

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.18;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  private playTone(freq: number, durationSec: number, volume = 0.35) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const overtoneGain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + Math.max(durationSec * 1.4, 0.9));

    overtoneGain.gain.setValueAtTime(0.001, now);
    overtoneGain.gain.exponentialRampToValueAtTime(volume * 0.14, now + 0.015);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    overtone.start(now);
    const stopTime = now + Math.max(durationSec * 1.5, 1.0);
    osc.stop(stopTime);
    overtone.stop(stopTime);
  }

  private scheduleNext = () => {
    if (!this.isPlaying) return;
    const event = MELODY[this.noteIndex];
    const durationSec = event.duration * BEAT_SEC;

    this.playTone(event.freq, durationSec, 0.4);
    if (event.harmony) {
      this.playTone(event.harmony, durationSec * 1.4, 0.22);
    }

    this.noteIndex = (this.noteIndex + 1) % MELODY.length;
    this.timerId = window.setTimeout(this.scheduleNext, durationSec * 1000);
  };

  public start() {
    if (this.isPlaying) return;
    this.ensureContext();
    this.isPlaying = true;
    this.scheduleNext();
  }

  public stop() {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }

  public getPlaying(): boolean {
    return this.isPlaying;
  }
}

export const musicPlayer = new RomanticMusicBox();
