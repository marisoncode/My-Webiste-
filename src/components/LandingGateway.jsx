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
    tag: 'Day 1',
    studioOutput: 'Custom site wireframe + local keyword plan',
    academyOutput: 'Skill assessment + personalized learning track',
    codeLine: 'const plan = initBlueprint({ goal: "Growth", speed: "0.6s" });',
    icon: Layers
  },
  {
    id: 'build',
    step: '02',
    title: 'Design & Live Coding',
    tag: 'Build Phase',
    studioOutput: 'Responsive React UI + WhatsApp lead flow',
    academyOutput: 'Live mentor-led coding with real Git commits',
    codeLine: 'await buildModule(["Frontend", "JavaScript", "React", "Python", "FastAPI", "GenAI"]);',
    icon: Code2
  },
  {
    id: 'optimize',
    step: '03',
    title: 'SEO & Real Projects',
    tag: 'Polish',
    studioOutput: 'Google Search indexing + Business Maps setup',
    academyOutput: 'Deployable portfolio apps + code reviews',
    codeLine: 'optimize({ seoScore: 99, mobileReady: true, liveMentors: true });',
    icon: Cpu
  },
  {
    id: 'launch',
    step: '04',
    title: 'Launch & Scale',
    tag: 'Go Live',
    studioOutput: 'Live domain in 48–72h bringing customer calls',
    academyOutput: 'Career-ready developer portfolio & confidence',
    codeLine: 'deploy("https://yourbrand.in", { status: "LIVE_AND_GROWING" });',
    icon: Rocket
  }
];

export default function LandingGateway({ onNavigate, onOpenCounselling }) {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const activeStage = BLUEPRINT_STAGES[activeStageIndex];

  return (
    <div className="bg-[#fafaf9] dark:bg-zinc-950 transition-colors duration-300 select-none">
      {/* SECTION 1: Full-Width Split-Screen Hero with Visual Showcase + 2 Big Buttons */}
      <section className="relative pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20 overflow-hidden">
        {/* Ambient Studio Background Glows */}
        <div className="hidden sm:block absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full bg-teal-400/10 pointer-events-none z-0 blur-[130px]" />
        <div className="hidden sm:block absolute top-1/3 right-10 w-[650px] h-[650px] rounded-full bg-teal-400/10 pointer-events-none z-0 blur-[140px]" />

        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column (6 cols): Strong Hook Headline + 2 Big Path Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="lg:col-span-6 text-left space-y-5 sm:space-y-6"
            >
              {/* Status Pill */}
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-[#25A727] animate-pulse" />
                <span className="text-[13px] sm:text-[14px] font-bold text-[#07292B] dark:text-zinc-200 tracking-wide">
                  Hello World Studio ✦ Learn it. Build it. Launch it.
                </span>
              </div>

              {/* Editorial Hook Headline */}
              <h1 className="text-[36px] md:text-[52px] font-extrabold tracking-tight text-zinc-950 dark:text-white leading-[1.2] font-display">
                We Build Websites. <br />
                We Teach <span className="text-[#19A12B]">Modern Code.</span>
              </h1>

              {/* Crisp Value Prop */}
              <p className="text-[16px] sm:text-[17px] text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-xl">
                Custom websites, SEO &amp; Google Maps starting at <strong className="text-zinc-950 dark:text-white">₹999</strong> for businesses — plus live online coding classes in Frontend, JavaScript, React, Python, FastAPI &amp; Gen AI.
              </p>

              {/* 2 Big CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <MagneticButton>
                  <a
                    href="#/studio"
                    onClick={(e) => {
                      e.preventDefault();
                      soundFx.playClick();
                      onNavigate('studio');
                    }}
                    className="px-7 py-4 rounded-full bg-[#07292B] hover:bg-[#25A727] text-white font-black text-[14px] sm:text-[15px] uppercase tracking-wider shadow-md hover:shadow-xl transition-all inline-flex items-center gap-2.5 group"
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
                    className="px-7 py-4 rounded-full bg-[#25A727] hover:bg-[#19A12B] text-white font-black text-[14px] sm:text-[15px] uppercase tracking-wider shadow-md hover:shadow-xl transition-all inline-flex items-center gap-2.5 group"
                  >
                    <Code2 className="w-4 h-4" />
                    <span>Join Coding Classes</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </MagneticButton>
              </div>

              {/* Compact Proof Strip */}
              <div className="pt-2 flex flex-wrap items-center gap-5 text-[14px] font-bold text-zinc-600 dark:text-zinc-300">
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
            <div className="lg:col-span-5 flex flex-col justify-between gap-3">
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
                    className={`w-full text-left p-4 sm:p-5 rounded-2xl border-2 transition-all flex items-center justify-between gap-4 ${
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

            {/* Right (7 cols): Live Split Code + Dual Outcome Console */}
            <div className="lg:col-span-7 rounded-3xl bg-zinc-950 text-white border border-zinc-800 p-6 sm:p-8 flex flex-col justify-between shadow-xl">
              <div>
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-zinc-800">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-zinc-700" />
                    <span className="w-3 h-3 rounded-full bg-zinc-700" />
                    <span className="w-3 h-3 rounded-full bg-[#25A727]" />
                    <span className="ml-2 text-[13px] font-mono text-zinc-400">
                      helloworld-studio://{activeStage.id}
                    </span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#07292B] border border-[#25A727]/40 text-[#25A727] text-[13px] font-bold">
                    Stage {activeStage.step} / 04
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStage.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="mt-6 space-y-6"
                  >
                    {/* Live Code Line */}
                    <div className="p-4 sm:p-5 rounded-2xl bg-zinc-900 border border-zinc-800 font-mono text-[14px] sm:text-[15px] text-[#76dc78] overflow-x-auto">
                      <span className="text-zinc-500 select-none mr-2">&gt;</span>
                      {activeStage.codeLine}
                    </div>

                    {/* Dual Live Outcomes */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-5 rounded-2xl bg-[#07292B]/60 border border-[#25A727]/30">
                        <div className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-wider text-[#25A727] mb-2">
                          <Globe className="w-4 h-4" />
                          <span>Client Website Output</span>
                        </div>
                        <p className="text-[15px] font-semibold text-white leading-relaxed">
                          {activeStage.studioOutput}
                        </p>
                      </div>

                      <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800">
                        <div className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-wider text-[#25A727] mb-2">
                          <Code2 className="w-4 h-4" />
                          <span>Student Learning Output</span>
                        </div>
                        <p className="text-[15px] font-semibold text-white leading-relaxed">
                          {activeStage.academyOutput}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-6 pt-5 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-[14px] font-semibold text-zinc-300">
                  <CheckCircle2 className="w-4 h-4 text-[#25A727] shrink-0" />
                  <span>Real studio engineering applied to every website &amp; class</span>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href="#/studio"
                    onClick={(e) => {
                      e.preventDefault();
                      soundFx.playClick();
                      onNavigate('studio');
                    }}
                    className="text-[14px] font-bold text-[#25A727] hover:text-white transition-colors inline-flex items-center gap-1"
                  >
                    <span>Web Studio</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <span className="text-zinc-700">|</span>
                  <a
                    href="#/academy"
                    onClick={(e) => {
                      e.preventDefault();
                      soundFx.playClick();
                      onNavigate('academy');
                    }}
                    className="text-[14px] font-bold text-[#25A727] hover:text-white transition-colors inline-flex items-center gap-1"
                  >
                    <span>Academy</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
