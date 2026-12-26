import React, { useState, useEffect } from 'react';
import { Pause, Play, RotateCcw, Volume2, VolumeX, X } from 'lucide-react';
import {
  startCreditsMusic,
  stopCreditsMusic,
  fadeOutCreditsMusic,
  setCreditsMusicPaused,
  setCreditsMusicMuted,
} from '../utils/creditsMusic';
import { stopAnnouncement } from '../utils/stationAnnouncer';
import ChromaKeyVideo from './ChromaKeyVideo';

const CREDITS_BLOCKS = [
  {
    heading: 'DESIGN & DIRECTION',
    rows: [
      ['Concept & Idea', 'Krishnakanth'],
      ['UX / UI Design', 'Krishnakanth'],
      ['3D & Motion Design', 'Krishnakanth'],
      ['Visual Direction', 'Krishnakanth'],
      ['Quality Control', 'Krishnakanth'],
    ],
  },
  {
    heading: 'THE ROUTE',
    rows: [
      ['Station 00', 'Chennai Central (MAS)'],
      ['Station 01', 'Pilot Depot — About'],
      ['Station 02', 'Vertex FlowOps — Enterprise UX'],
      ['Station 03', 'Smart Chef — Culinary App'],
      ['Station 04', 'Digital Explorations — Motion & AI Lab'],
      ['Station 05', 'The Terminus — Contact'],
      ['Starring', 'Mini-Krishnakanth (Do Not Rotate)'],
      ['The Train', 'Chennai Suburban Express'],
    ],
  },
  {
    heading: 'WORKS ON BOARD',
    rows: [
      ['Enterprise UX + Prototype', 'Vertex FlowOps'],
      ['Mobile App + Live Prototype', 'Smart Chef'],
      ['Motion Reel', '2025 Design Showreel'],
      ['3D Product Animation', 'Shopify Landing Page'],
      ['UI Motion', 'Clyvera & Chat Concept'],
      ['Vertical Explainer (9:16)', 'Google Lens — After Effects'],
      ['Documentary Editing', '4-Reel Visual Grid'],
      ['AI Interactive Demos', 'Whisker & Hearth • Kova One'],
    ],
  },
  {
    heading: 'HOW THIS PORTFOLIO WAS ACTUALLY MADE',
    rows: [
      ['Design & Motion Tools', 'Figma, Blender, After Effects, Photoshop, Illustrator'],
      ['Clay Stations & Visual Assets', 'AI Image Generation + Custom Cutouts'],
      ['3D Scene & Interactive Build', 'Built with AI Co-Pilot (Google Antigravity)'],
      ['Station Voice Announcer', 'Google AI Studio — Gemini Voice'],
      ['Live Hosting', 'GitHub Pages'],
    ],
  },
  {
    heading: 'BEHIND THE SCENES',
    notes: [
      'Most portfolios are a list of links. This one started with a simple question: what if visiting my work felt like boarding a morning train out of Chennai Central?',
      'I designed the concept, art direction, and every case study — then teamed up with AI to bring the 3D track, sunlit clay stations, and interactive moments to life.',
      'Every floating clay station, hot air balloon, and sky prop was generated with AI image tools and carefully cut out so it sits naturally in the sky instead of looking pasted on.',
      'Even the tiny details got obsessed over: 6 custom station voice announcements made with Google AI Studio, a 3-note metro chime, and a subtle ticket-printer sound at every stop.',
    ],
  },
  {
    heading: 'SPECIAL THANKS',
    rows: [
      ['Inspiration', 'Chennai Central (MAS)'],
      ['Tireless Coding Assistant', 'AI (Never Complained Once)'],
      ['Fuel', 'Filter Coffee & Late Nights'],
      ['And You', 'For Riding All The Way To The End'],
    ],
  },
];

export default function EndCreditsModal({ isOpen, onClose, onReturnStart }) {
  const [paused, setPaused] = useState(false);
  const [finished, setFinished] = useState(false);
  const [muted, setMuted] = useState(false);
  const [characterDone, setCharacterDone] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setPaused(false);
    setFinished(false);
    setMuted(false);
    setCharacterDone(false);
    setCreditsMusicMuted(false);
    stopAnnouncement();
    startCreditsMusic();

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === ' ') {
        e.preventDefault();
        setPaused((p) => !p);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      stopCreditsMusic();
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    setCreditsMusicPaused(paused);
  }, [paused, isOpen]);

  // Start a 3.5s fade-out at 24.5s (as Thanks text rolls in) so music ends right at 28s
  useEffect(() => {
    if (!isOpen || finished || paused) return;
    const fadeTimer = setTimeout(() => {
      fadeOutCreditsMusic(3.5);
    }, 24500);
    return () => clearTimeout(fadeTimer);
  }, [isOpen, finished, paused]);

  const toggleMute = () => {
    setMuted((m) => {
      const next = !m;
      setCreditsMusicMuted(next);
      return next;
    });
  };

  if (!isOpen) return null;

  const isRolling = !paused && !finished;

  return (
    <div
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio Credits"
      className="fixed inset-0 z-50 bg-black text-[#F5F2EB] overflow-hidden flex flex-col select-none"
    >
      <style>{`
        @keyframes fastPortfolioCredits {
          0% { transform: translateY(92vh); }
          100% { transform: translateY(calc(-100% + 58vh)); }
        }
        .movie-credits-track {
          animation: fastPortfolioCredits 28s linear forwards;
          will-change: transform;
        }
        .movie-credits-track.rolling {
          text-shadow: 0 -1.5px 2.5px rgba(255, 255, 255, 0.22), 0 1.5px 2.5px rgba(255, 255, 255, 0.22);
        }
        .movie-credits-track.paused {
          animation-play-state: paused;
          text-shadow: none;
        }
      `}</style>

      {/* Top & Bottom Fade Masks */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-20 z-20"
        style={{ background: 'linear-gradient(to bottom, #000000 35%, transparent)' }}
      />
      <div
        className="pointer-events-none fixed inset-x-0 bottom-0 h-20 z-20"
        style={{ background: 'linear-gradient(to top, #000000 35%, transparent)' }}
      />

      {/* Minimal Corner Controls */}
      <div className="fixed top-4 right-5 z-30 flex items-center gap-2">
        <button
          onClick={toggleMute}
          className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white/85 hover:text-white px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest transition-colors"
          aria-label={muted ? 'Unmute credits music' : 'Mute credits music'}
        >
          {muted ? <VolumeX className="w-3 h-3" /> : <Volume2 className="w-3 h-3" />}
          <span>{muted ? 'Muted' : 'Music'}</span>
        </button>
        {!finished && (
          <button
            onClick={() => setPaused((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white/85 hover:text-white px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest transition-colors"
          >
            {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
            <span>{paused ? 'Resume' : 'Pause'}</span>
          </button>
        )}
        <button
          onClick={onClose}
          className="inline-flex items-center gap-1 rounded-full bg-white/10 hover:bg-white/20 text-white/85 hover:text-white px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest transition-colors"
        >
          <span>Exit</span>
          <X className="w-3 h-3" />
        </button>
      </div>

      {/* Left-Middle Rotoscoped 3D Character Animation (plays once from the start, scaled up & HD) */}
      {!characterDone && (
        <div className="hidden md:block fixed left-2 lg:left-6 top-1/2 -translate-y-1/2 z-10 w-80 lg:w-[440px] xl:w-[500px] pointer-events-none">
          <ChromaKeyVideo
            src="./assets/motion/end-credits-character.mp4"
            paused={paused}
            loop={false}
            onEnded={() => setCharacterDone(true)}
          />
        </div>
      )}

      {/* Fast 2-Column Credits Roll (self-start ensures true full height so it never stops midway) */}
      <div className="flex-1 relative overflow-hidden flex items-start justify-center px-5">
        <div
          onAnimationEnd={() => {
            setFinished(true);
            stopCreditsMusic();
          }}
          className={`movie-credits-track ${paused ? 'paused' : ''} ${isRolling ? 'rolling' : ''} self-start w-full max-w-2xl pb-16 space-y-14`}
        >
          {/* Opening Header */}
          <div className="text-center space-y-2 pt-4">
            <p className="font-mono text-xs uppercase tracking-[0.35em] text-[#F2BE49]">
              END OF THE LINE • CREDITS
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-[0.14em] text-white">
              KRISHNAKANTH PORTFOLIO
            </h2>
          </div>

          {/* 2-Column Credits Blocks */}
          {CREDITS_BLOCKS.map((block) => (
            <div key={block.heading} className="space-y-4">
              <h3 className="text-center font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.28em] text-[#F2BE49]">
                {block.heading}
              </h3>

              {block.rows && (
                <div className="space-y-2">
                  {block.rows.map(([role, name], i) => (
                    <div
                      key={`${role}-${i}`}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-6 items-baseline text-center sm:text-left"
                    >
                      <span className="sm:text-right font-mono text-xs uppercase tracking-[0.14em] text-white/75">
                        {role}
                      </span>
                      <span className="text-sm sm:text-base font-medium tracking-wide text-white">
                        {name}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {block.notes && (
                <div className="max-w-xl mx-auto space-y-5 text-center">
                  {block.notes.map((note, idx) => (
                    <p
                      key={idx}
                      className="text-sm sm:text-base leading-relaxed text-white/90 font-normal"
                    >
                      {note}
                    </p>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Final Sign-Off — lands cleanly in the center of the screen */}
          <div className="pt-14 pb-6 text-center space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-white/65">
              THANKS FOR RIDING ALONG.
            </p>
            <p className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-[0.22em] text-white">
              END OF THE LINE
            </p>
            <div className="pt-2">
              <button
                onClick={() => {
                  onClose();
                  onReturnStart();
                }}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 hover:border-white/70 text-white/90 hover:text-white px-5 py-2 font-mono text-[11px] uppercase tracking-widest transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Ride Again from MAS</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
