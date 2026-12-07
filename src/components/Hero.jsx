import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, 
  ArrowLeft,
  MessageCircle,
  Play,
  Code2,
  Terminal,
  Cpu,
  Layers
} from 'lucide-react';
import HeroDesignSeoShowcase from './HeroDesignSeoShowcase';
import CourseLogo from './CourseLogo';
import MagneticButton from './MagneticButton';
import { soundFx } from '../utils/soundEffects';

const ACADEMY_TRACKS = [
  { id: 'frontend', title: 'Frontend Development', topics: 'HTML5 • CSS3 • Tailwind CSS' },
  { id: 'javascript', title: 'JavaScript', topics: 'ES6+ • DOM • Async APIs' },
  { id: 'react', title: 'React', topics: 'Components • Hooks • Routing' },
  { id: 'python', title: 'Python', topics: 'Core Python • OOP • Logic' },
  { id: 'python-fastapi', title: 'Python Full Stack + FastAPI', topics: 'Python • FastAPI • Databases' },
  { id: 'python-genai', title: 'Python Full Stack + Gen AI', topics: 'FastAPI • LLMs • AI Apps' }
];

export default function Hero({ onOpenQuote, siteMode = 'studio', onSelectMode, onBackHome }) {
  const isAcademy = siteMode === 'academy';

  return (
    <section id="hero" className="relative pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20 overflow-hidden bg-[#fafaf9] dark:bg-zinc-950 flex flex-col justify-center select-none transition-colors duration-300">
      
      {/* 1. Ambient Studio Background Glows (Hidden on small mobile for clean layout) */}
      <div className="hidden sm:block absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full bg-teal-400/10 pointer-events-none z-0 blur-[130px]" />
      <div className="hidden sm:block absolute top-1/3 right-10 w-[650px] h-[650px] rounded-full bg-emerald-400/10 pointer-events-none z-0 blur-[140px]" />

      {/* Responsive Full-Width Container */}
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 relative z-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={siteMode}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            {/* Left Column (6 cols): Compact Page Nav + Editorial Headlines & Action CTAs */}
            <div className="lg:col-span-6 text-left space-y-5 sm:space-y-6">
              {(onBackHome || onSelectMode) && (
                <div className="flex flex-wrap items-center gap-2.5">
                  {onBackHome && (
                    <button
                      type="button"
                      onClick={() => {
                        soundFx.playClick();
                        onBackHome();
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-[#25A727] text-[13px] font-bold text-zinc-700 dark:text-zinc-200 transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5 text-[#25A727]" />
                      <span>Home</span>
                    </button>
                  )}
                  {onSelectMode && (
                    <button
                      type="button"
                      onClick={() => {
                        soundFx.playClick();
                        onSelectMode(isAcademy ? 'studio' : 'academy');
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-teal-700 hover:bg-teal-600 text-white text-[13px] font-bold transition-colors"
                    >
                      <span>{isAcademy ? 'Switch to Web Studio' : 'Switch to Academy'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              )}
              
              {/* Status Pill */}
              <div
                className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-[#25A727] transition-all cursor-pointer group shadow-xs"
                onClick={() => {
                  const el = document.getElementById('services');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                onMouseEnter={() => soundFx.playPop()}
              >
                <span className="w-2 h-2 rounded-full bg-[#25A727] animate-pulse" />
                <span className="text-[13px] font-bold text-[#07292B] dark:text-zinc-200 tracking-wide font-sans">
                  {isAcademy
                    ? 'Hello World Academy ✦ 100% Live Online Classes'
                    : 'Hello World Studio ✦ Web Design, SEO & Maps'}
                </span>
              </div>

              {/* Uniform Display Headline (Matches Home Hero) */}
              <h1 className="text-[36px] md:text-[52px] font-extrabold tracking-tight text-zinc-950 dark:text-white leading-[1.2] font-display">
                {isAcademy ? (
                  <>
                    Learn Coding Live. <br />
                    <span className="text-[#19A12B]">Build Real Projects.</span>
                  </>
                ) : (
                  <>
                    We Design Websites <br />
                    <span className="text-[#19A12B]">That Bring You Clients.</span>
                  </>
                )}
              </h1>

              {/* Subtitle */}
              <p className="text-[16px] sm:text-[17px] text-zinc-600 dark:text-zinc-300 max-w-xl leading-relaxed font-normal">
                {isAcademy
                  ? 'Live online coding classes in Frontend Development, JavaScript, React, Python, Python Full Stack with FastAPI, and Python Full Stack with Gen AI.'
                  : 'Custom websites, focused landing pages, Google SEO, and Business Profile setup — everything your brand needs to stand out and get discovered online, starting at ₹999.'}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <MagneticButton>
                  <button
                    onClick={() => {
                      soundFx.playWaterSplash();
                      const el = document.getElementById('contact');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    onMouseEnter={() => soundFx.playPop()}
                    className="px-8 py-3.5 rounded-full bg-teal-700 hover:bg-teal-600 text-white font-black text-[14px] sm:text-[15px] uppercase tracking-wider flex items-center gap-2 group shadow-lg shadow-[#25A727]/20 hover:-translate-y-0.5 hover:scale-[1.02] active:scale-[0.98] transition-all"
                  >
                    <span>{isAcademy ? 'Join Online Class' : "Let's Build Something"}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </MagneticButton>

                <MagneticButton>
                  <button
                    onClick={() => {
                      soundFx.playClick();
                      const el = document.getElementById('services');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    onMouseEnter={() => soundFx.playPop()}
                    className="px-7 py-3.5 rounded-full bg-white hover:bg-zinc-50 text-zinc-900 font-bold text-[14px] sm:text-[15px] border border-zinc-200 hover:border-teal-500 shadow-xs transition-all flex items-center gap-2 group"
                  >
                    <Play className="w-3.5 h-3.5 fill-teal-600 text-teal-600 group-hover:scale-110 transition-transform" />
                    <span>{isAcademy ? 'Explore Courses' : 'Explore Our Services'}</span>
                  </button>
                </MagneticButton>

                <MagneticButton>
                  <a
                    href="https://wa.me/919342331802?text=Hello%20Hello%20World%20Studio!"
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => soundFx.playPop()}
                    className="px-6 py-3.5 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-[14px] sm:text-[15px] border border-emerald-300 shadow-xs transition-all flex items-center gap-2 group"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-600" />
                    <span>WhatsApp: 9342331802</span>
                  </a>
                </MagneticButton>
              </div>

              {/* Bottom Row: Scroll to Explore & Guarantee */}
              <div className="pt-4 flex flex-wrap items-center gap-6">
                <div className="flex items-center gap-2 text-[13px] font-semibold text-slate-500">
                  <span className="w-4 h-6 rounded-full border-2 border-slate-400 flex items-start justify-center p-1">
                    <span className="w-1 h-1.5 rounded-full bg-cyan-600 animate-bounce" />
                  </span>
                  <span>Scroll to explore</span>
                </div>

                <div
                  onClick={() => soundFx.playWaterSplash()}
                  className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs hover:scale-105 cursor-pointer group transition-all"
                >
                  <span className="text-[13px] font-extrabold text-zinc-900 dark:text-zinc-100">
                    {isAcademy ? '100% Practical Live Coding' : '100% Happy Clients Guarantee'}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                </div>
              </div>
            </div>

            {/* Right Column (6 cols): Website 3D Showcase OR Clean Academy 4-Track Syllabus List */}
            <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end w-full">
              {isAcademy ? (
                <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {ACADEMY_TRACKS.map((track, idx) => (
                    <motion.div
                      key={track.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: idx * 0.05 }}
                      onClick={() => {
                        soundFx.playClick();
                        document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="h-full min-h-[96px] p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-[#25A727] shadow-xs hover:shadow-md transition-all cursor-pointer flex items-center justify-between gap-3 group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-11 h-11 p-2 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center shrink-0">
                          <CourseLogo id={track.id} className="w-7 h-7" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[14px] font-black text-zinc-950 dark:text-white font-display leading-snug">
                            {track.title}
                          </div>
                          <div className="text-[13px] text-zinc-600 dark:text-zinc-300 truncate mt-0.5">
                            {track.topics}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-[#25A727] group-hover:translate-x-1 transition-all shrink-0" />
                    </motion.div>
                  ))}
                </div>
              ) : (
                <HeroDesignSeoShowcase />
              )}
            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
