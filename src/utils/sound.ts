class SoundFX {
  private ctx: AudioContext | null = null;
  public muted = false;

  private getCtx(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(freq: number, duration: number, type: OscillatorType = 'sine', gainVal = 0.08, delay = 0) {
    const ctx = this.getCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  playCorrect(combo: number) {
    const base = 440 + Math.min(combo, 10) * 35;
    this.playTone(base, 0.12, 'triangle', 0.09, 0);
    this.playTone(base * 1.25, 0.14, 'triangle', 0.07, 0.05);
  }

  playFever() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.playTone(f, 0.18, 'triangle', 0.08, i * 0.055);
    });
  }

  playWrong() {
    this.playTone(185, 0.18, 'sawtooth', 0.06, 0);
    this.playTone(145, 0.22, 'sawtooth', 0.05, 0.07);
  }

  playRoundEnd() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.playTone(f, 0.24, 'sine', 0.08, i * 0.09);
    });
  }

  playPurchase() {
    this.playTone(660, 0.1, 'sine', 0.08, 0);
    this.playTone(880, 0.16, 'sine', 0.09, 0.06);
  }
}

export const soundFX = new SoundFX();
