class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  boot() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  play(freq, type = 'sine', duration = 0.055, gainValue = 0.025) {
    if (!this.enabled) return;
    this.boot();
    if (!this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      gain.gain.setValueAtTime(gainValue, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (_) {}
  }

  blip() {
    this.play(880, 'sine', 0.03, 0.015);
  }

  confirm() {
    this.play(1280, 'triangle', 0.075, 0.032);
  }

  morph() {
    this.play(520, 'sine', 0.14, 0.035);
  }

  flip() {
    this.play(740, 'triangle', 0.09, 0.028);
  }
}

export const soundEngine = new SoundEngine();
