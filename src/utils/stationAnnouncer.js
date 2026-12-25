// Warm 3-note Metro/Railway PA Chime (Web Audio API) + Voice Announcement (Web Speech API)

let audioCtx = null;

function getAudioContext() {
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
  const notes = [659.25, 830.61, 987.77]; // E5, G#5, B5 warm major triad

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

const STATION_ANNOUNCEMENTS = {
  mas: "Departing Chennai Central! Welcome aboard Krishnakanth's portfolio. Scroll down slowly to depart.",
  depot: 'Now arriving at Pilot Depot! Have an overview of what I can do.',
  vertex: 'Now arriving at Vertex! Unifying enterprise workflows into one calm hub. Check out the case study!',
  'smart-chef': 'Now arriving at Smart Chef! Cooking made effortless with an AI companion. Check out the case study!',
  showreel: 'Now arriving at Digital Explorations! Explore 3D, motion, and interactive AI works!',
  terminus: "Final stop, The Terminus! Thanks for riding along. Let's build something great!",
};

function pickNaturalFemaleVoice() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  if (!voices.length) return null;

  const englishVoices = voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith('en'));

  // 1. First priority: Cloud / Neural / Natural female voices (most human-sounding)
  const neuralMatch = englishVoices.find((v) => {
    const n = v.name.toLowerCase();
    return (
      (n.includes('natural') || n.includes('neural') || n.includes('online')) &&
      (n.includes('aria') || n.includes('jenny') || n.includes('neerja') || n.includes('sonia') || n.includes('libby') || n.includes('ava') || n.includes('emma'))
    );
  });
  if (neuralMatch) return neuralMatch;

  // 2. Second priority: Google's high-quality female voices in Chrome & Apple's Samantha
  const preferredNames = [
    'google uk english female',
    'google us english',
    'samantha',
    'aria',
    'jenny',
    'neerja',
    'sonia',
    'karen',
    'moira',
    'victoria',
    'zira',
    'female',
  ];

  for (const name of preferredNames) {
    const match = englishVoices.find((v) => v.name.toLowerCase().includes(name));
    if (match) return match;
  }

  return englishVoices[0] || voices[0];
}

// Pre-warm voice list in Chrome/Edge (voices load asynchronously)
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices();
  };
}

let pendingSpeechTimer = null;
let ticketAudio = typeof window !== 'undefined' ? new Audio('./assets/audio/ticket-print.mp3') : null;
if (ticketAudio) {
  ticketAudio.preload = 'auto';
}
let ticketStartTimer = null;
let ticketStopTimer = null;

/**
 * Synthesizes a whisper-soft, subtle thermal paper-slide sound (zero harsh clicks)
 * synced to the right-side ticket printing animation.
 */
export function playTicketPrintSound(delayMs = 550) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const t0 = ctx.currentTime + delayMs / 1000;
  const dur = 0.52;

  // Soft high-passed paper-slide whisper
  const bufferSize = Math.floor(ctx.sampleRate * dur);
  const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const output = noiseBuffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    // Gentle 9-step paper-feed envelope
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
  gain.gain.linearRampToValueAtTime(0.075, t0 + 0.05);
  gain.gain.setValueAtTime(0.075, t0 + dur - 0.08);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  noise.start(t0);
  noise.stop(t0 + dur);
}

export function announceStation(stationId) {
  stopAnnouncement();
  playStationChime();
  playTicketPrintSound(550);

  const text = STATION_ANNOUNCEMENTS[stationId];
  if (!text || typeof window === 'undefined' || !('speechSynthesis' in window)) return;

  try {
    pendingSpeechTimer = setTimeout(() => {
      pendingSpeechTimer = null;
      const utterance = new SpeechSynthesisUtterance(text);
      const femaleVoice = pickNaturalFemaleVoice();
      if (femaleVoice) utterance.voice = femaleVoice;
      utterance.lang = femaleVoice?.lang || 'en-GB';
      utterance.rate = 1.1; // Crisp, confident, bold announcement pace
      utterance.pitch = 1.0;
      utterance.volume = 1.0;
      window.speechSynthesis.speak(utterance);
    }, 420); // Speak right after the warm 3-note metro chime
  } catch {
    // Ignore speech synthesis errors on restricted browsers
  }
}

export function stopAnnouncement() {
  if (pendingSpeechTimer) {
    clearTimeout(pendingSpeechTimer);
    pendingSpeechTimer = null;
  }
  if (ticketStartTimer) {
    clearTimeout(ticketStartTimer);
    ticketStartTimer = null;
  }
  if (ticketStopTimer) {
    clearTimeout(ticketStopTimer);
    ticketStopTimer = null;
  }
  if (ticketAudio) {
    ticketAudio.pause();
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
