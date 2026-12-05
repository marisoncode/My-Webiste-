import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Sparkles, MessageCircle, CheckCircle2, GraduationCap, Globe } from 'lucide-react';
import { soundFx } from '../utils/soundEffects';

export default function FreeCounsellingModal({ isOpen, onClose, initialMode = 'academy', initialTopic = '' }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState(
    initialTopic || (initialMode === 'academy' ? 'Frontend & JavaScript' : 'Website Design & SEO')
  );
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTopic(initialTopic || (initialMode === 'academy' ? 'Frontend & JavaScript' : 'Website Design & SEO'));
      setSent(false);
    }
  }, [isOpen, initialMode, initialTopic]);

  const WHATSAPP_NUMBER = '917305431802';
  const isAcademy = initialMode === 'academy';

  const handleSubmit = (e) => {
    e.preventDefault();
    soundFx.playPop();
    const text = encodeURIComponent(
      `Hi Hello World Studio! I would like ${
        isAcademy
          ? 'FREE Career Counselling, Course Syllabus & Fee Structure'
          : 'a FREE Website Consultation & Quote'
      }.\n\nName: ${name || 'Visitor'}\nPhone/WhatsApp: ${phone || 'Not provided'}\nInterest: ${topic}`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl p-6 sm:p-8 relative"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-300 flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 dark:bg-[#06383B] border border-sky-200 dark:border-[#087B43] text-sm font-bold uppercase tracking-wider text-[#06383B] dark:text-[#16B83B] mb-4">
              {isAcademy ? <GraduationCap className="w-3.5 h-3.5" /> : <Globe className="w-3.5 h-3.5" />}
              <span>{isAcademy ? 'Free Demo & Career Counselling' : 'Free Website Consultation'}</span>
            </div>

            <h3 className="text-2xl font-black text-zinc-950 dark:text-white font-display leading-tight">
              {isAcademy ? 'Get Course Syllabus & Fee Details' : 'Get Your Website Plan & Quote'}
            </h3>
            <p className="mt-2 text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
              {isAcademy
                ? 'Book a free live demo class and get fee structure, batch timings, and project roadmap on WhatsApp.'
                : 'Tell us what you need and get a fast website plan, timeline, and pricing directly on WhatsApp.'}
            </p>

            {sent ? (
              <div className="mt-6 p-5 rounded-2xl bg-sky-50 dark:bg-[#06383B]/60 border border-sky-200 dark:border-[#087B43] text-center">
                <CheckCircle2 className="w-10 h-10 text-[#16B83B] mx-auto mb-2" />
                <p className="text-sm font-black text-zinc-950 dark:text-white">WhatsApp Opened!</p>
                <p className="text-sm text-zinc-700 dark:text-zinc-300 mt-1">
                  Send the pre-filled message to connect with Hello World Studio right away.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-4 px-5 py-2 rounded-full bg-brand-gradient hover:brightness-105 text-white text-sm font-bold uppercase tracking-wider transition-colors"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-[#16B83B]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                    WhatsApp / Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-[#16B83B]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                    {isAcademy ? 'Select Course Track' : 'Select Service'}
                  </label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-[#16B83B]"
                  >
                    {isAcademy ? (
                      <>
                        <option value="Frontend & JavaScript">Frontend &amp; JavaScript</option>
                        <option value="React & MERN Stack">React &amp; MERN Stack</option>
                        <option value="Python Programming">Python Programming</option>
                        <option value="Generative AI">Generative AI</option>
                      </>
                    ) : (
                      <>
                        <option value="Website Design & SEO">Website Design &amp; SEO</option>
                        <option value="Landing Page">Landing Page</option>
                        <option value="Google Business Profile">Google Business Profile</option>
                        <option value="Full Business Website">Full Business Website</option>
                      </>
                    )}
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-full bg-[#16B83B] hover:bg-[#087B43] text-white font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{isAcademy ? 'Book Free Demo on WhatsApp' : 'Get Free Quote on WhatsApp'}</span>
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
