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

export function announceStation(stationId) {
  stopAnnouncement();
  playStationChime();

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
    }, 360); // speak crisply right after the 3-note chime
  } catch {
    // Ignore speech synthesis errors on restricted browsers
  }
}

export function stopAnnouncement() {
  if (pendingSpeechTimer) {
    clearTimeout(pendingSpeechTimer);
    pendingSpeechTimer = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
