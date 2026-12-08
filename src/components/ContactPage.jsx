import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  PhoneCall,
  Mail,
  MessageCircle,
  MapPin,
  UserCheck,
  Sparkles
} from 'lucide-react';
import ContactSection from './ContactSection';
import OceanicWave from './OceanicWave';
import RunningBorder from './RunningBorder';
import { soundFx } from '../utils/soundEffects';

export default function ContactPage({ onBackHome, prefilledService }) {
  return (
    <div className="bg-[#fafaf9] dark:bg-zinc-950 transition-colors duration-300 select-none">
      {/* Top Dedicated Contact Us Hero & Profile Card */}
      <section className="pt-24 pb-8 sm:pt-26 sm:pb-10 lg:pt-[92px] lg:pb-8 lg:min-h-[calc(100dvh-8px)] flex flex-col justify-center">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
          {onBackHome && (
            <div className="mb-3 sm:mb-4">
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  onBackHome();
                }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-[#25A727] text-[13px] font-bold text-zinc-800 dark:text-zinc-200 transition-colors shadow-xs"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[#25A727]" />
                <span>Back to Home</span>
              </button>
            </div>
          )}

          {/* Featured Brand & Founder Contact Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="run-border-card rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xl overflow-hidden"
          >
            <RunningBorder rx={24} />
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              {/* Left (5 cols): Big Studio Logo Panel */}
              <div className="lg:col-span-5 bg-[#07292B] text-white p-6 sm:p-8 lg:p-9 flex flex-col items-center justify-center text-center h-full">
                <img
                  src="/helloworld-logo.jpg"
                  alt="Hello World Studio Logo"
                  className="w-36 h-36 sm:w-44 sm:h-44 rounded-full object-cover bg-white p-1.5 border-4 border-[#25A727] shadow-2xl mb-4 sm:mb-5"
                />
                <div className="text-2xl sm:text-3xl font-black font-display tracking-tight text-white">
                  Hello World Studio
                </div>
                <div className="text-[14px] sm:text-[15px] font-bold text-[#76dc78] mt-1">
                  Learn it. Build it. Launch it.
                </div>
                <div className="mt-3.5 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-[13px] font-bold text-zinc-200">
                  <MapPin className="w-4 h-4 text-[#25A727]" />
                  <span>Puducherry • Online Worldwide</span>
                </div>
              </div>

              {/* Right (7 cols): Marison M — Direct Contact Details */}
              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-9 space-y-4 sm:space-y-5">
                <div>
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 dark:bg-[#07292B] border border-teal-200 dark:border-[#19A12B] text-[#07292B] dark:text-[#25A727] text-[13px] font-bold uppercase tracking-wider mb-2.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#25A727]" />
                    <span>Direct Contact</span>
                  </div>
                  <h1 className="text-[32px] sm:text-[40px] lg:text-[44px] font-extrabold text-zinc-950 dark:text-white tracking-tight leading-[1.15] font-display">
                    Marison M
                  </h1>
                  <p className="mt-1 text-[15px] sm:text-[17px] font-bold text-[#19A12B] flex items-center gap-2">
                    <UserCheck className="w-5 h-5 shrink-0" />
                    <span>Technical Trainer and Developer</span>
                  </p>
                </div>

                <p className="text-[15px] sm:text-[16px] text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  Reach out directly for custom business websites, Google SEO &amp; Maps setup, or live online coding classes in Frontend, JavaScript, React, Python, FastAPI &amp; Gen AI.
                </p>

                {/* Direct Phone & Email Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <a
                    href="tel:+919342331802"
                    onClick={() => soundFx.playClick()}
                    className="p-4 rounded-2xl bg-[#fafaf9] dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 hover:border-[#25A727] transition-all flex items-center gap-3.5 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#07292B] group-hover:bg-[#25A727] text-white flex items-center justify-center shrink-0 transition-colors">
                      <PhoneCall className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[13px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                        Phone / WhatsApp
                      </div>
                      <div className="text-[15px] sm:text-[16px] font-black text-zinc-950 dark:text-white truncate">
                        +91 93423 31802
                      </div>
                    </div>
                  </a>

                  <a
                    href="mailto:helloworldstudioacademy@gmail.com"
                    onClick={() => soundFx.playClick()}
                    className="p-4 rounded-2xl bg-[#fafaf9] dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 hover:border-[#25A727] transition-all flex items-center gap-3.5 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#25A727] group-hover:bg-[#07292B] text-white flex items-center justify-center shrink-0 transition-colors">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[13px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                        Email Address
                      </div>
                      <div className="text-[14px] sm:text-[15px] font-black text-zinc-950 dark:text-white truncate">
                        helloworldstudioacademy@gmail.com
                      </div>
                    </div>
                  </a>
                </div>

                {/* Quick WhatsApp CTA */}
                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <a
                    href="https://wa.me/919342331802?text=Hi%20Marison%20M%20(Hello%20World%20Studio)!%20I%20would%20like%20to%20connect%20with%20you."
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundFx.playWaterSplash()}
                    className="px-7 py-3.5 rounded-full bg-[#25A727] hover:bg-[#19A12B] text-white font-black text-[14px] sm:text-[15px] uppercase tracking-wider inline-flex items-center gap-2 shadow-md transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Message on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <OceanicWave mode="toDark" />

      {/* Full Enquiry Form + Map */}
      <ContactSection
        prefilledService={prefilledService}
        allowModeSwitch
        siteMode={
          prefilledService &&
          [
            'Frontend Development',
            'JavaScript',
            'React',
            'Python',
            'Python Full Stack with FastAPI',
            'Python Full Stack with Gen AI'
          ].includes(prefilledService)
            ? 'academy'
            : 'studio'
        }
      />
    </div>
  );
}
