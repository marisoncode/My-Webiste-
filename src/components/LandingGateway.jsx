import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Globe,
  Code2,
  ArrowRight,
  MapPin,
  Zap,
  Terminal,
  Sparkles,
  CheckCircle2,
  Rocket,
  Layers,
  Cpu
} from 'lucide-react';
import HomeDualShowcase from './HomeDualShowcase';
import MagneticButton from './MagneticButton';
import OceanicWave from './OceanicWave';
import { soundFx } from '../utils/soundEffects';

const BLUEPRINT_STAGES = [
  {
    id: 'discover',
    step: '01',
    title: 'Goal & Roadmap',
    tag: 'Day 1 • Strategy',
    summary: 'We align on your business goals or career target and map out a clear 48-hour build or course roadmap.',
    studioOutput: 'Custom site wireframe + local keyword plan',
    studioPoints: ['Target customer & competitor layout', 'Clear page sections & CTA flow'],
    studioBadge: 'Wireframe Ready',
    academyOutput: 'Skill assessment + personalized learning track',
    academyPoints: ['1-on-1 goal check & batch fit', 'Structured syllabus from basics up'],
    academyBadge: 'Track Mapped',
    codeLines: [
      'const blueprint = initPlan({',
      '  goal: "Growth & High Conversion",',
      '  targetSpeed: "0.6s", mobileFirst: true',
      '});'
    ],
    icon: Layers
  },
  {
    id: 'build',
    step: '02',
    title: 'Design & Live Coding',
    tag: 'Build Phase',
    summary: 'Clean React UI for businesses, or live mentor-led coding sessions where students write real code daily.',
    studioOutput: 'Responsive React UI + WhatsApp lead flow',
    studioPoints: ['Mobile, tablet & desktop perfection', 'Fast contact & WhatsApp integration'],
    studioBadge: 'UI Engineered',
    academyOutput: 'Live mentor-led coding with real Git commits',
    academyPoints: ['Frontend, JS, React & Python FastAPI', 'Interactive live doubt clearing'],
    academyBadge: 'Live Coding',
    codeLines: [
      'await buildModules([',
      '  "Frontend", "JavaScript", "React",',
      '  "Python", "FastAPI", "Gen AI"',
      ']);'
    ],
    icon: Code2
  },
  {
    id: 'optimize',
    step: '03',
    title: 'SEO & Real Projects',
    tag: 'Polish & Verify',
    summary: 'Google Search & Maps optimization for brands, and deployable portfolio projects with code reviews for learners.',
    studioOutput: 'Google Search indexing + Business Maps setup',
    studioPoints: ['Technical SEO & fast Core Web Vitals', 'Local Google Business Profile ranking'],
    studioBadge: '99+ SEO Score',
    academyOutput: 'Deployable portfolio apps + code reviews',
    academyPoints: ['Production-grade full stack & AI apps', 'GitHub portfolio & mentor feedback'],
    academyBadge: 'Portfolio Ready',
    codeLines: [
      'verifyQuality({',
      '  seoScore: 99, mobileReady: true,',
      '  codeReview: "Passed", liveMentors: true',
      '});'
    ],
    icon: Cpu
  },
  {
    id: 'launch',
    step: '04',
    title: 'Launch & Scale',
    tag: 'Go Live',
    summary: 'Your website goes live in 48–72 hours bringing real leads, and learners graduate ready to ship real software.',
    studioOutput: 'Live domain in 48–72h bringing customer calls',
    studioPoints: ['Custom domain, SSL & analytics live', 'Direct enquiries via form & WhatsApp'],
    studioBadge: 'Live in 48–72h',
    academyOutput: 'Career-ready developer portfolio & confidence',
    academyPoints: ['Interview-ready projects & clarity', 'Ongoing project & career guidance'],
    academyBadge: 'Career Ready',
    codeLines: [
      'deploy("https://yourbrand.in", {',
      '  status: "LIVE_AND_GROWING",',
      '  uptime: "99.9%", leadsEnabled: true',
      '});'
    ],
    icon: Rocket
  }
];

export default function LandingGateway({ onNavigate, onOpenCounselling }) {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const activeStage = BLUEPRINT_STAGES[activeStageIndex];

  return (
    <div className="bg-[#fafaf9] dark:bg-zinc-950 transition-colors duration-300 select-none">
      {/* SECTION 1: Full-Width Split-Screen Hero with Visual Showcase + 2 Big Buttons */}
      <section className="relative pt-24 pb-8 sm:pt-26 sm:pb-10 lg:pt-[92px] lg:pb-8 lg:min-h-[calc(100dvh-8px)] flex flex-col justify-center overflow-hidden">
        {/* Ambient Studio Background Glows */}
        <div className="hidden sm:block absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full bg-teal-400/10 pointer-events-none z-0 blur-[130px]" />
        <div className="hidden sm:block absolute top-1/3 right-10 w-[650px] h-[650px] rounded-full bg-teal-400/10 pointer-events-none z-0 blur-[140px]" />

        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            {/* Left Column (6 cols): Strong Hook Headline + 2 Big Path Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="lg:col-span-6 text-left space-y-4 sm:space-y-5"
            >
              {/* Status Pill */}
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-[#25A727] animate-pulse" />
                <span className="text-[12.5px] sm:text-[13.5px] font-bold text-[#07292B] dark:text-zinc-200 tracking-wide">
                  Hello World Studio ✦ Learn it. Build it. Launch it.
                </span>
              </div>

              {/* Editorial Hook Headline */}
              <h1 className="text-[32px] sm:text-[42px] lg:text-[46px] xl:text-[52px] font-extrabold tracking-tight text-zinc-950 dark:text-white leading-[1.15] font-display">
                We Build Websites. <br />
                We Teach <span className="text-[#19A12B]">Modern Code.</span>
              </h1>

              {/* Crisp Value Prop */}
              <p className="text-[15px] sm:text-[16.5px] text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-xl">
                Custom websites, SEO &amp; Google Maps for growing businesses — plus live online coding classes in Frontend, JavaScript, React, Python, FastAPI &amp; Gen AI.
              </p>

              {/* 2 Big CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-0.5">
                <MagneticButton>
                  <a
                    href="#/studio"
                    onClick={(e) => {
                      e.preventDefault();
                      soundFx.playClick();
                      onNavigate('studio');
                    }}
                    className="px-6 py-3.5 rounded-full bg-[#07292B] hover:bg-[#25A727] text-white font-black text-[13.5px] sm:text-[14.5px] uppercase tracking-wider shadow-md hover:shadow-xl transition-all inline-flex items-center gap-2.5 group"
                  >
                    <Globe className="w-4 h-4 text-[#25A727] group-hover:text-white transition-colors" />
                    <span>Design My Website</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </MagneticButton>

                <MagneticButton>
                  <a
                    href="#/academy"
                    onClick={(e) => {
                      e.preventDefault();
                      soundFx.playClick();
                      onNavigate('academy');
                    }}
                    className="px-6 py-3.5 rounded-full bg-[#25A727] hover:bg-[#19A12B] text-white font-black text-[13.5px] sm:text-[14.5px] uppercase tracking-wider shadow-md hover:shadow-xl transition-all inline-flex items-center gap-2.5 group"
                  >
                    <Code2 className="w-4 h-4" />
                    <span>Join Coding Classes</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </MagneticButton>
              </div>

              {/* Compact Proof Strip */}
              <div className="pt-1 flex flex-wrap items-center gap-4 sm:gap-5 text-[13.5px] font-bold text-zinc-600 dark:text-zinc-300">
                <span className="inline-flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-[#25A727]" />
                  48–72h Launch
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#25A727]" />
                  Google SEO &amp; Maps
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Terminal className="w-4 h-4 text-[#25A727]" />
                  100% Live Online Training
                </span>
              </div>
            </motion.div>

            {/* Right Column (6 cols): Big Interactive 3D Dual Showcase (Studio + Academy) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-6 relative"
            >
              <HomeDualShowcase onNavigate={onNavigate} />
            </motion.div>
          </div>
        </div>
      </section>

      <OceanicWave mode="toLight" />

      {/* SECTION 2: Interactive Live Blueprint & Code-to-Launch Explorer */}
      <section className="py-14 sm:py-20 bg-white dark:bg-zinc-900 border-y border-zinc-200/70 dark:border-zinc-800/70">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50 dark:bg-[#07292B] border border-teal-200 dark:border-[#19A12B] text-[13px] font-bold uppercase tracking-wider text-[#07292B] dark:text-[#25A727] mb-3">
                <Sparkles className="w-3.5 h-3.5 text-[#25A727]" />
                <span>Interactive Execution</span>
              </div>
              <h2 className="text-3xl lg:text-[42px] font-bold text-zinc-950 dark:text-white font-display tracking-tight leading-[1.2]">
                From First Line of Code to <span className="text-[#19A12B]">Live Impact</span>
              </h2>
            </div>

            {onOpenCounselling && (
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    soundFx.playClick();
                    onOpenCounselling('studio');
                  }}
                  className="px-6 py-3 rounded-full bg-[#07292B] hover:bg-[#25A727] text-white text-[14px] sm:text-[15px] font-bold transition-colors"
                >
                  Get Free Website Quote
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundFx.playClick();
                    onOpenCounselling('academy');
                  }}
                  className="px-6 py-3 rounded-full bg-[#25A727] hover:bg-[#19A12B] text-white text-[14px] sm:text-[15px] font-bold transition-colors"
                >
                  Book Free Demo Class
                </button>
              </div>
            )}
          </div>

          {/* Interactive 4-Step Pipeline + Live Split Output Window */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
            {/* Left (5 cols): Clickable Stage Selector */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              {BLUEPRINT_STAGES.map((stage, idx) => {
                const StageIcon = stage.icon;
                const isActive = idx === activeStageIndex;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => {
                      soundFx.playClick();
                      setActiveStageIndex(idx);
                    }}
                    className={`w-full flex-1 text-left p-4 sm:px-5 sm:py-4 rounded-2xl border-2 transition-all flex items-center justify-between gap-4 ${
                      isActive
                        ? 'bg-[#07292B] border-[#25A727] text-white shadow-lg'
                        : 'bg-[#fafaf9] dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 hover:border-[#25A727] text-zinc-900 dark:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 font-mono font-black text-[14px] ${
                          isActive
                            ? 'bg-[#25A727] text-white'
                            : 'bg-teal-50 dark:bg-[#07292B] text-[#19A12B]'
                        }`}
                      >
                        {stage.step}
                      </div>
                      <div className="min-w-0">
                        <div
                          className={`text-[13px] font-bold uppercase tracking-wider ${
                            isActive ? 'text-[#76dc78]' : 'text-[#19A12B]'
                          }`}
                        >
                          {stage.tag}
                        </div>
                        <div className="text-[16px] sm:text-[18px] font-bold font-display truncate">
                          {stage.title}
                        </div>
                      </div>
                    </div>
                    <StageIcon
                      className={`w-5 h-5 shrink-0 ${
                        isActive ? 'text-[#25A727]' : 'text-zinc-400'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right (7 cols): Interactive Blueprint & Live Outcome Console (Matched Height) */}
            <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-xl overflow-hidden flex flex-col justify-between">
              {/* Top Console Window Chrome & Step Progress Bar */}
              <div className="bg-[#07292B] text-white px-5 py-3 border-b border-white/10">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-300" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#25A727]" />
                    <span className="ml-1.5 px-2.5 py-0.5 rounded-md bg-white/10 font-mono text-[12px] text-[#76dc78] font-semibold">
                      stage-{activeStage.step}/{activeStage.id}
                    </span>
                  </div>

                  {/* Interactive 4-Step Progress Dots */}
                  <div className="flex items-center gap-1.5">
                    {BLUEPRINT_STAGES.map((st, idx) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => {
                          soundFx.playClick();
                          setActiveStageIndex(idx);
                        }}
                        aria-label={`Jump to ${st.title}`}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          idx === activeStageIndex
                            ? 'w-6 bg-[#25A727]'
                            : idx < activeStageIndex
                            ? 'w-2.5 bg-[#76dc78]/70'
                            : 'w-2.5 bg-white/20 hover:bg-white/40'
                        }`}
                      />
                    ))}
                    <span className="ml-1.5 text-[12px] font-bold text-[#76dc78]">
                      {Math.round(((activeStageIndex + 1) / BLUEPRINT_STAGES.length) * 100)}%
                    </span>
                  </div>
                </div>
              </div>

              {/* Stage Content Area */}
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3.5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStage.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-3"
                  >
                    {/* Active Stage Title Row */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-[#07292B] text-[#76dc78] flex items-center justify-center shrink-0">
                          <activeStage.icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#19A12B]">
                            Step {activeStage.step} • {activeStage.tag}
                          </div>
                          <h3 className="text-lg sm:text-xl font-black text-zinc-950 dark:text-white font-display leading-tight">
                            {activeStage.title}
                          </h3>
                        </div>
                      </div>
                      <span className="text-[12.5px] font-medium text-zinc-500 dark:text-zinc-400 hidden sm:inline max-w-[260px] text-right truncate">
                        {activeStage.summary}
                      </span>
                    </div>

                    {/* Clean Multi-Line Code Terminal */}
                    <div className="p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800 font-mono text-[12px] sm:text-[12.5px] leading-relaxed text-zinc-200">
                      {activeStage.codeLines.map((line, i) => (
                        <div key={i} className="whitespace-pre-wrap break-words">
                          <span className="text-zinc-600 select-none mr-2.5">{i + 1}</span>
                          <span className={i === 0 || i === activeStage.codeLines.length - 1 ? 'text-[#76dc78]' : 'text-zinc-200'}>
                            {line}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Dual Rich Outcome Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="p-3.5 rounded-2xl bg-[#07292B] text-white border border-[#25A727]/40 flex flex-col justify-between gap-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-wider text-[#76dc78]">
                            <Globe className="w-3.5 h-3.5" />
                            Web Studio
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-[#25A727] text-white text-[10.5px] font-extrabold">
                            {activeStage.studioBadge}
                          </span>
                        </div>
                        <p className="text-[13.5px] font-bold text-white leading-snug">
                          {activeStage.studioOutput}
                        </p>
                      </div>

                      <div className="p-3.5 rounded-2xl bg-[#fafaf9] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between gap-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-wider text-[#19A12B]">
                            <Code2 className="w-3.5 h-3.5" />
                            Academy
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-teal-50 dark:bg-[#07292B] border border-teal-200 dark:border-[#19A12B] text-[#07292B] dark:text-[#76dc78] text-[10.5px] font-extrabold">
                            {activeStage.academyBadge}
                          </span>
                        </div>
                        <p className="text-[13.5px] font-bold text-zinc-950 dark:text-white leading-snug">
                          {activeStage.academyOutput}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Bottom Action Footer */}
                <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-[12.5px] font-semibold text-zinc-600 dark:text-zinc-300">
                    <CheckCircle2 className="w-4 h-4 text-[#25A727] shrink-0" />
                    <span>Real studio engineering in every website &amp; live class</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href="#/studio"
                      onClick={(e) => {
                        e.preventDefault();
                        soundFx.playClick();
                        onNavigate('studio');
                      }}
                      className="px-3.5 py-1.5 rounded-full bg-[#07292B] hover:bg-[#25A727] text-white text-[12px] font-bold transition-colors inline-flex items-center gap-1"
                    >
                      <span>Web Studio</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href="#/academy"
                      onClick={(e) => {
                        e.preventDefault();
                        soundFx.playClick();
                        onNavigate('academy');
                      }}
                      className="px-3.5 py-1.5 rounded-full bg-[#25A727] hover:bg-[#19A12B] text-white text-[12px] font-bold transition-colors inline-flex items-center gap-1"
                    >
                      <span>Academy</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
