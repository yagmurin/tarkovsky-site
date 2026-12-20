export const RAIN_TARGET_GAIN = 0.16;
export const RAIN_FADE_IN_SECONDS = 1.4;
export const RAIN_FADE_OUT_SECONDS = 1.2;

/**
 * Generates a warm, pink-tilted noise array with crossfaded endpoints
 * so looping produces zero audible clicks or seams.
 */
export function generateSeamlessRainSamples(
  length: number,
  seed = 1979,
): Float32Array {
  const output = new Float32Array(length);
  if (length <= 0) {
    return output;
  }

  // Deterministic LCG for reproducible, smooth noise
  let state = seed >>> 0;
  const nextRandom = () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return (state / 0xffffffff) * 2 - 1;
  };

  // Paul Kellet pink-noise approximation blended with gentle low-end warmth
  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  let b3 = 0;
  let b4 = 0;
  let b5 = 0;
  let b6 = 0;
  let brown = 0;

  // Warm up filter state to avoid startup transient
  for (let i = 0; i < 256; i++) {
    const white = nextRandom();
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.969 * b2 + white * 0.153852;
    brown = (brown + 0.02 * white) / 1.02;
  }

  for (let i = 0; i < length; i++) {
    const white = nextRandom();
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.969 * b2 + white * 0.153852;
    b3 = 0.8665 * b3 + white * 0.3104856;
    b4 = 0.55 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.016898;
    const pink = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.055;
    b6 = white * 0.115926;

    brown = (brown + 0.018 * white) / 1.018;
    const blended = pink * 0.72 + brown * 0.38;
    output[i] = Math.max(-1, Math.min(1, blended));
  }

  // Smoothly crossfade tail into head so loop wrap is seamless
  const fadeSamples = Math.min(Math.floor(length * 0.06), 4096);
  for (let i = 0; i < fadeSamples; i++) {
    const t = i / fadeSamples;
    const tailIdx = length - fadeSamples + i;
    output[i] = output[i] * t + output[tailIdx] * (1 - t);
    output[tailIdx] = output[tailIdx] * (1 - t) + output[i] * t;
  }

  return output;
}

export class RainAudioController {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private dropletBus: GainNode | null = null;
  private dropletTimer: number | null = null;
  private suspendTimer: number | null = null;
  private playing = false;

  private ensureGraph(): AudioContext | null {
    if (this.ctx) {
      return this.ctx;
    }

    const AudioCtx =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;

    if (!AudioCtx) {
      return null;
    }

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.connect(ctx.destination);

    // Layer 1: Warm steady rain bed (4s seamless stereo loop)
    const bedLength = Math.floor(ctx.sampleRate * 4.0);
    const bedBuffer = ctx.createBuffer(2, bedLength, ctx.sampleRate);
    bedBuffer.getChannelData(0).set(generateSeamlessRainSamples(bedLength, 1972));
    bedBuffer.getChannelData(1).set(generateSeamlessRainSamples(bedLength, 1979));

    const bedSource = ctx.createBufferSource();
    bedSource.buffer = bedBuffer;
    bedSource.loop = true;

    const bedHighpass = ctx.createBiquadFilter();
    bedHighpass.type = 'highpass';
    bedHighpass.frequency.value = 150;
    bedHighpass.Q.value = 0.5;

    const bedLowpass = ctx.createBiquadFilter();
    bedLowpass.type = 'lowpass';
    bedLowpass.frequency.value = 1050;
    bedLowpass.Q.value = 0.55;

    // Gentle breeze modulation on lowpass cutoff so rain breathes organically
    const lfo = ctx.createOscillator();
    const lfoDepth = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.value = 0.085;
    lfoDepth.gain.value = 180;
    lfo.connect(lfoDepth);
    lfoDepth.connect(bedLowpass.frequency);

    const bedGain = ctx.createGain();
    bedGain.gain.value = 0.85;

    bedSource.connect(bedHighpass);
    bedHighpass.connect(bedLowpass);
    bedLowpass.connect(bedGain);
    bedGain.connect(masterGain);

    // Layer 2: Soft drizzle texture on leaves/glass (3.7s loop to avoid phase lock)
    const drizzleLength = Math.floor(ctx.sampleRate * 3.7);
    const drizzleBuffer = ctx.createBuffer(2, drizzleLength, ctx.sampleRate);
    drizzleBuffer
      .getChannelData(0)
      .set(generateSeamlessRainSamples(drizzleLength, 1983));
    drizzleBuffer
      .getChannelData(1)
      .set(generateSeamlessRainSamples(drizzleLength, 1986));

    const drizzleSource = ctx.createBufferSource();
    drizzleSource.buffer = drizzleBuffer;
    drizzleSource.loop = true;

    const drizzleBandpass = ctx.createBiquadFilter();
    drizzleBandpass.type = 'bandpass';
    drizzleBandpass.frequency.value = 2100;
    drizzleBandpass.Q.value = 0.85;

    const drizzleGain = ctx.createGain();
    drizzleGain.gain.value = 0.16;

    drizzleSource.connect(drizzleBandpass);
    drizzleBandpass.connect(drizzleGain);
    drizzleGain.connect(masterGain);

    // Layer 3: Subtle bus for gentle isolated water droplets
    const dropletBus = ctx.createGain();
    dropletBus.gain.value = 0.35;
    dropletBus.connect(masterGain);

    bedSource.start();
    drizzleSource.start();
    lfo.start();

    this.ctx = ctx;
    this.masterGain = masterGain;
    this.dropletBus = dropletBus;
    return ctx;
  }

  private scheduleNextDroplet() {
    if (!this.playing || !this.ctx || !this.dropletBus) {
      return;
    }

    const delayMs = 650 + Math.random() * 1750;
    this.dropletTimer = window.setTimeout(() => {
      this.playSoftDroplet();
      this.scheduleNextDroplet();
    }, delayMs);
  }

  private playSoftDroplet() {
    if (!this.playing || !this.ctx || !this.dropletBus) {
      return;
    }

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    const panner =
      typeof this.ctx.createStereoPanner === 'function'
        ? this.ctx.createStereoPanner()
        : null;

    const startFreq = 520 + Math.random() * 440;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(startFreq * 1.38, now + 0.045);

    const peak = 0.028 + Math.random() * 0.025;
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peak, now + 0.006);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);

    osc.connect(env);
    if (panner) {
      panner.pan.setValueAtTime((Math.random() - 0.5) * 1.4, now);
      env.connect(panner);
      panner.connect(this.dropletBus);
    } else {
      env.connect(this.dropletBus);
    }

    osc.start(now);
    osc.stop(now + 0.1);
  }

  private clearTimers() {
    if (this.dropletTimer !== null) {
      window.clearTimeout(this.dropletTimer);
      this.dropletTimer = null;
    }
    if (this.suspendTimer !== null) {
      window.clearTimeout(this.suspendTimer);
      this.suspendTimer = null;
    }
  }

  public async start(): Promise<boolean> {
    this.clearTimers();
    const ctx = this.ensureGraph();
    if (!ctx || !this.masterGain) {
      return false;
    }

    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        return false;
      }
    }

    this.playing = true;
    const now = ctx.currentTime;
    const currentGain = Math.max(0.0001, this.masterGain.gain.value);
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(currentGain, now);
    this.masterGain.gain.linearRampToValueAtTime(
      RAIN_TARGET_GAIN,
      now + RAIN_FADE_IN_SECONDS,
    );

    this.scheduleNextDroplet();
    return true;
  }

  public stop(): void {
    this.playing = false;
    if (this.dropletTimer !== null) {
      window.clearTimeout(this.dropletTimer);
      this.dropletTimer = null;
    }
    if (this.suspendTimer !== null) {
      window.clearTimeout(this.suspendTimer);
      this.suspendTimer = null;
    }

    if (!this.ctx || !this.masterGain) {
      return;
    }

    const now = this.ctx.currentTime;
    const currentGain = Math.max(0.0001, this.masterGain.gain.value);
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(currentGain, now);
    this.masterGain.gain.linearRampToValueAtTime(
      0.0001,
      now + RAIN_FADE_OUT_SECONDS,
    );

    const ctxRef = this.ctx;
    this.suspendTimer = window.setTimeout(() => {
      if (!this.playing && ctxRef.state === 'running') {
        void ctxRef.suspend();
      }
      this.suspendTimer = null;
    }, Math.ceil((RAIN_FADE_OUT_SECONDS + 0.15) * 1000));
  }

  public dispose(): void {
    this.playing = false;
    this.clearTimers();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.masterGain = null;
      this.dropletBus = null;
    }
  }
}
