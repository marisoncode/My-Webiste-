import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Globe,
  Code2,
  ArrowRight,
  Search,
  MapPin,
  MessageCircle,
  Terminal,
  Cpu,
  Layers,
  CheckCircle2,
  Zap
} from 'lucide-react';
import TiltCard from './TiltCard';
import RunningBorder from './RunningBorder';
import { soundFx } from '../utils/soundEffects';

export default function HomeDualShowcase({ onNavigate }) {
  const [activeTab, setActiveTab] = useState('studio');
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveTab((prev) => (prev === 'studio' ? 'academy' : 'studio'));
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const isStudio = activeTab === 'studio';

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full"
    >
      <TiltCard
        tiltDegree={6}
        className="run-border-card rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xl overflow-hidden"
      >
        <RunningBorder rx={24} />

        {/* Interactive Tab Switcher Header */}
        <div className="p-4 sm:p-5 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-2 bg-zinc-50/70 dark:bg-zinc-950/60">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#16B83B]" />
          </div>

          <div className="inline-flex p-1 rounded-full bg-zinc-200/70 dark:bg-zinc-800">
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                setActiveTab('studio');
              }}
              className={`px-3.5 py-1.5 rounded-full text-sm font-black transition-all flex items-center gap-1.5 ${
                isStudio
                  ? 'bg-[#06383B] text-white shadow-xs'
                  : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white'
              }`}
            >
              <Globe className="w-3.5 h-3.5 text-[#16B83B]" />
              <span>Web Studio</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                setActiveTab('academy');
              }}
              className={`px-3.5 py-1.5 rounded-full text-sm font-black transition-all flex items-center gap-1.5 ${
                !isStudio
                  ? 'bg-[#16B83B] text-white shadow-xs'
                  : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Coding Academy</span>
            </button>
          </div>
        </div>

        {/* Dynamic Dual Preview Body */}
        <div className="p-5 sm:p-7">
          <AnimatePresence mode="wait">
            {isStudio ? (
              <motion.div
                key="studio-preview"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-5"
              >
                {/* Mini Website & Google Rank Visual */}
                <div className="p-4 sm:p-5 rounded-2xl bg-[#06383B] text-white">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="px-3 py-1 rounded-full bg-white/10 text-xs font-mono text-zinc-200 truncate">
                      https://yourbusiness.in
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#16B83B] text-white text-sm font-black shrink-0">
                      Starts ₹999
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { icon: Zap, label: 'Load Speed', val: '0.6s' },
                      { icon: Search, label: 'Google SEO', val: 'Indexed' },
                      { icon: MapPin, label: 'Google Maps', val: 'Verified' }
                    ].map((stat) => {
                      const StatIcon = stat.icon;
                      return (
                        <div
                          key={stat.label}
                          className="p-3 rounded-xl bg-white/10 border border-white/10 text-left"
                        >
                          <StatIcon className="w-4 h-4 text-[#16B83B] mb-1.5" />
                          <div className="text-sm text-zinc-300 font-semibold">{stat.label}</div>
                          <div className="text-sm font-black text-white">{stat.val}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Studio Summary + Direct Link */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                  <div>
                    <div className="text-sm font-black uppercase tracking-wider text-[#087B43]">
                      For Business Owners
                    </div>
                    <h3 className="text-lg font-black text-zinc-950 dark:text-white font-display">
                      Custom Sites, SEO &amp; WhatsApp Leads
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      soundFx.playClick();
                      onNavigate('studio');
                    }}
                    className="px-5 py-2.5 rounded-full bg-brand-gradient hover:brightness-105 text-white text-sm font-black uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors shrink-0"
                  >
                    <span>Explore Studio</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="academy-preview"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-5"
              >
                {/* Mini Live Code Terminal Visual */}
                <div className="p-4 sm:p-5 rounded-2xl bg-zinc-950 text-white border border-zinc-800">
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400">
                      <Terminal className="w-3.5 h-3.5 text-[#16B83B]" />
                      <span>live-batch.jsx</span>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#06383B] border border-[#16B83B]/40 text-[#16B83B] text-sm font-black">
                      100% Live Online
                    </span>
                  </div>

                  <div className="font-mono text-xs space-y-1.5 text-zinc-300 bg-zinc-900/90 p-3.5 rounded-xl border border-zinc-800">
                    <div>
                      <span className="text-[#16B83B]">const</span> track = [
                      <span className="text-white">"Frontend &amp; JS"</span>,{' '}
                      <span className="text-white">"React &amp; MERN"</span>];
                    </div>
                    <div>
                      <span className="text-[#16B83B]">const</span> next = [
                      <span className="text-white">"Python"</span>,{' '}
                      <span className="text-white">"Generative AI"</span>];
                    </div>
                    <div className="text-zinc-400 flex items-center gap-1.5 pt-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#16B83B]" />
                      <span>Build real apps with live mentor feedback</span>
                    </div>
                  </div>
                </div>

                {/* Academy Summary + Direct Link */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                  <div>
                    <div className="text-sm font-black uppercase tracking-wider text-[#087B43]">
                      For Students &amp; Learners
                    </div>
                    <h3 className="text-lg font-black text-zinc-950 dark:text-white font-display">
                      Frontend, MERN, Python &amp; Gen AI
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      soundFx.playClick();
                      onNavigate('academy');
                    }}
                    className="px-5 py-2.5 rounded-full bg-[#16B83B] hover:bg-[#06383B] text-white text-sm font-black uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors shrink-0"
                  >
                    <span>Explore Academy</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom Unified Capabilities Strip */}
          <div className="mt-5 pt-4 border-t border-zinc-100 dark:border-zinc-800 grid grid-cols-3 gap-2 text-center">
            <div className="px-2 py-1.5 rounded-xl bg-zinc-50 dark:bg-zinc-950">
              <Layers className="w-4 h-4 text-[#16B83B] mx-auto mb-1" />
              <div className="text-sm font-bold text-zinc-700 dark:text-zinc-300">Real Projects</div>
            </div>
            <div className="px-2 py-1.5 rounded-xl bg-zinc-50 dark:bg-zinc-950">
              <MessageCircle className="w-4 h-4 text-[#16B83B] mx-auto mb-1" />
              <div className="text-sm font-bold text-zinc-700 dark:text-zinc-300">Direct Mentors</div>
            </div>
            <div className="px-2 py-1.5 rounded-xl bg-zinc-50 dark:bg-zinc-950">
              <Cpu className="w-4 h-4 text-[#16B83B] mx-auto mb-1" />
              <div className="text-sm font-bold text-zinc-700 dark:text-zinc-300">Modern Tech</div>
            </div>
          </div>
        </div>
      </TiltCard>
    </div>
  );
}
