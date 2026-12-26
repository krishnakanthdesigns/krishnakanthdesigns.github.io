import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowLeft,
  Bell,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Folder,
  Inbox,
  Layers,
  Link2,
  Mail,
  Maximize2,
  MessageSquare,
  Plus,
  Send,
  ShieldCheck,
  Sparkles,
  Table2,
  X,
  Zap,
} from 'lucide-react';

const LIVE_PROTOTYPE_URL = './vertex-prototype/index.html';

export default function VertexCaseStudy({ onClose }) {
  const scrollContainerRef = useRef(null);
  const [readProgress, setReadProgress] = useState(0);
  const [compareMode, setCompareMode] = useState('before');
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
            <button onClick={() => scrollToSection('v-problem')} className="hover:text-[#B84A39] transition-colors">
              01 Problem
            </button>
            <button onClick={() => scrollToSection('v-compare')} className="hover:text-[#B84A39] transition-colors">
              02 Before / After
            </button>
            <button onClick={() => scrollToSection('v-decisions')} className="hover:text-[#B84A39] transition-colors">
              03 UX Decisions
            </button>
            <button onClick={() => scrollToSection('v-screens')} className="hover:text-[#B84A39] transition-colors">
              04 Product UI
            </button>
            <button onClick={() => scrollToSection('v-impact')} className="hover:text-[#B84A39] transition-colors">
              05 Impact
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
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#B84A39]/10 border border-[#B84A39]/20 px-3.5 py-1">
              <span className="w-2 h-2 rounded-full bg-[#B84A39]" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#B84A39]">
                Case Study 01 // Enterprise Product Design
              </span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-extrabold uppercase leading-[0.92] tracking-tight text-[#2B2927]">
              Work was connected.
              <br />
              <span className="text-[#B84A39]">The workflow wasn&apos;t.</span>
            </h1>

            <p className="text-base md:text-lg leading-relaxed text-[#2B2927]/80 max-w-2xl">
              Project Owners and Production Crew were juggling Outlook, Microsoft Teams, and Smartsheet every day — yet critical handoffs, approvals, and client changes kept slipping through the cracks between tools.
            </p>

            {/* Clean Metadata Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {[
                { label: 'Role', value: 'Product Designer' },
                { label: 'Platform', value: 'Enterprise Web App' },
                { label: 'Users', value: 'POs & Production' },
                { label: 'Outcome', value: 'Unified Workflow' },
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

          {/* Right Hero Visual: Clean Sunlit Architecture Diagram */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#FFFDF9] border border-[#8C6249]/20 p-6 shadow-[0_18px_45px_rgba(140,98,73,0.12)] space-y-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#8C6249]">
                  THE FRAGMENTATION GAP
                </span>
                <span className="rounded-full bg-[#B84A39]/10 text-[#B84A39] px-2.5 py-0.5 font-mono text-[10px] font-bold">
                  3 Siloed Apps
                </span>
              </div>

              <div className="space-y-2.5">
                {[
                  {
                    icon: Mail,
                    app: 'Microsoft Outlook',
                    issue: 'Client SLA changes buried in 42+ email threads',
                    badge: 'Communication',
                    color: 'bg-[#E6F4FA] text-[#2B6E91]',
                  },
                  {
                    icon: Calendar,
                    app: 'Microsoft Teams',
                    issue: 'Schedule blocks unlinked to actual tasks or QC',
                    badge: 'Planning',
                    color: 'bg-[#FEF3D6] text-[#9A6B11]',
                  },
                  {
                    icon: Table2,
                    app: 'Smartsheet',
                    issue: 'Manual status updates & constant follow-up pings',
                    badge: 'Tracking',
                    color: 'bg-[#FBEAE7] text-[#B84A39]',
                  },
                ].map((item) => (
                  <div
                    key={item.app}
                    className="rounded-2xl bg-[#FFF8EE] border border-[#8C6249]/15 p-3.5 flex items-start gap-3"
                  >
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${item.color}`}>
                      <item.icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-display text-sm font-bold uppercase text-[#2B2927]">
                          {item.app}
                        </p>
                        <span className="font-mono text-[9px] uppercase tracking-wider text-[#8C6249]">
                          {item.badge}
                        </span>
                      </div>
                      <p className="text-xs text-[#2B2927]/70 mt-0.5 leading-snug">{item.issue}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-center">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#2B2927] text-[#FFF6E5] px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider">
                  <Layers className="w-3.5 h-3.5 text-[#F6C343]" />
                  <span>Unified into Vertex FlowOps</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 01 // THE REAL PROBLEM */}
        <section id="v-problem" className="scroll-mt-24 space-y-8">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#B84A39]">
              01 // The Real Problem
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold uppercase leading-tight text-[#2B2927]">
              The problem wasn&apos;t the tools.
              <span className="text-[#8C6249]"> It was the space between them.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                num: '01',
                stat: '0 Auto-Alerts',
                title: 'Missed Handoffs',
                desc: 'Teams had to manually check sheets or ping each other just to know a task was done.',
              },
              {
                num: '02',
                stat: '4+ App Switches',
                title: 'Constant Context Switching',
                desc: 'Project Owners bounced between Outlook, Teams, and Smartsheet for one simple update.',
              },
              {
                num: '03',
                stat: 'Buried in Inbox',
                title: 'Lost Client Requests',
                desc: 'Urgent approvals and deadline changes got hidden inside long, busy email threads.',
              },
            ].map((p) => (
              <article
                key={p.num}
                className="rounded-2xl bg-[#FFFDF9] border border-[#8C6249]/15 p-5 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#B84A39]">{p.num}</span>
                  <span className="rounded-full bg-[#B84A39]/10 text-[#B84A39] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider">
                    {p.stat}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-extrabold uppercase leading-tight text-[#2B2927]">
                  {p.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#2B2927]/75">{p.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 02 // BEFORE VS AFTER INTERACTIVE COMPARISON */}
        <section id="v-compare" className="scroll-mt-24 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#B84A39]">
                02 // Before vs. After
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-extrabold uppercase leading-tight text-[#2B2927]">
                3 separate tools →{' '}
                <span className="text-[#B84A39]">1 connected workspace.</span>
              </h2>
            </div>

            {/* Segmented Toggle */}
            <div className="inline-flex rounded-full bg-[#F4E9D8] p-1.5 border border-[#8C6249]/20 self-start">
              <button
                onClick={() => setCompareMode('before')}
                className={`rounded-full px-5 py-2 font-display text-sm font-extrabold uppercase tracking-wider transition-all ${
                  compareMode === 'before'
                    ? 'bg-[#B84A39] text-[#FFF6E5] shadow-sm'
                    : 'text-[#2B2927]/70 hover:text-[#2B2927]'
                }`}
              >
                Before (3 Silos)
              </button>
              <button
                onClick={() => setCompareMode('after')}
                className={`rounded-full px-5 py-2 font-display text-sm font-extrabold uppercase tracking-wider transition-all ${
                  compareMode === 'after'
                    ? 'bg-[#2E7D5B] text-[#FFF6E5] shadow-sm'
                    : 'text-[#2B2927]/70 hover:text-[#2B2927]'
                }`}
              >
                After (Vertex)
              </button>
            </div>
          </div>

          <div className="rounded-3xl bg-[#FFFDF9] border border-[#8C6249]/20 p-6 md:p-8 shadow-[0_14px_38px_rgba(140,98,73,0.1)]">
            {compareMode === 'before' ? (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#8C6249]">
                    How 1 client update used to happen:
                  </span>
                  <span className="rounded-full bg-[#B84A39]/10 text-[#B84A39] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider">
                    4 App Switches
                  </span>
                </div>

                {/* Clear Visual Step-by-Step Flow with Arrows */}
                <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
                  {[
                    {
                      icon: Mail,
                      app: 'Outlook',
                      action: 'Client emails a change',
                      iconBg: 'bg-[#E6F4FA] text-[#2B6E91]',
                    },
                    {
                      icon: MessageSquare,
                      app: 'Teams',
                      action: 'Ping crew for status',
                      iconBg: 'bg-[#FEF3D6] text-[#9A6B11]',
                    },
                    {
                      icon: Table2,
                      app: 'Smartsheet',
                      action: 'Update row manually',
                      iconBg: 'bg-[#FBEAE7] text-[#B84A39]',
                    },
                    {
                      icon: Send,
                      app: 'Outlook',
                      action: 'Reply back to client',
                      iconBg: 'bg-[#E6F4FA] text-[#2B6E91]',
                    },
                  ].map((item, idx, arr) => (
                    <React.Fragment key={`${item.app}-${idx}`}>
                      <div className="flex-1 rounded-2xl bg-[#FFF8EE] border border-[#8C6249]/15 p-4 flex items-center gap-3.5">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${item.iconBg}`}>
                          <item.icon className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#8C6249]">
                            {item.app}
                          </p>
                          <p className="text-sm font-bold text-[#2B2927] leading-snug">
                            {item.action}
                          </p>
                        </div>
                      </div>
                      {idx < arr.length - 1 && (
                        <span className="text-[#B84A39]/60 font-bold text-lg text-center select-none shrink-0 rotate-90 lg:rotate-0">
                          →
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>

                <div className="rounded-xl bg-[#B84A39]/10 border border-[#B84A39]/20 px-4 py-3 text-xs md:text-sm text-[#2B2927] flex items-center gap-3">
                  <X className="w-4 h-4 text-[#B84A39] shrink-0" />
                  <span>
                    <strong>4 app switches for 1 simple update</strong> — every single time.
                  </span>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {/* KPI Strip */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    { label: 'Active Tasks', val: '12', sub: 'in progress', tone: 'bg-[#FFF8EE]' },
                    { label: "Today's Delivery", val: '2', sub: 'SLA Critical', tone: 'bg-[#FEF3D6]' },
                    { label: 'Ready for Dispatch', val: '2', sub: '100% QC Pass', tone: 'bg-[#E7F5EE]' },
                    { label: 'QC Pass Rate', val: '87.4%', sub: '+4.2% this week', tone: 'bg-[#E6F4FA]' },
                  ].map((k) => (
                    <div key={k.label} className={`rounded-2xl ${k.tone} border border-[#8C6249]/15 p-4`}>
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#8C6249]">
                        {k.label}
                      </p>
                      <p className="font-display text-3xl font-extrabold text-[#2B2927] mt-1">{k.val}</p>
                      <p className="text-[11px] font-semibold text-[#2B2927]/70">{k.sub}</p>
                    </div>
                  ))}
                </div>

                {/* Connected Action Stream */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="rounded-2xl bg-[#FFF8EE] border border-[#8C6249]/15 p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#2B6E91]">
                        Actionable Client Mail
                      </span>
                      <span className="rounded-full bg-[#2B6E91]/15 text-[#2B6E91] px-2.5 py-0.5 font-mono text-[10px] font-bold">
                        Auto-Parsed
                      </span>
                    </div>
                    <p className="font-display text-lg font-extrabold uppercase text-[#2B2927]">
                      Nike Global — Aurora Social Master
                    </p>
                    <p className="text-xs text-[#2B2927]/75">
                      &ldquo;Verify 9:16 conform and route to Amsterdam staging today.&rdquo;
                    </p>
                    <div className="flex items-center justify-between pt-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-[#2E7D5B]">
                        <Link2 className="w-3.5 h-3.5" /> Linked to #deliv-1
                      </span>
                      <span className="rounded-lg bg-[#2B2927] text-[#FFF6E5] px-3 py-1.5 font-display text-xs font-bold uppercase tracking-wider">
                        Review Deliverable →
                      </span>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#FFF8EE] border border-[#8C6249]/15 p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#2E7D5B]">
                        Closed Feedback Loop
                      </span>
                      <span className="rounded-full bg-[#2E7D5B]/15 text-[#2E7D5B] px-2.5 py-0.5 font-mono text-[10px] font-bold">
                        Real-Time Sync
                      </span>
                    </div>
                    <ul className="space-y-2.5 text-xs">
                      <li className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#2E7D5B] shrink-0" />
                          <span><strong>Krishnakanth</strong> marked 3D Pass <em>Finished</em></span>
                        </span>
                        <span className="font-mono text-[10px] text-[#8C6249]">09:12 AM</span>
                      </li>
                      <li className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-2">
                          <ShieldCheck className="w-4 h-4 text-[#2E7D5B] shrink-0" />
                          <span><strong>Marcus (QC)</strong> verified broadcast specs</span>
                        </span>
                        <span className="font-mono text-[10px] text-[#8C6249]">09:45 AM</span>
                      </li>
                      <li className="flex items-center justify-between gap-2 pt-1">
                        <span className="flex items-center gap-2 font-semibold text-[#2B2927]">
                          <Send className="w-4 h-4 text-[#B84A39] shrink-0" />
                          <span><strong>Shalin (PO)</strong>: 1-Click Client Dispatch</span>
                        </span>
                        <span className="rounded-md bg-[#2E7D5B] text-white px-2.5 py-1 font-mono text-[10px] font-bold">
                          Dispatch
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="rounded-xl bg-[#2E7D5B]/10 border border-[#2E7D5B]/25 px-4 py-3 text-xs md:text-sm text-[#2B2927] flex items-center gap-3">
                  <Check className="w-4 h-4 text-[#2E7D5B] shrink-0" />
                  <span>
                    <strong>Single Source of Action:</strong> Communication, scheduling, execution, and QC approval linked in one uninterrupted loop.
                  </span>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 03 // THREE CORE UX DECISIONS */}
        <section id="v-decisions" className="scroll-mt-24 space-y-8">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#B84A39]">
              03 // UX Decisions
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold uppercase leading-tight text-[#2B2927]">
              Small decisions. <span className="text-[#8C6249]">Less friction.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: '01',
                icon: Bell,
                title: 'Close the Task Loop',
                desc: 'Automated assignment and completion notifications keep Project Owners, Production Crew, and QC synced in real time — eliminating manual spreadsheet checks.',
                result: 'Zero unacknowledged task handoffs',
              },
              {
                num: '02',
                icon: Zap,
                title: 'Quick Actions Over Deep Nav',
                desc: 'High-frequency operations are surfaced in a role-aware Quick Action launcher tailored to whether you are a Project Owner or a Production Member.',
                result: 'Navigation collapsed from 4 clicks to 1',
              },
              {
                num: '03',
                icon: Inbox,
                title: 'Communication → Action',
                desc: 'Client emails are auto-categorized by SLA urgency and paired with inline execution buttons (Dispatch QC, Assign Crew) right inside the reading pane.',
                result: 'Zero critical milestones buried in inbox',
              },
            ].map((d) => (
              <div
                key={d.num}
                className="rounded-2xl bg-[#FFFDF9] border border-[#8C6249]/15 p-6 shadow-sm flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F6C343]/25 text-[#2B2927] flex items-center justify-center">
                    <d.icon className="w-5 h-5 text-[#B84A39]" />
                  </div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#8C6249]">
                    DECISION {d.num}
                  </p>
                  <h3 className="font-display text-2xl font-extrabold uppercase text-[#2B2927]">
                    {d.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#2B2927]/75">{d.desc}</p>
                </div>
                <div className="rounded-xl bg-[#E7F5EE] px-3.5 py-2.5 text-xs font-bold text-[#2E7D5B]">
                  Result: {d.result}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 04 // PRODUCT EXPERIENCE (EXACT LIVE VERTEX PROTOTYPE) */}
        <section id="v-screens" className="scroll-mt-24 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#B84A39]">
                04 // Product Experience
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-extrabold uppercase leading-tight text-[#2B2927]">
                Explore the <span className="text-[#8C6249]">live Vertex prototype.</span>
              </h2>
              <p className="text-sm text-[#2B2927]/75">
                Open the interactive prototype in full screen to test the Resource Schedule, Actionable Mail, and Quick Actions without cramped scrolling.
              </p>
            </div>

            <button
              onClick={() => setPrototypeOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-[#2B2927] hover:bg-[#B84A39] text-[#FFF6E5] px-5 py-2.5 font-display text-sm font-extrabold uppercase tracking-wider transition-colors self-start"
            >
              <span>Open Full-Screen</span>
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>

          {/* Clickable Preview Card — launches true Full-Screen Prototype Overlay */}
          <div
            onClick={() => setPrototypeOpen(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setPrototypeOpen(true);
              }
            }}
            className="group relative rounded-3xl bg-[#FFFDF9] border border-[#8C6249]/20 overflow-hidden shadow-[0_18px_45px_rgba(140,98,73,0.12)] cursor-pointer"
          >
            <div className="bg-[#F4E9D8]/70 border-b border-[#8C6249]/15 px-5 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#B84A39]/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#F6C343]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#2E7D5B]/70" />
              </div>
              <span className="font-mono text-[11px] text-[#8C6249]">
                app.vertexflowops.internal
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase text-[#2E7D5B]">
                <span className="w-2 h-2 rounded-full bg-[#2E7D5B] animate-pulse" />
                Click to Open Full-Screen
              </span>
            </div>

            <div className="relative w-full h-[460px] bg-white overflow-hidden">
              <iframe
                src={LIVE_PROTOTYPE_URL}
                title="Vertex FlowOps Prototype Preview"
                className="w-full h-full border-0 pointer-events-none select-none"
                tabIndex={-1}
                loading="lazy"
              />
              {/* Clean Hover / Bottom Launch Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#2B2927]/55 via-[#2B2927]/10 to-transparent group-hover:from-[#2B2927]/65 transition-all flex items-end justify-center pb-8">
                <span className="inline-flex items-center gap-2.5 rounded-full bg-[#F6C343] group-hover:bg-[#eab32b] text-[#2B2927] px-6 py-3 font-display text-sm font-extrabold uppercase tracking-wider shadow-xl transition-transform group-hover:scale-105">
                  <Maximize2 className="w-4 h-4" />
                  <span>Open Interactive Prototype Full-Screen</span>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 05 // SYSTEM IMPACT & REFLECTION */}
        <section id="v-impact" className="scroll-mt-24 space-y-10 pb-10">
          <div className="rounded-3xl bg-[#FFFDF9] border border-[#8C6249]/20 p-6 md:p-8 shadow-sm space-y-6">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#B84A39]">
                05 // System Impact
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold uppercase text-[#2B2927] mt-1">
                What Changed Across the Workflow
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#8C6249]/20 font-mono text-[11px] uppercase tracking-wider text-[#8C6249]">
                    <th className="py-3 pr-4">Dimension</th>
                    <th className="py-3 px-4">Previous (Outlook + Teams + Smartsheet)</th>
                    <th className="py-3 pl-4 text-[#2E7D5B]">Vertex Unified Experience</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#8C6249]/10">
                  {[
                    [
                      'Task Handoff',
                      'Manual status checking, chat pings, and unacknowledged handoffs.',
                      'Automated bidirectional notification loop between Crew, PO, and QC.',
                    ],
                    [
                      'Action Access',
                      '4–5 levels of navigation across distinct browser tabs and apps.',
                      'Single-click Quick Actions launcher tailored to user role.',
                    ],
                    [
                      'Client Mail',
                      'Passive email text with manual milestone cross-referencing.',
                      'Prioritized Actionable Inbox with embedded execution triggers.',
                    ],
                    [
                      'Quality Control',
                      'Disjointed QC feedback scattered across chats and spreadsheets.',
                      'Centralized QC pipeline with 1-click client brand portal dispatch.',
                    ],
                  ].map(([dim, prev, next]) => (
                    <tr key={dim}>
                      <td className="py-4 pr-4 font-display text-base font-bold uppercase text-[#2B2927]">
                        {dim}
                      </td>
                      <td className="py-4 px-4 text-[#2B2927]/70">{prev}</td>
                      <td className="py-4 pl-4 font-medium text-[#2B2927] bg-[#E7F5EE]/40">{next}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Closing Quote + Navigation Footer */}
          <div className="rounded-3xl bg-[#2B2927] text-[#FFF6E5] p-8 md:p-12 text-center space-y-6">
            <Sparkles className="w-7 h-7 text-[#F6C343] mx-auto" />
            <blockquote className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase leading-tight max-w-3xl mx-auto">
              &ldquo;Good enterprise UX isn&apos;t about adding another place to work. It&apos;s about making the work already happening{' '}
              <span className="text-[#F6C343]">easier to see, decide, and execute.</span>&rdquo;
            </blockquote>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <button
                onClick={() => setPrototypeOpen(true)}
                className="inline-flex items-center gap-2 rounded-full bg-[#F6C343] hover:bg-[#eab32b] text-[#2B2927] px-6 py-3 font-display text-sm font-extrabold uppercase tracking-wider transition-colors"
              >
                <Maximize2 className="w-4 h-4" />
                <span>Launch Full-Screen Prototype</span>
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
          aria-label="Vertex FlowOps Full-Screen Prototype"
          className="fixed inset-0 z-[60] bg-white flex flex-col"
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
              Vertex FlowOps — Interactive Prototype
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
            title="Vertex FlowOps Full-Screen Interactive Prototype"
            className="flex-1 w-full border-0 bg-white"
          />
        </div>
      )}
    </div>
  );
}
