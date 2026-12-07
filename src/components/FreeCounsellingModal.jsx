import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, MessageCircle, CheckCircle2, GraduationCap, Globe, Send, Sparkles } from 'lucide-react';
import { soundFx } from '../utils/soundEffects';

const STUDIO_SERVICES = [
  'Website Design',
  'Landing Page',
  'SEO Optimization',
  'Google Business Profile'
];

const ACADEMY_COURSES = [
  'Frontend Development',
  'JavaScript',
  'React',
  'Python',
  'Python Full Stack with FastAPI',
  'Python Full Stack with Gen AI'
];

export default function FreeCounsellingModal({ isOpen, onClose, initialMode = 'academy', initialTopic = '' }) {
  const [activeTab, setActiveTab] = useState(initialMode === 'studio' ? 'studio' : 'academy');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState(
    initialTopic || (initialMode === 'studio' ? STUDIO_SERVICES[0] : ACADEMY_COURSES[0])
  );
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const mode = initialMode === 'studio' ? 'studio' : 'academy';
      setActiveTab(mode);
      setTopic(initialTopic || (mode === 'studio' ? STUDIO_SERVICES[0] : ACADEMY_COURSES[0]));
      setSent(false);
      setErrorMsg('');
    }
  }, [isOpen, initialMode, initialTopic]);

  const handleTabSwitch = (mode) => {
    soundFx.playClick();
    setActiveTab(mode);
    setTopic(mode === 'studio' ? STUDIO_SERVICES[0] : ACADEMY_COURSES[0]);
    setErrorMsg('');
  };

  const WHATSAPP_NUMBER = '919342331802';
  const isAcademy = activeTab === 'academy';
  const options = isAcademy ? ACADEMY_COURSES : STUDIO_SERVICES;

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi Hello World Studio! I am submitting a ${
      isAcademy ? 'Online Class Enquiry' : 'Web Design Enquiry'
    }.\n\nName: ${name || 'Visitor'}\nEmail: ${email || 'Not provided'}\nPhone/WhatsApp: ${phone || 'Not provided'}\nSelected: ${topic}${notes ? `\nNotes: ${notes}` : ''}`
  )}`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    soundFx.playPop();
    setLoading(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          service: topic,
          description:
            notes.trim() ||
            (isAcademy
              ? `Online Class Enquiry for ${topic} via Join Now Popup.`
              : `Web Design Enquiry for ${topic} via Join Now Popup.`),
          source: isAcademy ? 'Join Now Popup — Online Class Enquiry' : 'Join Now Popup — Web Design Enquiry'
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Unable to send enquiry right now.');
      }
      soundFx.playChime();
      setSent(true);
    } catch (err) {
      setErrorMsg(err.message || 'Could not send email. You can still reach us on WhatsApp below.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/65 backdrop-blur-xs overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl bg-white dark:bg-zinc-900 border-2 border-[#25A727]/40 shadow-2xl overflow-hidden relative my-auto"
          >
            {/* Branded Top Card Header with Logo & Pattern */}
            <div className="relative bg-[#07292B] text-white px-6 py-5 sm:px-7 sm:py-6 overflow-hidden">
              {/* Subtle Geometric Dot Pattern */}
              <div
                className="absolute inset-0 opacity-15 pointer-events-none"
                style={{
                  backgroundImage: 'radial-gradient(#76dc78 1.2px, transparent 1.2px)',
                  backgroundSize: '16px 16px'
                }}
              />

              <button
                type="button"
                onClick={onClose}
                aria-label="Close popup"
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/15 hover:bg-[#25A727] text-white flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative z-10 flex items-center gap-4 pr-8">
                <img
                  src="/helloworld-logo.jpg"
                  alt="Hello World Studio Logo"
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover bg-white p-0.5 border-2 border-[#25A727] shadow-lg shrink-0"
                />
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wider text-[#76dc78]">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Join Now • Quick Enquiry</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-white font-display leading-tight">
                    Hello World Studio
                  </h3>
                  <p className="text-[13px] text-zinc-200">
                    Learn it. Build it. Launch it.
                  </p>
                </div>
              </div>

              {/* Split Tab Switcher: Web Design Enquiry vs Online Class Enquiry */}
              <div className="relative z-10 mt-5 grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-black/30 border border-white/10">
                <button
                  type="button"
                  onClick={() => handleTabSwitch('studio')}
                  className={`py-2.5 px-3 rounded-xl text-[13px] sm:text-[14px] font-bold flex items-center justify-center gap-2 transition-all ${
                    !isAcademy
                      ? 'bg-[#25A727] text-white shadow-md'
                      : 'text-zinc-200 hover:bg-white/10'
                  }`}
                >
                  <Globe className="w-4 h-4 shrink-0" />
                  <span>Web Design Enquiry</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleTabSwitch('academy')}
                  className={`py-2.5 px-3 rounded-xl text-[13px] sm:text-[14px] font-bold flex items-center justify-center gap-2 transition-all ${
                    isAcademy
                      ? 'bg-[#25A727] text-white shadow-md'
                      : 'text-zinc-200 hover:bg-white/10'
                  }`}
                >
                  <GraduationCap className="w-4 h-4 shrink-0" />
                  <span>Online Class Enquiry</span>
                </button>
              </div>
            </div>

            {/* Form Body */}
            <div className="p-6 sm:p-7">
              {sent ? (
                <div className="p-5 rounded-2xl bg-teal-50 dark:bg-[#07292B]/40 border border-teal-200 dark:border-[#19A12B] text-center space-y-3">
                  <CheckCircle2 className="w-11 h-11 text-[#25A727] mx-auto" />
                  <p className="text-lg font-black text-zinc-950 dark:text-white font-display">
                    Thank You for Your Enquiry!
                  </p>
                  <p className="text-[14px] text-zinc-700 dark:text-zinc-200 leading-relaxed">
                    We sent a confirmation card to <strong>{email}</strong> and notified our team. A team member will contact you shortly.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 rounded-full bg-[#25A727] hover:bg-[#19A12B] text-white text-[13px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Chat on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-5 py-2.5 rounded-full bg-[#07292B] hover:bg-[#25A727] text-white text-[13px] font-bold uppercase tracking-wider transition-colors"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[13px] font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your name"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-[14px] text-zinc-900 dark:text-white focus:outline-none focus:border-[#25A727]"
                      />
                    </div>
                    <div>
                      <label className="block text-[13px] font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 93423 31802"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-[14px] text-zinc-900 dark:text-white focus:outline-none focus:border-[#25A727]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[13px] font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-[14px] text-zinc-900 dark:text-white focus:outline-none focus:border-[#25A727]"
                      />
                    </div>
                    <div>
                      <label className="block text-[13px] font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                        {isAcademy ? 'Select Course *' : 'Select Service *'}
                      </label>
                      <select
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-[14px] text-zinc-900 dark:text-white focus:outline-none focus:border-[#25A727]"
                      >
                        {options.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[13px] font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                      Message / Requirement
                    </label>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={
                        isAcademy
                          ? 'Preferred batch timing or questions...'
                          : 'Tell us briefly about your business website...'
                      }
                      className="w-full px-3.5 py-2 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-[14px] text-zinc-900 dark:text-white focus:outline-none focus:border-[#25A727] resize-none"
                    />
                  </div>

                  {errorMsg && (
                    <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-[13px] font-semibold text-rose-700 dark:text-rose-300">
                      {errorMsg}
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 py-3.5 px-6 rounded-full bg-[#25A727] hover:bg-[#19A12B] disabled:opacity-60 text-white font-black text-[14px] uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shadow-sm"
                    >
                      <Send className="w-4 h-4" />
                      <span>{loading ? 'Sending...' : 'Submit Enquiry'}</span>
                    </button>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3.5 px-5 rounded-full bg-[#07292B] hover:bg-[#19A12B] text-white font-bold text-[14px] flex items-center justify-center gap-2 transition-colors shrink-0"
                    >
                      <MessageCircle className="w-4 h-4 text-[#76dc78]" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
