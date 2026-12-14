// Ultra-subtle tactile Web Audio synthesizer for paper flips & wooden shelf slides.
// Zero external audio files needed; fails silently if AudioContext is unavailable.

let ctx: AudioContext | null = null;
let enabled = true;

function getContext(): AudioContext | null {
  if (!enabled || typeof window === 'undefined') return null;
  if (!ctx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    ctx = new AudioCtx();
  }
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

export function setSoundEnabled(value: boolean): void {
  enabled = value;
}

export function isSoundEnabled(): boolean {
  return enabled;
}

/** Delicate cloth-on-wood slide when hovering/selecting a book on the shelf */
export function playBookSlide(): void {
  const audio = getContext();
  if (!audio) return;
  try {
    const now = audio.currentTime;
    const duration = 0.065;
    const bufferSize = Math.floor(audio.sampleRate * duration);
    const buffer = audio.createBuffer(1, bufferSize, audio.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const env = Math.sin((i / bufferSize) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env * 0.18;
    }

    const noise = audio.createBufferSource();
    noise.buffer = buffer;

    const filter = audio.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(950, now);
    filter.Q.setValueAtTime(1.4, now);

    const gain = audio.createGain();
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(audio.destination);
    noise.start(now);
  } catch {
    // ignore audio restrictions
  }
}

/** Warm hardcover thump + soft paper open when opening a book onto the desk */
export function playBookOpen(): void {
  const audio = getContext();
  if (!audio) return;
  try {
    const now = audio.currentTime;

    // Low warm thump
    const osc = audio.createOscillator();
    const oscGain = audio.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(130, now);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.11);
    oscGain.gain.setValueAtTime(0.11, now);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    osc.connect(oscGain);
    oscGain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + 0.13);

    // Soft paper sweep
    playPageFlip(0.04);
  } catch {
    // ignore
  }
}

/** Crisp delicate paper rustle when turning a spread */
export function playPageFlip(delaySec = 0): void {
  const audio = getContext();
  if (!audio) return;
  try {
    const now = audio.currentTime + delaySec;
    const duration = 0.16;
    const bufferSize = Math.floor(audio.sampleRate * duration);
    const buffer = audio.createBuffer(1, bufferSize, audio.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const t = i / bufferSize;
      const env = Math.pow(Math.sin(t * Math.PI), 0.7);
      data[i] = (Math.random() * 2 - 1) * env * 0.25;
    }

    const noise = audio.createBufferSource();
    noise.buffer = buffer;

    const filter = audio.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1700, now);
    filter.frequency.exponentialRampToValueAtTime(3400, now + duration);
    filter.Q.setValueAtTime(0.9, now);

    const gain = audio.createGain();
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(audio.destination);
    noise.start(now);
  } catch {
    // ignore
  }
}
