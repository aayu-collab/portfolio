import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Sparkles,
  Terminal,
  Code2,
  Cpu,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './ui/BrandIcons';

const CONSOLE_TABS = [
  {
    id: 'profile',
    label: 'developer.js',
    icon: Terminal,
    lines: [
      { key: 'name', value: '"Ayushi Rai"', color: 'text-sky-300' },
      { key: 'degree', value: '"B.Tech CSE @ IMSEC, AKTU"', color: 'text-violet-300' },
      {
        key: 'roles',
        value: '["Software Developer", "AI/ML Enthusiast"]',
        color: 'text-emerald-300',
      },
      {
        key: 'openSource',
        value: '"GSSoC \'25 Contributor"',
        color: 'text-purple-300',
      },
      {
        key: 'mindset',
        value: '"Build practical, impactful products"',
        color: 'text-amber-300',
      },
    ],
  },
  {
    id: 'stack',
    label: 'stack.json',
    icon: Code2,
    lines: [
      { key: 'languages', value: '["C++", "Python", "JavaScript"]', color: 'text-sky-300' },
      {
        key: 'frontend',
        value: '["React.js", "Tailwind CSS", "HTML", "CSS"]',
        color: 'text-violet-300',
      },
      { key: 'backend', value: '["Node.js", "Express.js", "Flask"]', color: 'text-purple-300' },
      { key: 'databases', value: '["MongoDB", "SQLite"]', color: 'text-emerald-300' },
      {
        key: 'ai_ml',
        value: '["TensorFlow/Keras", "OpenCV", "Streamlit"]',
        color: 'text-cyan-300',
      },
    ],
  },
  {
    id: 'focus',
    label: 'projects.md',
    icon: Cpu,
    lines: [
      { key: 'AeroTwin', value: '"UAV Engine Digital Twin & RUL"', color: 'text-sky-300' },
      { key: 'SafeHer', value: '"Women Safety SOS + AI Assistant"', color: 'text-purple-300' },
      { key: 'DocuQuiz', value: '"PDF Summarizer & Quiz Engine"', color: 'text-violet-300' },
      { key: 'SignBridge', value: '"Indian Sign Language ML Platform"', color: 'text-cyan-300' },
      { key: 'NoteFlow', value: '"Gemini PDF Flowchart Generator"', color: 'text-indigo-300' },
    ],
  },
];

export default function Hero() {
  const [interestIndex, setInterestIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('profile');

  useEffect(() => {
    const interval = setInterval(() => {
      setInterestIndex((prev) => (prev + 1) % PERSONAL_INFO.animatedInterests.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const currentTab = CONSOLE_TABS.find((t) => t.id === activeTab) || CONSOLE_TABS[0];

  const socialItems = [
    {
      name: 'GitHub',
      href: PERSONAL_INFO.profiles.github,
      icon: GitHubIcon,
    },
    {
      name: 'LinkedIn',
      href: PERSONAL_INFO.profiles.linkedin,
      icon: LinkedInIcon,
    },
    {
      name: 'LeetCode',
      href: PERSONAL_INFO.profiles.leetcode,
      icon: LeetCodeIcon,
    },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-28 pb-20 lg:pt-32 lg:pb-24 overflow-hidden"
    >
      {/* Ambient Background Layers */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-60" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-hero-glow" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-violet-600/20 blur-[120px] animate-pulse-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-sky-500/15 blur-[130px] animate-pulse-slow"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 min-w-0 flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="flex items-center gap-4 mb-5"
            >
              <div className="relative shrink-0 p-[2.5px] rounded-full bg-gradient-to-br from-violet-500 via-purple-500 to-sky-400 shadow-[0_0_28px_-4px_rgba(139,92,246,0.6)]">
                <img
                  src={PERSONAL_INFO.avatarUrl}
                  alt={PERSONAL_INFO.name}
                  className="h-16 w-16 sm:h-20 sm:w-20 rounded-full object-cover object-[50%_18%] bg-[#090a12]"
                />
                <span
                  aria-hidden="true"
                  title="Open to Opportunities"
                  className="absolute bottom-0.5 right-0.5 h-3.5 w-3.5 rounded-full bg-emerald-400 border-2 border-[#05060a]"
                />
              </div>
              <div className="min-w-0">
                <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-[11px] sm:text-xs font-mono text-violet-200 mb-1.5">
                  <Sparkles className="w-3 h-3 text-sky-400 shrink-0" />
                  <span className="truncate">Aspiring Software Engineer &bull; B.Tech CSE</span>
                </div>
                <p className="text-base sm:text-lg font-medium text-sky-300 tracking-wide">
                  Hi, I&apos;m <span className="text-white font-semibold">{PERSONAL_INFO.name}</span>
                </p>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0.92, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.1] text-gradient break-words"
            >
              {PERSONAL_INFO.headline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.12 }}
              className="mt-5 text-sm sm:text-lg font-medium text-slate-200"
            >
              {PERSONAL_INFO.subheading}
            </motion.p>

            {/* Animated Interests Ticker */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.15 }}
              className="mt-4 w-full flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm font-mono"
            >
              <span className="text-slate-400 shrink-0">&gt; Exploring:</span>
              <div className="relative min-h-[1.75rem] flex-1 min-w-0 overflow-hidden flex items-center">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={PERSONAL_INFO.animatedInterests[interestIndex]}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="inline-flex items-center gap-2 text-sky-300 truncate"
                  >
                    {PERSONAL_INFO.animatedInterests[interestIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.18 }}
              className="mt-4 max-w-2xl text-sm sm:text-base text-slate-400 leading-relaxed"
            >
              {PERSONAL_INFO.heroIntro}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.2 }}
              className="mt-7 flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-sky-600 px-5 sm:px-6 py-3 sm:py-3.5 text-sm font-semibold text-white shadow-[0_0_30px_-6px_rgba(124,58,237,0.65)] hover:shadow-[0_0_38px_-4px_rgba(56,189,248,0.6)] hover:brightness-110 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href={PERSONAL_INFO.resumeUrl}
                download={PERSONAL_INFO.resumeFilename}
                className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.04] px-5 sm:px-6 py-3 sm:py-3.5 text-sm font-semibold text-slate-100 hover:border-violet-400/50 hover:bg-violet-500/10 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <Download className="w-4 h-4 text-violet-300" />
                <span>Download Resume</span>
              </a>
            </motion.div>

            {/* Social Profile Links */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.24 }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <span className="text-xs font-mono uppercase tracking-wider text-slate-500 mr-1">
                Connect
              </span>
              {socialItems.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${item.name} profile`}
                    title={item.name}
                    className="group inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-slate-300 hover:text-white hover:border-sky-400/40 hover:bg-sky-500/10 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    <Icon className="w-4 h-4 text-slate-300 group-hover:text-sky-300 transition-colors" />
                    <span className="text-xs font-medium hidden sm:inline">{item.name}</span>
                  </a>
                );
              })}
            </motion.div>
          </div>

          {/* Right Column: Interactive Developer Console */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 min-w-0"
          >
            <div className="relative">
              {/* Glow behind card */}
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-violet-600/30 via-purple-500/20 to-sky-500/30 blur-xl opacity-75"
              />

              <div className="relative rounded-2xl glass-panel overflow-hidden border border-white/15">
                {/* Window Chrome */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/[0.02]">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">
                    ayushi-rai &mdash; workspace
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                    READY
                  </span>
                </div>

                {/* Interactive Tabs */}
                <div className="flex items-center gap-1 px-3 pt-2.5 border-b border-white/10 bg-[#07080f]/70 overflow-x-auto">
                  {CONSOLE_TABS.map((tab) => {
                    const TabIcon = tab.icon;
                    const selected = tab.id === activeTab;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono rounded-t-lg border-b-2 transition-colors whitespace-nowrap focus:outline-none ${
                          selected
                            ? 'border-sky-400 text-white bg-white/[0.05]'
                            : 'border-transparent text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <TabIcon className="w-3.5 h-3.5 text-violet-300" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Code / Spec Body */}
                <div className="p-5 font-mono text-xs sm:text-[13px] leading-relaxed bg-[#07080f]/60 min-h-[248px]">
                  <div className="text-slate-500 mb-3 select-none">
                    // Interactive engineering snapshot
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentTab.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-2.5"
                    >
                      <div className="text-slate-400">
                        <span className="text-purple-400">const</span>{' '}
                        <span className="text-white">{currentTab.id}</span> = {'{'}
                      </div>
                      {currentTab.lines.map((line, index) => (
                        <div key={line.key} className="pl-4 flex flex-wrap gap-x-1.5">
                          <span className="text-slate-500 select-none mr-1.5">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span className="text-slate-300">{line.key}:</span>
                          <span className={`${line.color} break-words`}>{line.value},</span>
                        </div>
                      ))}
                      <div className="text-slate-400">{'};'}</div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Bottom Status Strip */}
                <div className="flex items-center justify-between px-4 py-2.5 border-t border-white/10 bg-white/[0.02] text-[11px] font-mono text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                    IMSEC &bull; AKTU
                  </span>
                  <span className="text-sky-300">Open to SWE &amp; AI/ML Roles</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
