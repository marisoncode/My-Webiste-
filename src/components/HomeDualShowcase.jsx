import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  Globe,
  Code2,
  ArrowRight,
  Zap,
  TrendingUp,
  CheckCircle2,
  Monitor,
  Tablet,
  Smartphone,
  Terminal,
  Cpu,
  Layers
} from 'lucide-react';
import RunningBorder from './RunningBorder';
import { soundFx } from '../utils/soundEffects';

const DEVICES = [
  { id: 'mobile', label: 'Mobile', widthClass: 'w-[235px] max-w-full', badge: '375px', icon: Smartphone },
  { id: 'tablet', label: 'Tab', widthClass: 'w-[82%] max-w-full', badge: '768px', icon: Tablet },
  { id: 'desktop', label: 'Desktop', widthClass: 'w-full', badge: '1440px', icon: Monitor }
];

export default function HomeDualShowcase({ onNavigate }) {
  const [activeTab, setActiveTab] = useState('studio');
  const [deviceIdx, setDeviceIdx] = useState(2);
  const [isHovered, setIsHovered] = useState(false);

  const stageRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 20 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);

  useEffect(() => {
    if (isHovered) return undefined;
    const timer = setInterval(() => {
      setDeviceIdx((prev) => (prev + 1) % DEVICES.length);
    }, 2400);
    return () => clearInterval(timer);
  }, [isHovered]);

  const handleMouseMove = (e) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const currentDevice = DEVICES[deviceIdx];

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative w-full py-2 perspective-[1200px] select-none"
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="run-border-card relative rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden"
      >
        <RunningBorder rx={24} />

        {/* Browser Window Chrome Header */}
        <div className="px-4 sm:px-5 py-3 bg-zinc-50 dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#25A727]" />
            <span className="ml-1.5 px-2.5 py-0.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[12px] font-semibold text-zinc-700 dark:text-zinc-300">
              helloworldstudio.in
            </span>
          </div>

          {/* Interactive Mode Tabs */}
          <div className="inline-flex p-1 rounded-full bg-zinc-200/80 dark:bg-zinc-800">
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                setActiveTab('studio');
              }}
              className={`px-3 py-1 rounded-full text-[12.5px] font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'studio'
                  ? 'bg-[#07292B] text-white shadow-xs'
                  : 'text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white'
              }`}
            >
              <Globe className="w-3.5 h-3.5 text-[#25A727]" />
              <span>Web Studio</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                setActiveTab('academy');
              }}
              className={`px-3 py-1 rounded-full text-[12.5px] font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'academy'
                  ? 'bg-[#25A727] text-white shadow-xs'
                  : 'text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Academy</span>
            </button>
          </div>
        </div>

        {/* Main 3D Stage Body (Fixed-Height Stage Prevents Outer Card Resizing) */}
        <div className="p-4 sm:p-5 space-y-3.5">
          <div className="h-[222px] sm:h-[226px] overflow-hidden">
            <AnimatePresence mode="wait">
              {activeTab === 'studio' ? (
                <motion.div
                  key="studio-stage"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  transition={{ duration: 0.22 }}
                  className="h-full flex flex-col justify-between gap-2.5"
                >
                  {/* Device Selector Bar */}
                  <div className="flex items-center justify-between gap-2 shrink-0">
                    <span className="text-[12.5px] font-bold text-[#19A12B] uppercase tracking-wider truncate">
                      Responsive Preview • {currentDevice.badge}
                    </span>
                    <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-950 p-1 rounded-full border border-zinc-200 dark:border-zinc-800 shrink-0">
                      {DEVICES.map((dev, idx) => {
                        const DevIcon = dev.icon;
                        const active = idx === deviceIdx;
                        return (
                          <button
                            key={dev.id}
                            type="button"
                            onClick={() => {
                              soundFx.playClick();
                              setDeviceIdx(idx);
                            }}
                            className={`px-2.5 py-0.5 rounded-full text-[12.5px] font-bold flex items-center gap-1 transition-colors ${
                              active
                                ? 'bg-[#07292B] text-white'
                                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                            }`}
                          >
                            <DevIcon className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">{dev.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Fixed-Height Canvas: Only the Inner Card Changes Width */}
                  <div className="flex-1 min-h-0 rounded-2xl bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 p-3 flex items-center justify-center overflow-hidden">
                    <div
                      className={`bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl shadow-sm p-3 sm:p-3.5 transition-all duration-500 overflow-hidden ${currentDevice.widthClass}`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="px-2 py-0.5 rounded-full bg-teal-50 dark:bg-[#07292B] border border-teal-200 dark:border-[#19A12B] text-[11.5px] font-bold text-[#07292B] dark:text-[#25A727] whitespace-nowrap">
                          Custom UI
                        </span>
                        <span className="text-[11.5px] font-bold text-zinc-500 dark:text-zinc-400 whitespace-nowrap">
                          48–72h Launch
                        </span>
                      </div>
                      <div className="text-[15px] sm:text-[17px] font-black text-zinc-950 dark:text-white font-display leading-snug">
                        Crafted to <span className="text-[#19A12B]">Convert</span> Visitors.
                      </div>
                      <p className="mt-1 text-[12.5px] sm:text-[13px] text-zinc-600 dark:text-zinc-300 leading-snug line-clamp-2">
                        Custom React UI, Google Search SEO &amp; Maps setup built for client leads.
                      </p>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="academy-stage"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.22 }}
                  className="h-full flex flex-col justify-between gap-2.5"
                >
                  {/* Live Code Classroom Header */}
                  <div className="flex items-center justify-between gap-2 shrink-0">
                    <span className="text-[12.5px] font-bold text-[#19A12B] uppercase tracking-wider flex items-center gap-1.5">
                      <Terminal className="w-4 h-4" />
                      <span>Live Mentor Classroom</span>
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-teal-50 dark:bg-[#07292B] border border-teal-200 dark:border-[#19A12B] text-[12px] font-bold text-[#07292B] dark:text-[#25A727]">
                      100% Online
                    </span>
                  </div>

                  {/* Live Coding Canvas */}
                  <div className="flex-1 min-h-0 rounded-2xl bg-zinc-950 border border-zinc-800 p-3.5 sm:p-4 flex flex-col justify-between text-white overflow-hidden">
                    <div className="font-mono text-[13px] sm:text-[13.5px] space-y-1.5 text-zinc-300">
                      <div className="truncate">
                        <span className="text-[#25A727]">const</span> ui = [
                        <span className="text-white">"Frontend"</span>,{' '}
                        <span className="text-white">"JavaScript"</span>,{' '}
                        <span className="text-white">"React"</span>];
                      </div>
                      <div className="truncate">
                        <span className="text-[#25A727]">const</span> stack = [
                        <span className="text-white">"Python"</span>,{' '}
                        <span className="text-white">"FastAPI"</span>,{' '}
                        <span className="text-white">"Gen AI"</span>];
                      </div>
                    </div>
                    <div className="pt-2.5 mt-2 border-t border-zinc-800 flex flex-wrap gap-1.5">
                      {[
                        { icon: Code2, label: 'Live Doubt Clearing' },
                        { icon: Layers, label: 'Portfolio Projects' },
                        { icon: Cpu, label: 'Real AI Tools' }
                      ].map((tag) => {
                        const TagIcon = tag.icon;
                        return (
                          <span
                            key={tag.label}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-[12px] font-semibold text-zinc-200"
                          >
                            <TagIcon className="w-3.5 h-3.5 text-[#25A727]" />
                            {tag.label}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Dynamic Metrics Strip (Matches Selected Tab) */}
          <div className="grid grid-cols-3 gap-2.5">
            {(activeTab === 'studio'
              ? [
                  { icon: Zap, val: '0.6s', label: 'Site Speed' },
                  { icon: TrendingUp, val: '99+', label: 'SEO Score' },
                  { icon: CheckCircle2, val: '48–72h', label: 'Fast Launch' }
                ]
              : [
                  { icon: Terminal, val: '100% Live', label: 'Online Classes' },
                  { icon: CheckCircle2, val: '1-on-1', label: 'Doubt Clearing' },
                  { icon: Layers, val: '6 Courses', label: 'Real Projects' }
                ]
            ).map((metric) => {
              const MetricIcon = metric.icon;
              return (
                <div
                  key={metric.label}
                  className="p-2.5 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-center"
                >
                  <MetricIcon className="w-3.5 h-3.5 text-[#25A727] mx-auto mb-0.5" />
                  <div className="text-[15px] sm:text-base font-black text-zinc-950 dark:text-white font-display leading-tight">
                    {metric.val}
                  </div>
                  <div className="text-[12px] font-semibold text-zinc-600 dark:text-zinc-300">
                    {metric.label}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Direct Route Strip */}
          <div className="pt-2.5 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2.5">
            <span className="text-[12.5px] sm:text-[13px] font-semibold text-zinc-600 dark:text-zinc-300">
              Puducherry Studio &amp; Online Academy
            </span>
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                onNavigate(activeTab === 'studio' ? 'studio' : 'academy');
              }}
              className="px-4 py-1.5 rounded-full bg-[#07292B] hover:bg-[#25A727] text-white text-[12.5px] sm:text-[13px] font-bold inline-flex items-center gap-1.5 transition-colors"
            >
              <span>{activeTab === 'studio' ? 'Open Web Studio' : 'Open Academy'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
