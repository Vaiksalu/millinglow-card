// Procedural Web Audio API nocturnal soundscape:
// Soft modulated night breeze + sparse crystalline night chimes.
// Starts strictly on explicit user gesture.

const NIGHT_SCALE_HZ = [
  587.33, // D5
  659.25, // E5
  783.99, // G5
  880.0, // A5
  1046.5, // C6
  1174.66, // D6
  1318.51, // E6
];

export class NightSoundscape {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private windSource: AudioBufferSourceNode | null = null;
  private lfoOsc: OscillatorNode | null = null;
  private chimeTimer: number | null = null;
  private running = false;

  public start(): void {
    if (this.running) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    this.ctx = ctx;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.42, ctx.currentTime + 1.1);
    master.connect(ctx.destination);
    this.masterGain = master;

    // Generate 5-second stereo pink-ish noise buffer for soft wind
    const sampleRate = ctx.sampleRate;
    const length = sampleRate * 5;
    const buffer = ctx.createBuffer(2, length, sampleRate);

    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch);
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      let b3 = 0;
      let b4 = 0;
      let b5 = 0;
      let b6 = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.969 * b2 + white * 0.153852;
        b3 = 0.8665 * b3 + white * 0.3104856;
        b4 = 0.55 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.016898;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.045;
        b6 = white * 0.115926;
      }
    }

    const wind = ctx.createBufferSource();
    wind.buffer = buffer;
    wind.loop = true;

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(340, ctx.currentTime);
    lowpass.Q.setValueAtTime(1.1, ctx.currentTime);

    const windGain = ctx.createGain();
    windGain.gain.setValueAtTime(0.48, ctx.currentTime);

    // Slow organic wind swell LFO
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.085, ctx.currentTime);
    const lfoGain = ctx.createGain();
    lfoGain.gain.setValueAtTime(140, ctx.currentTime);
    lfo.connect(lfoGain);
    lfoGain.connect(lowpass.frequency);

    wind.connect(lowpass);
    lowpass.connect(windGain);
    windGain.connect(master);

    wind.start();
    lfo.start();
    this.windSource = wind;
    this.lfoOsc = lfo;
    this.running = true;

    // Play a soft initial chime shortly after activation, then sparse intervals
    this.scheduleNextChime(900);
  }

  private scheduleNextChime(delayMs?: number): void {
    if (!this.running) return;
    const wait = delayMs ?? 3200 + Math.random() * 4400;
    this.chimeTimer = window.setTimeout(() => {
      if (!this.running) return;
      this.playSoftChime();
      this.scheduleNextChime();
    }, wait);
  }

  private playSoftChime(): void {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!ctx || !master || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    const freq =
      NIGHT_SCALE_HZ[Math.floor(Math.random() * NIGHT_SCALE_HZ.length)];

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    const harmonic = ctx.createOscillator();
    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.08, now);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.11, now + 0.14);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 4.2);

    const panner =
      typeof ctx.createStereoPanner === 'function'
        ? ctx.createStereoPanner()
        : null;
    if (panner) {
      panner.pan.setValueAtTime((Math.random() - 0.5) * 1.1, now);
    }

    osc.connect(env);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(env);

    if (panner) {
      env.connect(panner);
      panner.connect(master);
    } else {
      env.connect(master);
    }

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 4.4);
    harmonic.stop(now + 4.4);
  }

  public stop(): void {
    if (!this.running) return;
    this.running = false;
    if (this.chimeTimer !== null) {
      window.clearTimeout(this.chimeTimer);
      this.chimeTimer = null;
    }

    const ctx = this.ctx;
    const master = this.masterGain;
    const wind = this.windSource;
    const lfo = this.lfoOsc;

    this.ctx = null;
    this.masterGain = null;
    this.windSource = null;
    this.lfoOsc = null;

    if (ctx && master) {
      const now = ctx.currentTime;
      try {
        master.gain.cancelScheduledValues(now);
        master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now);
        master.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      } catch {
        // Ignore if context is already closing
      }
      window.setTimeout(() => {
        try {
          wind?.stop();
          lfo?.stop();
          ctx.close();
        } catch {
          // Ignore teardown errors
        }
      }, 520);
    }
  }
}
