// Warm 3-note Metro/Railway PA Chime + Studio-Quality Gemini TTS Station Voices + Subtle Ticket Paper-Slide

let audioCtx = null;

export function getAudioContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

/**
 * Plays a gentle, warm 3-note metro station chime (E5 -> G#5 -> B5)
 */
export function playStationChime() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const notes = [659.25, 830.61, 987.77];

  notes.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now + idx * 0.16);

    gain.gain.setValueAtTime(0.0001, now + idx * 0.16);
    gain.gain.exponentialRampToValueAtTime(0.11, now + idx * 0.16 + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.16 + 0.65);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now + idx * 0.16);
    osc.stop(now + idx * 0.16 + 0.7);
  });
}

/**
 * Synthesizes a subtle, speaker-friendly thermal paper-slide sound synced to the ticket print.
 */
export function playTicketPrintSound(delayMs = 550) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const t0 = ctx.currentTime + delayMs / 1000;
  const dur = 0.52;

  const bufferSize = Math.floor(ctx.sampleRate * dur);
  const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const output = noiseBuffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    const progress = i / bufferSize;
    const stepPulse = 0.65 + 0.35 * Math.sin(progress * Math.PI * 18);
    output[i] = (Math.random() * 2 - 1) * stepPulse;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(2400, t0);
  filter.Q.setValueAtTime(1.2, t0);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.linearRampToValueAtTime(0.18, t0 + 0.05);
  gain.gain.setValueAtTime(0.18, t0 + dur - 0.08);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  noise.start(t0);
  noise.stop(t0 + dur);
}

const BUFFER_CACHE = {};
let activeVoiceSource = null;
let pendingSpeechTimer = null;

async function loadStationBuffer(stationId) {
  const ctx = getAudioContext();
  if (!ctx) return null;
  if (BUFFER_CACHE[stationId]) return BUFFER_CACHE[stationId];

  try {
    const res = await fetch(`./assets/audio/${stationId}.wav`);
    if (!res.ok) return null;
    const arrayBuf = await res.arrayBuffer();
    const audioBuf = await ctx.decodeAudioData(arrayBuf);
    BUFFER_CACHE[stationId] = audioBuf;
    return audioBuf;
  } catch {
    return null;
  }
}

export function announceStation(stationId) {
  stopAnnouncement();
  playStationChime();
  playTicketPrintSound(550);

  const ctx = getAudioContext();
  if (!ctx) return;

  pendingSpeechTimer = setTimeout(async () => {
    pendingSpeechTimer = null;
    const buffer = await loadStationBuffer(stationId);
    if (!buffer) return;
    try {
      if (ctx.state === 'suspended') await ctx.resume();
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      const gain = ctx.createGain();
      gain.gain.value = 1.0;
      source.connect(gain);
      gain.connect(ctx.destination);
      activeVoiceSource = source;
      source.start(0);
    } catch {
      // Ignore playback errors
    }
  }, 420); // Speak right after the warm 3-note metro chime
}

export function stopAnnouncement() {
  if (pendingSpeechTimer) {
    clearTimeout(pendingSpeechTimer);
    pendingSpeechTimer = null;
  }
  if (activeVoiceSource) {
    try {
      activeVoiceSource.stop();
    } catch {
      // ignore if already stopped
    }
    activeVoiceSource = null;
  }
}
