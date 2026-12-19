import { SettingsState } from '../types/game';

export type MusicTrack = 'menu' | 'puzzle' | 'boss' | 'story' | 'duet' | 'none';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;

  private currentTrack: MusicTrack = 'none';
  private loopTimer: number | null = null;
  private stepIndex = 0;

  private settings: SettingsState = {
    playerName: 'Adventurer',
    masterVolume: 0.75,
    musicVolume: 0.55,
    sfxVolume: 0.85,
    muted: false,
    graphics: 'high',
    language: 'authentic',
  };

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.musicGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();

      this.musicGain.connect(this.masterGain);
      this.sfxGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
      this.applyVolumes();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public unlock(): void {
    this.ensureContext();
  }

  public updateSettings(next: SettingsState): void {
    this.settings = next;
    this.applyVolumes();
  }

  private applyVolumes(): void {
    if (!this.ctx || !this.masterGain || !this.musicGain || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const master = this.settings.muted ? 0 : this.settings.masterVolume;
    this.masterGain.gain.setTargetAtTime(master, now, 0.04);
    this.musicGain.gain.setTargetAtTime(this.settings.musicVolume * 0.42, now, 0.06);
    this.sfxGain.gain.setTargetAtTime(this.settings.sfxVolume * 0.7, now, 0.03);
  }

  public setTrack(track: MusicTrack): void {
    if (this.currentTrack === track && this.loopTimer !== null) return;
    this.currentTrack = track;
    this.stepIndex = 0;
    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
    if (track === 'none') return;

    const tempoMs =
      track === 'boss'
        ? 185
        : track === 'puzzle'
        ? 230
        : track === 'duet'
        ? 270
        : track === 'menu'
        ? 280
        : 360;

    this.loopTimer = window.setInterval(() => {
      if (!this.ctx || this.ctx.state !== 'running' || this.settings.muted) return;
      this.playMusicStep(track, this.stepIndex++);
    }, tempoMs);
  }

  private playNote(
    freq: number,
    duration: number,
    type: OscillatorType,
    gainVal: number,
    target: 'music' | 'sfx',
    delay = 0,
    slideTo?: number
  ): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.musicGain || !this.sfxGain) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), now + duration);
    }
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(gainVal, now + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0008, now + duration);

    osc.connect(env);
    env.connect(target === 'music' ? this.musicGain : this.sfxGain);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  private playMusicStep(track: MusicTrack, step: number): void {
    // Tropical Island Pentatonic & Adventure motifs
    if (track === 'menu') {
      // Cheerful tropical marimba melody (C major pentatonic + F/G warmth)
      const lead = [523.25, 659.25, 783.99, 659.25, 880, 783.99, 659.25, 587.33, 523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 0];
      const bass = [261.63, 0, 196.0, 0, 220.0, 0, 174.61, 0, 261.63, 0, 196.0, 0, 174.61, 0, 196.0, 0];
      const i = step % lead.length;
      if (lead[i] > 0) this.playNote(lead[i], 0.22, 'triangle', 0.22, 'music');
      if (bass[i] > 0) this.playNote(bass[i], 0.32, 'sine', 0.26, 'music');
    } else if (track === 'puzzle') {
      // Upbeat playful puzzle groove
      const lead = [587.33, 659.25, 783.99, 0, 880, 783.99, 659.25, 587.33, 523.25, 659.25, 783.99, 880, 987.77, 880, 783.99, 0];
      const bass = [146.83, 0, 220.0, 0, 196.0, 0, 146.83, 0, 130.81, 0, 196.0, 0, 164.81, 0, 196.0, 0];
      const i = step % lead.length;
      if (lead[i] > 0) this.playNote(lead[i], 0.16, 'sine', 0.18, 'music');
      if (bass[i] > 0) this.playNote(bass[i], 0.2, 'triangle', 0.22, 'music');
    } else if (track === 'boss') {
      // Energetic heroic boss battle motif
      const lead = [329.63, 392.0, 440.0, 493.88, 523.25, 493.88, 440.0, 392.0, 349.23, 440.0, 493.88, 587.33, 523.25, 493.88, 440.0, 329.63];
      const bass = [110.0, 110.0, 164.81, 110.0, 130.81, 130.81, 196.0, 130.81, 116.54, 116.54, 174.61, 116.54, 146.83, 146.83, 164.81, 110.0];
      const i = step % lead.length;
      this.playNote(lead[i], 0.15, 'sawtooth', 0.08, 'music');
      this.playNote(bass[i], 0.16, 'triangle', 0.25, 'music');
    } else if (track === 'story') {
      // Warm sentimental JeoLee acoustic motif
      const arp = [523.25, 659.25, 783.99, 987.77, 880.0, 783.99, 659.25, 587.33, 440.0, 523.25, 659.25, 783.99, 659.25, 587.33, 523.25, 0];
      const pad = [261.63, 0, 0, 0, 220.0, 0, 0, 0, 174.61, 0, 0, 0, 196.0, 0, 0, 0];
      const i = step % arp.length;
      if (arp[i] > 0) this.playNote(arp[i], 0.34, 'sine', 0.16, 'music');
      if (pad[i] > 0) this.playNote(pad[i], 0.75, 'triangle', 0.18, 'music');
    } else if (track === 'duet') {
      // Jeo & Gehlee's signature duet: "Ikaw at Ako (Sa Ilalim ng Bituin)"
      const voiceA = [523.25, 587.33, 659.25, 783.99, 783.99, 880.0, 783.99, 659.25, 587.33, 659.25, 783.99, 1046.5, 987.77, 880.0, 783.99, 659.25];
      const voiceB = [392.0, 440.0, 523.25, 587.33, 523.25, 659.25, 587.33, 523.25, 440.0, 523.25, 659.25, 783.99, 783.99, 659.25, 587.33, 523.25];
      const bass = [261.63, 0, 196.0, 0, 220.0, 0, 174.61, 0, 293.66, 0, 196.0, 0, 261.63, 0, 196.0, 0];
      const i = step % voiceA.length;
      this.playNote(voiceA[i], 0.25, 'sine', 0.18, 'music');
      if (i % 2 === 0) this.playNote(voiceB[i], 0.28, 'triangle', 0.13, 'music');
      if (bass[i] > 0) this.playNote(bass[i], 0.36, 'sine', 0.2, 'music');
    }
  }

  public playClick(): void {
    this.playNote(620, 0.06, 'sine', 0.22, 'sfx', 0, 780);
  }

  public playSwap(): void {
    this.playNote(440, 0.08, 'triangle', 0.22, 'sfx', 0, 560);
  }

  public playInvalid(): void {
    this.playNote(210, 0.11, 'sawtooth', 0.14, 'sfx', 0, 150);
  }

  public playMatch(combo = 1): void {
    const base = 440 * Math.pow(1.11, Math.min(combo - 1, 9));
    // Crisp pop + harmonic sparkle
    this.playNote(base * 0.5, 0.08, 'sine', 0.22, 'sfx', 0, base * 0.25);
    this.playNote(base, 0.15, 'triangle', 0.3, 'sfx');
    this.playNote(base * 1.25, 0.18, 'sine', 0.25, 'sfx', 0.035);
    if (combo >= 2) {
      this.playNote(base * 1.5, 0.22, 'triangle', 0.26, 'sfx', 0.07);
    }
    if (combo >= 3) {
      this.playNote(base * 2, 0.26, 'sine', 0.24, 'sfx', 0.11);
    }
  }

  public playSpecial(): void {
    this.playNote(523.25, 0.12, 'triangle', 0.32, 'sfx');
    this.playNote(659.25, 0.14, 'triangle', 0.3, 'sfx', 0.04);
    this.playNote(1046.5, 0.24, 'sine', 0.3, 'sfx', 0.08);
    this.playNote(1318.5, 0.26, 'sine', 0.22, 'sfx', 0.13);
  }

  public playSeeker(): void {
    this.playNote(587.33, 0.12, 'sine', 0.24, 'sfx', 0, 987.77);
    this.playNote(880.0, 0.16, 'triangle', 0.22, 'sfx', 0.07, 1318.5);
  }

  public playFever(): void {
    const fanfare = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5];
    fanfare.forEach((n, idx) =>
      this.playNote(n, 0.26, idx % 2 === 0 ? 'triangle' : 'sine', 0.28, 'sfx', idx * 0.055)
    );
  }

  public playBomb(): void {
    this.playNote(180, 0.24, 'sawtooth', 0.24, 'sfx', 0, 55);
    this.playNote(120, 0.28, 'triangle', 0.28, 'sfx', 0.03, 45);
  }

  public playBossHit(): void {
    this.playNote(290, 0.15, 'square', 0.14, 'sfx', 0, 130);
    this.playNote(587.33, 0.16, 'triangle', 0.22, 'sfx', 0.05);
  }

  public playChest(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => this.playNote(n, 0.22, 'triangle', 0.26, 'sfx', idx * 0.07));
  }

  public playVictory(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, idx) => this.playNote(n, 0.28, 'triangle', 0.28, 'sfx', idx * 0.085));
  }

  public playFail(): void {
    const notes = [392.0, 349.23, 311.13, 261.63];
    notes.forEach((n, idx) => this.playNote(n, 0.24, 'triangle', 0.22, 'sfx', idx * 0.11));
  }

  public playDialogueTick(): void {
    this.playNote(740, 0.025, 'sine', 0.08, 'sfx');
  }
}

export const soundEngine = new SoundEngine();
