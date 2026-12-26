// Plays the real end-credits MP3 soundtrack through the shared unlocked AudioContext
import { getAudioContext } from './stationAnnouncer';

const CREDITS_AUDIO_URL = './assets/audio/end-credits.mp3';

let cachedBuffer = null;
let loadPromise = null;
let currentSource = null;
let masterGain = null;
let isPlaying = false;
let isMuted = false;

function ensureMaster(audioCtx) {
  if (!masterGain || masterGain.context !== audioCtx) {
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.85;
    masterGain.connect(audioCtx.destination);
  }
  return masterGain;
}

async function loadCreditsBuffer(audioCtx) {
  if (cachedBuffer) return cachedBuffer;
  if (!loadPromise) {
    loadPromise = fetch(CREDITS_AUDIO_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.arrayBuffer();
      })
      .then((arr) => audioCtx.decodeAudioData(arr))
      .then((buf) => {
        cachedBuffer = buf;
        return buf;
      })
      .catch((err) => {
        loadPromise = null;
        throw err;
      });
  }
  return loadPromise;
}

export function preloadCreditsMusic() {
  const audioCtx = getAudioContext();
  if (!audioCtx) return;
  loadCreditsBuffer(audioCtx).catch(() => {});
}

export function startCreditsMusic() {
  stopCreditsMusic();
  const audioCtx = getAudioContext();
  if (!audioCtx) return;

  isPlaying = true;
  const dest = ensureMaster(audioCtx);

  loadCreditsBuffer(audioCtx)
    .then((buffer) => {
      if (!isPlaying) return;
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }

      const source = audioCtx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;
      source.connect(dest);

      const now = audioCtx.currentTime;
      const targetVol = isMuted ? 0.0001 : 0.85;
      dest.gain.cancelScheduledValues(now);
      dest.gain.setValueAtTime(0.0001, now);
      dest.gain.linearRampToValueAtTime(targetVol, now + 0.25);

      currentSource = source;
      source.start(0);
    })
    .catch((err) => {
      console.warn('Could not play end credits music:', err);
    });
}

export function setCreditsMusicMuted(muted) {
  isMuted = muted;
  const audioCtx = getAudioContext();
  if (!audioCtx || !masterGain) return;
  const now = audioCtx.currentTime;
  masterGain.gain.cancelScheduledValues(now);
  masterGain.gain.setTargetAtTime(muted ? 0.0001 : 0.85, now, 0.1);
}

export function setCreditsMusicPaused(paused) {
  const audioCtx = getAudioContext();
  if (!audioCtx || !masterGain) return;
  const now = audioCtx.currentTime;
  masterGain.gain.cancelScheduledValues(now);
  masterGain.gain.setTargetAtTime(paused || isMuted ? 0.0001 : 0.85, now, 0.1);
}

export function fadeOutCreditsMusic(durationSec = 3.5) {
  const audioCtx = getAudioContext();
  if (!audioCtx || !masterGain || !isPlaying) return;
  const now = audioCtx.currentTime;
  masterGain.gain.cancelScheduledValues(now);
  masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
  masterGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  const srcToStop = currentSource;
  setTimeout(() => {
    if (currentSource === srcToStop) {
      stopCreditsMusic();
    }
  }, Math.round((durationSec + 0.1) * 1000));
}

export function stopCreditsMusic() {
  isPlaying = false;
  if (currentSource) {
    try {
      currentSource.stop();
    } catch {
      // ignore already stopped
    }
    currentSource = null;
  }
}
