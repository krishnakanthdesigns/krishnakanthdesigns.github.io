import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChefHat,
  Heart,
  Maximize2,
  RotateCcw,
  Search,
  ShoppingBag,
  Smartphone,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react';

const LIVE_PROTOTYPE_URL = './smart-chef-prototype/index.html';

function PhoneMockup({
  src,
  title,
  interactive = false,
  scale = 0.62,
  className = '',
}) {
  const screenW = 390;
  const screenH = 812;
  const scaledW = Math.round(screenW * scale);
  const scaledH = Math.round(screenH * scale);

  return (
    <div
      className={`relative inline-block select-none shrink-0 rounded-[2.2rem] border-[6px] border-[#1C1917] bg-[#FAF6F1] shadow-[0_20px_50px_rgba(28,25,23,0.18)] overflow-hidden ${className}`}
      style={{ width: scaledW + 12, height: scaledH + 12 }}
    >
      <div
        className="relative overflow-hidden bg-[#FAF6F1]"
        style={{ width: scaledW, height: scaledH }}
      >
        <iframe
          src={src}
          title={title}
          loading="lazy"
          scrolling={interactive ? 'auto' : 'no'}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: `${screenW}px`,
            height: `${screenH}px`,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
          className={`border-0 block ${interactive ? 'pointer-events-auto' : 'pointer-events-none'}`}
        />
      </div>
    </div>
  );
}

export default function SmartChefCaseStudy({ onClose }) {
  const scrollContainerRef = useRef(null);
  const [readProgress, setReadProgress] = useState(0);
  const [protoKey, setProtoKey] = useState(0);
  const [prototypeOpen, setPrototypeOpen] = useState(false);

  useEffect(() => {
    if (!prototypeOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setPrototypeOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [prototypeOpen]);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const onScroll = () => {
      const max = Math.max(1, el.scrollHeight - el.clientHeight);
      setReadProgress(Math.min(100, Math.round((el.scrollTop / max) * 100)));
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = scrollContainerRef.current?.querySelector(`#${id}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div
      ref={scrollContainerRef}
      data-lenis-prevent
      className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-gradient-to-b from-[#FFF6E5] via-[#FFF9EE] to-[#F3F9FD] text-[#2B2927]"
    >
      {/* Sticky Sunlit Top Bar */}
      <header className="sticky top-0 z-40 bg-[#FFF6E5]/90 backdrop-blur-md border-b border-[#8C6249]/15">
        <div className="max-w-6xl mx-auto px-5 md:px-10 h-16 flex items-center justify-between gap-4">
          <button
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-full bg-[#2B2927] hover:bg-[#B84A39] text-[#FFF6E5] px-4 py-2 font-display text-xs md:text-sm font-bold uppercase tracking-wider transition-colors shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to 3D Journey</span>
          </button>

          <nav className="hidden lg:flex items-center gap-6 font-mono text-[11px] font-bold uppercase tracking-wider text-[#2B2927]/70">
            <button onClick={() => scrollToSection('sc-brief')} className="hover:text-[#B84A39] transition-colors">
              01 Brief
            </button>
            <button onClick={() => scrollToSection('sc-findings')} className="hover:text-[#B84A39] transition-colors">
              02 Findings
            </button>
            <button onClick={() => scrollToSection('sc-solutions')} className="hover:text-[#B84A39] transition-colors">
              03 Solutions
            </button>
            <button onClick={() => scrollToSection('sc-prototype')} className="hover:text-[#B84A39] transition-colors">
              04 Prototype
            </button>
            <button onClick={() => scrollToSection('sc-value')} className="hover:text-[#B84A39] transition-colors">
              05 Value
            </button>
          </nav>

          <button
            onClick={() => setPrototypeOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F6C343] hover:bg-[#eab32b] text-[#2B2927] px-4 py-2 font-display text-xs md:text-sm font-extrabold uppercase tracking-wider transition-colors shadow-sm"
          >
            <span>Live Prototype</span>
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>
        {/* Reading Progress Bar */}
        <div className="h-[3px] w-full bg-[#8C6249]/10">
          <div
            className="h-full bg-[#B84A39] transition-all duration-150"
            style={{ width: `${readProgress}%` }}
          />
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-5 md:px-10 py-12 md:py-16 space-y-20 md:space-y-28">
        {/* HERO SECTION */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#B84A39]/10 border border-[#B84A39]/20 px-3.5 py-1">
              <span className="w-2 h-2 rounded-full bg-[#B84A39]" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#B84A39]">
                Case Study 02 // Consumer UX/UI Redesign
              </span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-extrabold uppercase leading-[0.92] tracking-tight text-[#2B2927]">
              Redesigning a <span className="text-[#B84A39]">recipe app</span>
            </h1>

            <p className="text-base md:text-lg leading-relaxed text-[#2B2927]/80">
              Enhancing user experience and business values without compromising the existing experience.
            </p>

            {/* Clean Metadata Strip */}
            <div className="grid grid-cols-2 gap-3 pt-2 max-w-md">
              {[
                { label: 'Role', value: 'Lead UI/UX Designer' },
                { label: 'Focus', value: 'UX + Monetization' },
              ].map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl bg-[#FFFDF9] border border-[#8C6249]/15 px-3.5 py-3 shadow-sm"
                >
                  <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#8C6249]">
                    {m.label}
                  </p>
                  <p className="font-display text-base font-bold uppercase text-[#2B2927] mt-0.5">
                    {m.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Hero Visual: Single Centered Splash Screen Phone */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-gradient-to-br from-[#FFFDF9] to-[#F4E9D8]/70 border border-[#8C6249]/20 p-6 md:p-8 shadow-[0_18px_45px_rgba(140,98,73,0.12)] flex items-center justify-center overflow-hidden">
              <PhoneMockup
                src={`${LIVE_PROTOTYPE_URL}?embed=1&view=splash`}
                title="Smart Chef Splash Screen"
                scale={0.62}
              />
            </div>
          </div>
        </section>

        {/* 01 // PROJECT OVERVIEW */}
        <section id="sc-brief" className="scroll-mt-24 space-y-8">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#B84A39]">
              01 // Project Overview
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold uppercase leading-tight text-[#2B2927]">
              The Brief &amp; <span className="text-[#8C6249]">Core Challenge.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-7 rounded-2xl bg-[#FFFDF9] border border-[#8C6249]/15 p-6 md:p-8 shadow-sm space-y-5">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#8C6249]">
                  THE CLIENT
                </p>
                <p className="text-sm md:text-base leading-relaxed text-[#2B2927]/80 mt-1.5">
                  An established recipe platform already has a loyal user base and a growing library of recipes covering local and international cuisines.
                </p>
              </div>
              <blockquote className="rounded-2xl bg-[#FFF8EE] border-l-4 border-[#B84A39] p-5 font-handwritten text-2xl text-[#2B2927] leading-snug">
                &ldquo;I want to increase revenue from my existing platform, but I don&apos;t want monetization to come at the cost of my users&apos; experience.&rdquo;
              </blockquote>
            </div>

            <div className="md:col-span-5 rounded-2xl bg-[#2B2927] text-[#FFF6E5] p-6 md:p-8 shadow-sm flex flex-col justify-between space-y-4">
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#F6C343]">
                THE CORE CHALLENGE
              </p>
              <p className="font-display text-2xl md:text-3xl font-extrabold uppercase leading-tight">
                How might I create new business opportunities within the recipe experience without frustrating the users who already love the product?
              </p>
              <p className="text-xs text-[#FFF6E5]/70">
                Understand the business challenge while protecting the user experience.
              </p>
            </div>
          </div>
        </section>

        {/* 02 // WHAT I FOUND */}
        <section id="sc-findings" className="scroll-mt-24 space-y-8">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#B84A39]">
              02 // What I Found
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold uppercase leading-tight text-[#2B2927]">
              Observations &amp; <span className="text-[#8C6249]">Opportunity Mapping.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: '01',
                icon: Heart,
                title: 'Discovery Flow',
                observation:
                  '70% of sessions are single-recipe view sessions. Users achieve their immediate goal and exit, leaving a low weekly return rate.',
                opportunity:
                  'Give users a relevant reason to keep exploring after initial intent by introducing personalized recommendations.',
              },
              {
                num: '02',
                icon: Search,
                title: 'Filtering System',
                observation:
                  'Users find it hard to filter recipes based on real needs. An overwhelming number of recipes leads to decision fatigue.',
                opportunity:
                  'Make discovery easier and more personal. Offer smarter filters and context-aware suggestions.',
              },
              {
                num: '03',
                icon: ShoppingBag,
                title: 'Monetization Strategy',
                observation:
                  'Users need ingredients right after choosing a recipe, forcing them to switch to grocery apps. Static ads break cooking flows.',
                opportunity:
                  'Connect with users at the moment they have a real need by offering seamless, in-context ingredient delivery.',
              },
            ].map((f) => (
              <article
                key={f.num}
                className="rounded-2xl bg-[#FFFDF9] border border-[#8C6249]/15 p-6 shadow-sm flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#B84A39]">FINDING {f.num}</span>
                    <div className="w-8 h-8 rounded-lg bg-[#F6C343]/25 flex items-center justify-center">
                      <f.icon className="w-4 h-4 text-[#B84A39]" />
                    </div>
                  </div>
                  <h3 className="font-display text-2xl font-extrabold uppercase text-[#2B2927]">
                    {f.title}
                  </h3>
                  <div className="space-y-3 pt-1">
                    <div className="rounded-xl bg-[#FFF8EE] p-3.5">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#8C6249]">
                        Observation
                      </p>
                      <p className="text-xs leading-relaxed text-[#2B2927]/80 mt-1">{f.observation}</p>
                    </div>
                    <div className="rounded-xl bg-[#E7F5EE] p-3.5">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#2E7D5B]">
                        Opportunity
                      </p>
                      <p className="text-xs leading-relaxed text-[#2B2927]/85 mt-1">{f.opportunity}</p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 03 // DESIGNED SOLUTIONS (WITH REAL UI MOCKUPS) */}
        <section id="sc-solutions" className="scroll-mt-24 space-y-12">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#B84A39]">
              03 // The Solutions
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold uppercase leading-tight text-[#2B2927]">
              Three focused updates that <span className="text-[#8C6249]">serve both cooks &amp; business.</span>
            </h2>
          </div>

          {/* Solution 01 */}
          <div className="rounded-3xl bg-[#FFFDF9] border border-[#8C6249]/20 p-6 md:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-block rounded-full bg-[#B84A39]/10 text-[#B84A39] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest">
                Solution 01 // Mood-Based Recommendations
              </span>
              <h3 className="font-display text-3xl md:text-4xl font-extrabold uppercase text-[#2B2927]">
                Increase Engagement
              </h3>
              <p className="text-sm leading-relaxed text-[#2B2927]/75">
                To increase browsing time, I introduced emotional mood-based filters on the app. Instead of having to think of recipes, users can simply select how they feel.
              </p>
              <ul className="space-y-2 text-sm text-[#2B2927]/85">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2E7D5B] mt-0.5 shrink-0" />
                  <span>Users can just say how they feel and let the app give them recipes based on their mood</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2E7D5B] mt-0.5 shrink-0" />
                  <span>Notifications to make them feel they have a reason to come back</span>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-7 flex flex-wrap items-center justify-center gap-5 bg-[#FFF8EE] rounded-2xl p-6 border border-[#8C6249]/15">
              <PhoneMockup
                src={`${LIVE_PROTOTYPE_URL}?embed=1&view=mood`}
                title="Mood Selection Popup"
                scale={0.54}
              />
              <PhoneMockup
                src={`${LIVE_PROTOTYPE_URL}?embed=1&view=home`}
                title="Personalized Mood Feed"
                scale={0.54}
              />
            </div>
          </div>

          {/* Solution 02 */}
          <div className="rounded-3xl bg-[#FFFDF9] border border-[#8C6249]/20 p-6 md:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1 flex items-center justify-center bg-[#FFF8EE] rounded-2xl p-6 border border-[#8C6249]/15">
              <PhoneMockup
                src={`${LIVE_PROTOTYPE_URL}?embed=1&view=ask`}
                title="Smart Chef AI Companion"
                scale={0.62}
              />
            </div>
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-4">
              <span className="inline-block rounded-full bg-[#F6C343]/30 text-[#9A6B11] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest">
                Solution 02 // Smarter Filters + Contextual Suggestions
              </span>
              <h3 className="font-display text-3xl md:text-4xl font-extrabold uppercase text-[#2B2927]">
                Improve Discovery
              </h3>
              <p className="text-sm leading-relaxed text-[#2B2927]/75">
                I designed the &ldquo;Smart Chef&rdquo; companion system to help users find recipes based on what they already have at home, avoiding decision fatigue and reducing food waste.
              </p>
              <ul className="space-y-2.5 text-sm text-[#2B2927]/85">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2E7D5B] mt-0.5 shrink-0" />
                  <span><strong>Fridge Assistant:</strong> Input the ingredients you currently have in your fridge and get matching recipes instantly.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2E7D5B] mt-0.5 shrink-0" />
                  <span><strong>Voice Assistant:</strong> Hands-free cooking assistant (&ldquo;Tap to Read&rdquo;) to read out recipe steps while in the kitchen.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2E7D5B] mt-0.5 shrink-0" />
                  <span><strong>Smart Servings:</strong> Dynamically recalculate ingredient quantities and weights depending on serving count.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Solution 03 */}
          <div className="rounded-3xl bg-[#FFFDF9] border border-[#8C6249]/20 p-6 md:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-block rounded-full bg-[#2E7D5B]/15 text-[#2E7D5B] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest">
                Solution 03 // Grocery Delivery Partnership (Zepto Integration)
              </span>
              <h3 className="font-display text-3xl md:text-4xl font-extrabold uppercase text-[#2B2927]">
                Create Natural Revenue
              </h3>
              <p className="text-sm leading-relaxed text-[#2B2927]/75">
                Instead of placing intrusive banner ads, I introduced a context-aware utility feature: single-click ingredient purchase via Zepto 10-minute grocery delivery.
              </p>
              <ul className="space-y-2.5 text-sm text-[#2B2927]/85">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2E7D5B] mt-0.5 shrink-0" />
                  <span><strong>Checklist System:</strong> Users tick off ingredients they already have, leaving only the missing items.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2E7D5B] mt-0.5 shrink-0" />
                  <span><strong>One-Tap Zepto Delivery:</strong> Missing ingredients are automatically compiled and can be ordered to arrive in 10 minutes.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2E7D5B] mt-0.5 shrink-0" />
                  <span><strong>Seamless Integration:</strong> Enhances the user experience while generating a stable affiliate revenue stream.</span>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-6 flex items-center justify-center bg-[#FFF8EE] rounded-2xl p-6 border border-[#8C6249]/15">
              <PhoneMockup
                src={`${LIVE_PROTOTYPE_URL}?embed=1&view=zepto`}
                title="Zepto Grocery Integration Checkout"
                scale={0.62}
              />
            </div>
          </div>
        </section>

        {/* 04 // LIVE INTERACTIVE MOBILE PROTOTYPE */}
        <section id="sc-prototype" className="scroll-mt-24 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#B84A39]">
                04 // Interactive Prototype
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-extrabold uppercase leading-tight text-[#2B2927]">
                Try the live <span className="text-[#8C6249]">Smart Chef mobile app.</span>
              </h2>
            </div>

            <button
              onClick={() => setPrototypeOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-[#2B2927] hover:bg-[#B84A39] text-[#FFF6E5] px-5 py-2.5 font-display text-sm font-extrabold uppercase tracking-wider transition-colors self-start"
            >
              <span>Open Full-Screen</span>
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>

          <div className="rounded-3xl bg-[#FFFDF9] border border-[#8C6249]/20 p-6 md:p-10 shadow-[0_18px_45px_rgba(140,98,73,0.12)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Interactive iPhone Hardware Embed */}
            <div className="lg:col-span-7 flex flex-col items-center gap-4">
              <div className="flex items-center justify-between w-full max-w-[355px]">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#E7F5EE] border border-[#2E7D5B]/25 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#2E7D5B]">
                  <span className="w-2 h-2 rounded-full bg-[#2E7D5B] animate-pulse" />
                  Live Interactive Phone — Tap to Try
                </span>
                <button
                  type="button"
                  onClick={() => setProtoKey((k) => k + 1)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F4E9D8] hover:bg-[#E7D8C3] text-[#2B2927] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  Restart
                </button>
              </div>

              <PhoneMockup
                key={protoKey}
                src={`${LIVE_PROTOTYPE_URL}?embed=1`}
                title="Smart Chef Interactive Mobile Prototype"
                interactive
                scale={0.9}
              />
            </div>

            {/* Prototype Guide */}
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#F6C343]/25 text-[#2B2927] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest">
                <Smartphone className="w-3.5 h-3.5 text-[#B84A39]" />
                <span>Clickable React Prototype</span>
              </div>
              <h3 className="font-display text-3xl font-extrabold uppercase leading-tight text-[#2B2927]">
                Explore every flow hands-on
              </h3>
              <p className="text-sm leading-relaxed text-[#2B2927]/75">
                Interact directly inside the phone frame on the left, or launch it in a dedicated tab to test the complete end-to-end cooking experience.
              </p>
              <ul className="space-y-3 text-sm text-[#2B2927]/85">
                {[
                  'Pick your mood on the Home screen to filter curated dishes',
                  'Open the Fridge Assistant to match ingredients you already own',
                  'Tap into any recipe to try hands-free Cooking Mode & Cooking SOS',
                  'Check off pantry items and test 1-tap Zepto Grocery Checkout',
                ].map((step) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#2E7D5B] mt-0.5 shrink-0" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <button
                  onClick={() => setPrototypeOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#F6C343] hover:bg-[#eab32b] text-[#2B2927] px-6 py-3 font-display text-sm font-extrabold uppercase tracking-wider transition-colors shadow-sm"
                >
                  <Maximize2 className="w-4 h-4" />
                  <span>Open Full-Screen Prototype</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 05 // USER + BUSINESS VALUE */}
        <section id="sc-value" className="scroll-mt-24 space-y-10 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-[#FFFDF9] border border-[#8C6249]/20 p-7 shadow-sm space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#B84A39]/10 text-[#B84A39] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest">
                <Heart className="w-3.5 h-3.5" /> For the User
              </div>
              <ul className="space-y-2.5 text-sm text-[#2B2927]/85">
                {[
                  'A more useful cooking journey',
                  'More relevant recipes to discover',
                  'More reasons to stay engaged',
                  'Less effort between choosing a recipe and actually cooking it',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#B84A39] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-[#FFFDF9] border border-[#8C6249]/20 p-7 shadow-sm space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#2E7D5B]/15 text-[#2E7D5B] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest">
                <TrendingUp className="w-3.5 h-3.5" /> For the Business
              </div>
              <ul className="space-y-2.5 text-sm text-[#2B2927]/85">
                {[
                  'More valuable user interactions',
                  'Higher opportunities for repeat engagement',
                  'More recipe discovery and content consumption',
                  'A natural path to monetization through grocery partnerships',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#2E7D5B] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Closing Quote + Navigation Footer */}
          <div className="rounded-3xl bg-[#2B2927] text-[#FFF6E5] p-8 md:p-12 text-center space-y-6">
            <img
              src="./assets/food-app/logo_transparent.png"
              alt="Smart Chef Logo"
              className="w-12 h-12 mx-auto object-contain"
            />
            <blockquote className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase leading-tight max-w-3xl mx-auto">
              &ldquo;By improving the moments around cooking, the product can create more value for users{' '}
              <span className="text-[#F6C343]">without compromising the experience for the sake of monetization.</span>&rdquo;
            </blockquote>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <button
                onClick={() => setPrototypeOpen(true)}
                className="inline-flex items-center gap-2 rounded-full bg-[#F6C343] hover:bg-[#eab32b] text-[#2B2927] px-6 py-3 font-display text-sm font-extrabold uppercase tracking-wider transition-colors"
              >
                <Maximize2 className="w-4 h-4" />
                <span>Open Full-Screen Prototype</span>
              </button>
              <button
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-full bg-[#FFF6E5]/15 hover:bg-[#FFF6E5]/25 text-[#FFF6E5] px-6 py-3 font-display text-sm font-extrabold uppercase tracking-wider transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to 3D Journey</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* True Full-Screen In-App Prototype Overlay (stays inside portfolio, zero new tabs) */}
      {prototypeOpen && (
        <div
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label="Smart Chef Full-Screen Prototype"
          className="fixed inset-0 z-[60] bg-[#FAF6F1] flex flex-col"
        >
          <div className="h-12 shrink-0 bg-[#2B2927] text-[#FFF6E5] px-4 md:px-6 flex items-center justify-between gap-4 border-b border-white/10">
            <button
              onClick={() => setPrototypeOpen(false)}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-[#B84A39] text-[#FFF6E5] px-3.5 py-1.5 font-display text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Case Study</span>
            </button>

            <span className="hidden sm:inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#FFF6E5]/75">
              <span className="w-2 h-2 rounded-full bg-[#2E7D5B]" />
              Smart Chef — Interactive Prototype
            </span>

            <button
              onClick={() => setPrototypeOpen(false)}
              className="inline-flex items-center gap-1 rounded-full bg-white/10 hover:bg-white/20 text-[#FFF6E5]/85 hover:text-white px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-colors"
            >
              <span>Close</span>
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <iframe
            src={LIVE_PROTOTYPE_URL}
            title="Smart Chef Full-Screen Interactive Prototype"
            className="flex-1 w-full border-0 bg-[#FAF6F1]"
          />
        </div>
      )}
    </div>
  );
}
