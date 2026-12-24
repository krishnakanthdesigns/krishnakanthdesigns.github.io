import React, { useEffect, useRef, useState, useCallback } from 'react';
import { useProgress } from '@react-three/drei';
import { Volume2, VolumeX } from 'lucide-react';
import Lenis from 'lenis';
import { announceStation, stopAnnouncement } from './utils/stationAnnouncer.js';
import Experience from './scene/Experience.jsx';
import TicketCard from './components/TicketCard.jsx';
import RouteBar from './components/RouteBar.jsx';
import ShowreelModal from './components/ShowreelModal.jsx';
import ClassicView from './components/ClassicView.jsx';
import VertexCaseStudy from './components/VertexCaseStudy.jsx';
import SmartChefCaseStudy from './components/SmartChefCaseStudy.jsx';
import { PORTFOLIO_DATA } from './data/portfolioData.js';

function getActiveStationIndex(progress) {
  const { stations } = PORTFOLIO_DATA;
  for (let i = stations.length - 1; i >= 0; i--) {
    if (progress >= stations[i].zone[0]) {
      return i;
    }
  }
  return 0;
}

export default function App() {
  const { active: assetsLoading, progress: loadProgress } = useProgress();
  const [isLoading, setIsLoading] = useState(true);
  const [readyToBoard, setReadyToBoard] = useState(false);
  const [ticketReady, setTicketReady] = useState(false);
  const [classicMode, setClassicMode] = useState(false);
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [activeCaseStudy, setActiveCaseStudy] = useState(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [activeStationIdx, setActiveStationIdx] = useState(0);
  const lastAnnouncedRef = useRef(null);
  const [uiProgress, setUiProgress] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);

  // Mutable ref read at 60 FPS inside R3F's useFrame (zero React re-render lag)
  const scrollProgressRef = useRef(0);
  const lenisRef = useRef(null);
  const scrollStopTimerRef = useRef(null);

  // Always start at Chennai Central (top of page) on every fresh load / refresh
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
    scrollProgressRef.current = 0;
    setUiProgress(0);
    setActiveStationIdx(0);
  }, []);

  // Show "Board the Train" button as soon as opening assets are ready (950ms max cap)
  useEffect(() => {
    if (!assetsLoading && loadProgress >= 99) {
      const t = setTimeout(() => setReadyToBoard(true), 150);
      return () => clearTimeout(t);
    }
  }, [assetsLoading, loadProgress]);

  useEffect(() => {
    const safetyTimer = setTimeout(() => setReadyToBoard(true), 950);
    return () => clearTimeout(safetyTimer);
  }, []);

  const handleBoardTrain = (withSound = true) => {
    setSoundEnabled(withSound);
    setIsLoading(false);
    setTimeout(() => setTicketReady(true), 450);
    if (withSound) {
      lastAnnouncedRef.current = 'mas';
      announceStation('mas');
    } else {
      stopAnnouncement();
    }
  };

  // Initialize Lenis smooth scroll when in 3D mode
  useEffect(() => {
    if (classicMode) return;

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    let rafId;
    let lastUiUpdate = 0;
    let lastReportedP = -1;

    function raf(time) {
      lenis.raf(time);
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const p = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      scrollProgressRef.current = p;

      // Update lightweight UI state only when progress meaningfully changes (~15Hz max)
      if (time - lastUiUpdate > 65 && Math.abs(p - lastReportedP) > 0.003) {
        lastUiUpdate = time;
        lastReportedP = p;
        setUiProgress(p);
        const nextIdx = getActiveStationIndex(p);
        setActiveStationIdx((prev) => (prev !== nextIdx ? nextIdx : prev));
      }

      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      if (scrollStopTimerRef.current) clearTimeout(scrollStopTimerRef.current);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [classicMode]);

  // Pause Lenis scroll when a full-screen case study or modal is open
  useEffect(() => {
    if (!lenisRef.current) return;
    if (activeCaseStudy || showreelOpen) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [activeCaseStudy, showreelOpen]);

  const scrollToProgress = useCallback((targetProgress) => {
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const targetY = targetProgress * maxScroll;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY, { duration: 1.35 });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  }, []);

  if (classicMode) {
    return <ClassicView onReturnTo3D={() => setClassicMode(false)} />;
  }

  const activeStation = PORTFOLIO_DATA.stations[activeStationIdx];
  const inStationZone =
    uiProgress >= activeStation.zone[0] &&
    uiProgress <= activeStation.zone[1];

  // Play warm metro chime + voice announcement when arriving at a new station (when Audio Guide is on)
  useEffect(() => {
    if (isLoading || !soundEnabled || activeCaseStudy || showreelOpen) return;
    if (inStationZone && lastAnnouncedRef.current !== activeStation.id) {
      lastAnnouncedRef.current = activeStation.id;
      announceStation(activeStation.id);
    }
  }, [isLoading, soundEnabled, inStationZone, activeStation.id, activeCaseStudy, showreelOpen]);

  const handleToggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (!next) {
        stopAnnouncement();
        lastAnnouncedRef.current = null;
      }
      return next;
    });
  };

  return (
    <div className="relative w-full">
      {/* Minimal Cream Preloader with Tiny Animated Train Progress Bar */}
      <div
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FFF6E5] transition-opacity duration-700 ${
          isLoading ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <p className="font-mono text-[11px] font-bold tracking-[0.22em] text-[#B84A39] uppercase mb-2">
          DEPARTING CHENNAI CENTRAL (MAS)
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight uppercase text-[#2B2927]">
          KRISHNAKANTH
        </h1>
        {!readyToBoard ? (
          <>
            <div className="mt-6 w-60 h-2.5 rounded-full bg-[#8C6249]/20 overflow-hidden relative">
              <div
                className="h-full rounded-full bg-[#B84A39] transition-all duration-300 ease-out"
                style={{ width: `${Math.max(12, Math.round(loadProgress))}%` }}
              />
            </div>
            <p className="mt-3 font-mono text-[11px] font-bold tracking-[0.18em] text-[#8C6249] uppercase">
              LOADING 3D WORLD • {Math.round(loadProgress)}%
            </p>
          </>
        ) : (
          <div className="mt-7 flex flex-col items-center gap-3">
            <button
              onClick={() => handleBoardTrain(true)}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#F6C343] hover:bg-[#eab32b] active:translate-y-0.5 text-[#2B2927] border-2 border-[#2B2927] px-7 py-3 font-display text-base md:text-lg font-extrabold uppercase tracking-wider shadow-[0_4px_0_#2B2927] transition-all cursor-pointer"
            >
              <Volume2 className="w-4 h-4 text-[#B84A39]" />
              <span>Board the Train →</span>
            </button>
            <button
              onClick={() => handleBoardTrain(false)}
              className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#8C6249] hover:text-[#2B2927] transition-colors cursor-pointer"
            >
              Enter without sound
            </button>
          </div>
        )}
      </div>

      {/* 3D Isometric Clay Experience Canvas */}
      <Experience scrollProgressRef={scrollProgressRef} />

      {/* Top Navigation Bar */}
      <header className="fixed top-0 inset-x-0 z-30 px-5 md:px-10 h-16 md:h-20 flex items-center justify-between pointer-events-none">
        <button
          onClick={() => scrollToProgress(0)}
          className="pointer-events-auto font-display text-xl md:text-2xl font-extrabold tracking-wide uppercase text-[#2B2927] hover:text-[#B84A39] transition-colors"
        >
          KRISHNAKANTH
        </button>

        <nav className="hidden md:flex items-center gap-8 pointer-events-auto font-display text-sm font-bold tracking-widest uppercase text-[#2B2927]/85">
          <button
            onClick={() => scrollToProgress(0.19)}
            className="hover:text-[#B84A39] transition-colors"
          >
            ABOUT
          </button>
          <button
            onClick={() => scrollToProgress(0.36)}
            className="flex items-center gap-2 hover:text-[#B84A39] transition-colors"
          >
            <span>THE ROUTE</span>
            <span className="w-12 h-1.5 rounded-full bg-[#2B2927]/15 overflow-hidden inline-block">
              <span
                className="block h-full bg-[#B84A39]"
                style={{ width: `${Math.round(uiProgress * 100)}%` }}
              />
            </span>
          </button>
          <button
            onClick={() => scrollToProgress(1.0)}
            className="hover:text-[#B84A39] transition-colors"
          >
            TERMINUS
          </button>
        </nav>

        <div className="hidden md:block w-28" aria-hidden="true" />
      </header>

      {/* Giant Left-Side Editorial Background Typography — Staggered Letter Fade-In/Out for All Stations */}
      <div className="fixed left-4 sm:left-5 md:left-12 top-14 sm:top-16 md:top-[22%] z-10 pointer-events-none select-none max-w-[90vw] md:max-w-[44vw]">
        {PORTFOLIO_DATA.stations.map((stn) => {
          const isVisible =
            stn.id === 'mas'
              ? uiProgress < 0.055
              : uiProgress >= stn.zone[0] && uiProgress <= stn.zone[1];

          return (
            <div
              key={stn.id}
              className="absolute left-0 top-0 w-max max-w-[90vw] md:max-w-[44vw]"
              aria-hidden={!isVisible}
            >
              <h2
                aria-label={stn.headline}
                className="font-display text-4xl sm:text-6xl md:text-[6.2rem] font-extrabold uppercase leading-[0.92] tracking-tight text-[#2B2927] drop-shadow-[0_2px_12px_rgba(255,246,229,0.5)] flex flex-wrap"
              >
                {stn.headline.split('').map((char, idx) => (
                  <span
                    key={idx}
                    style={{
                      transitionDelay: `${idx * 24}ms`,
                      opacity: isVisible ? 1 : 0,
                      transform: isVisible
                        ? 'translate3d(0, 0, 0)'
                        : 'translate3d(0, -10px, 0)',
                    }}
                    className="inline-block transition-[opacity,transform] duration-400 ease-out"
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                ))}
              </h2>
              <p
                style={{
                  transitionDelay: isVisible ? '180ms' : '80ms',
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, -6px, 0)',
                }}
                className="mt-2 font-display text-base sm:text-xl md:text-2xl font-bold uppercase tracking-[0.08em] text-[#2B2927]/85 transition-[opacity,transform] duration-400 ease-out"
              >
                {stn.subtitle}
              </p>
            </div>
          );
        })}
      </div>

      {/* Orchestrated Frosted Glass Handwritten Note — Desktop only so Mobile 3D World has full breathing room */}
      <div className="hidden md:block fixed left-5 md:left-12 top-[48%] md:top-[50%] -translate-y-1/2 z-20 pointer-events-none select-none">
        {PORTFOLIO_DATA.stations.map((stn) => {
          const notesByStation = {
            depot: 'Hey Hi, have an overview of what I can do',
            vertex: 'Unifying enterprise workflows into one calm hub',
            'smart-chef': 'Cooking made effortless with an AI companion',
            showreel: '3D, motion & visual storytelling in action',
            terminus: "Thanks for riding along — let's build together!",
          };
          const noteText = notesByStation[stn.id];
          if (!noteText) return null;

          const isVisible = uiProgress >= stn.zone[0] && uiProgress <= stn.zone[1];

          return (
            <div
              key={`${stn.id}-frosted-note`}
              aria-hidden={!isVisible}
              style={{
                transitionDelay: isVisible ? '180ms' : '60ms',
                filter: isVisible ? 'blur(0px)' : 'blur(10px)',
                opacity: isVisible ? 1 : 0,
                transform: isVisible
                  ? 'translateY(-50%) scale(1)'
                  : 'translateY(calc(-50% - 8px)) scale(0.96)',
              }}
              className="absolute left-0 top-1/2 w-[285px] md:w-[310px] rounded-2xl bg-white/45 backdrop-blur-xl border border-white/65 shadow-[0_18px_40px_-12px_rgba(43,41,39,0.12)] px-5 py-4 transition-all duration-500 ease-out will-change-[opacity,filter,transform]"
            >
              <div className="flex items-start gap-3">
                <span className="mt-2 h-6 w-1 shrink-0 rounded-full bg-[#B84A39]/75" />
                <p className="font-handwritten text-2xl md:text-[1.75rem] font-bold leading-snug text-[#2B2927]">
                  {noteText}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Right-Side Physical Notched Train Ticket Overlay */}
      <TicketCard
        station={activeStation}
        visible={ticketReady && inStationZone}
        onScrollToProgress={scrollToProgress}
        onOpenShowreel={() => setShowreelOpen(true)}
        onOpenCaseStudy={(id) => setActiveCaseStudy(id)}
      />

      {/* Fixed Bottom-Right Audio Guide Toggle (Clearly Visible & Inviting) */}
      <button
        onClick={handleToggleSound}
        aria-label={soundEnabled ? 'Mute station voice guide' : 'Turn on station voice guide'}
        className={`fixed z-30 bottom-[18px] right-4 md:bottom-16 md:right-6 inline-flex items-center gap-2 rounded-full px-4 py-2 font-display text-xs md:text-sm font-extrabold uppercase tracking-wider transition-all border-2 shadow-lg ${
          soundEnabled
            ? 'bg-[#B84A39] text-[#FFF6E5] border-[#2B2927] shadow-[0_4px_0_#2B2927]'
            : 'bg-[#FFFDF9] text-[#2B2927] border-[#8C6249]/30 hover:border-[#B84A39] hover:-translate-y-0.5'
        }`}
      >
        {soundEnabled ? (
          <Volume2 className="w-4 h-4 text-[#F6C343]" />
        ) : (
          <VolumeX className="w-4 h-4 text-[#B84A39]" />
        )}
        <span>{soundEnabled ? 'Sound On' : 'Audio Guide'}</span>
      </button>

      {/* Fixed Bottom 6-Node Route Progress Bar */}
      <RouteBar
        progress={uiProgress}
        activeIndex={activeStationIdx}
        onSelectStation={scrollToProgress}
      />

      {/* Station 04 Showreel 4-Tab Slide-Over Drawer */}
      <ShowreelModal
        isOpen={showreelOpen}
        onClose={() => setShowreelOpen(false)}
      />

      {/* Redesigned Sunlit Editorial Case Studies */}
      {activeCaseStudy === 'vertex' && (
        <VertexCaseStudy
          onClose={() => setActiveCaseStudy(null)}
          onOpenSmartChef={() => setActiveCaseStudy('smart-chef')}
        />
      )}
      {activeCaseStudy === 'smart-chef' && (
        <SmartChefCaseStudy
          onClose={() => setActiveCaseStudy(null)}
          onOpenVertex={() => setActiveCaseStudy('vertex')}
        />
      )}

      {/* Tall Invisible Scroll Track (600vh) driven by Lenis */}
      <div className="relative z-0 h-[600vh] w-full pointer-events-none" aria-hidden="true" />
    </div>
  );
}
