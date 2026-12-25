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
      { key: 'name', value: '"Ayushi Rai"', color: 'text-[#F3EFE2]' },
      { key: 'degree', value: '"B.Tech CSE @ IMSEC, AKTU"', color: 'text-[#C4AF81]' },
      {
        key: 'roles',
        value: '["Software Developer", "AI/ML Enthusiast"]',
        color: 'text-[#99ab87]',
      },
      {
        key: 'openSource',
        value: '"GSSoC \'25 Contributor"',
        color: 'text-[#ddd0b0]',
      },
      {
        key: 'mindset',
        value: '"Build practical, impactful products"',
        color: 'text-[#b7c7a7]',
      },
    ],
  },
  {
    id: 'stack',
    label: 'stack.json',
    icon: Code2,
    lines: [
      { key: 'languages', value: '["C++", "Python", "JavaScript"]', color: 'text-[#F3EFE2]' },
      {
        key: 'frontend',
        value: '["React.js", "Tailwind CSS", "HTML", "CSS"]',
        color: 'text-[#C4AF81]',
      },
      { key: 'backend', value: '["Node.js", "Express.js", "Flask"]', color: 'text-[#99ab87]' },
      { key: 'databases', value: '["MongoDB", "SQLite"]', color: 'text-[#ddd0b0]' },
      {
        key: 'ai_ml',
        value: '["TensorFlow/Keras", "OpenCV", "Streamlit"]',
        color: 'text-[#b7c7a7]',
      },
    ],
  },
  {
    id: 'focus',
    label: 'projects.md',
    icon: Cpu,
    lines: [
      { key: 'AeroTwin', value: '"UAV Engine Digital Twin & RUL"', color: 'text-[#C4AF81]' },
      { key: 'SafeHer', value: '"Women Safety SOS + AI Assistant"', color: 'text-[#99ab87]' },
      { key: 'DocuQuiz', value: '"PDF Summarizer & Quiz Engine"', color: 'text-[#F3EFE2]' },
      { key: 'SignBridge', value: '"Indian Sign Language ML Platform"', color: 'text-[#ddd0b0]' },
      { key: 'NoteFlow', value: '"Gemini PDF Flowchart Generator"', color: 'text-[#b7c7a7]' },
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
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-70" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-hero-glow" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#748563]/20 blur-[120px] animate-pulse-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-[#C4AF81]/15 blur-[130px] animate-pulse-slow"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 min-w-0 flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#C4AF81]/35 bg-[#183428]/70 px-3.5 py-1.5 text-xs font-mono text-[#ddd0b0] mb-5"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C4AF81] shrink-0" />
              <span>Aspiring Software Engineer &bull; B.Tech CSE</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.04 }}
              className="text-base sm:text-lg font-medium text-[#C4AF81] tracking-wide mb-2"
            >
              Hi, I&apos;m <span className="text-[#F3EFE2] font-semibold">{PERSONAL_INFO.name}</span>
            </motion.p>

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
              className="mt-5 text-sm sm:text-lg font-medium text-[#F3EFE2]"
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
              <span className="text-[#96998a] shrink-0">&gt; Exploring:</span>
              <div className="relative min-h-[1.75rem] flex-1 min-w-0 overflow-hidden flex items-center">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={PERSONAL_INFO.animatedInterests[interestIndex]}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="inline-flex items-center gap-2 text-[#99ab87] truncate"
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
              className="mt-4 max-w-2xl text-sm sm:text-base text-[#cdc7b5] leading-relaxed"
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
                className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#C4AF81] via-[#d3bf92] to-[#9A7E3B] px-5 sm:px-6 py-3 sm:py-3.5 text-sm font-semibold text-[#0b1913] shadow-[0_0_28px_-6px_rgba(196,175,129,0.55)] hover:shadow-[0_0_36px_-4px_rgba(196,175,129,0.75)] hover:brightness-105 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3EFE2]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href={PERSONAL_INFO.resumeUrl}
                download={PERSONAL_INFO.resumeFilename}
                className="inline-flex items-center gap-2.5 rounded-xl border border-[#F3EFE2]/20 bg-[#183428]/60 px-5 sm:px-6 py-3 sm:py-3.5 text-sm font-semibold text-[#F3EFE2] hover:border-[#C4AF81]/60 hover:bg-[#183428] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4AF81]"
              >
                <Download className="w-4 h-4 text-[#C4AF81]" />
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
              <span className="text-xs font-mono uppercase tracking-wider text-[#96998a] mr-1">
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
                    className="group inline-flex items-center gap-2 rounded-xl border border-[#F3EFE2]/10 bg-[#183428]/50 px-3.5 py-2.5 text-[#cdc7b5] hover:text-[#F3EFE2] hover:border-[#C4AF81]/50 hover:bg-[#183428] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4AF81]"
                  >
                    <Icon className="w-4 h-4 text-[#cdc7b5] group-hover:text-[#C4AF81] transition-colors" />
                    <span className="text-xs font-medium hidden sm:inline">{item.name}</span>
                  </a>
                );
              })}
            </motion.div>
          </div>

          {/* Right Column: Prominent Portrait + Interactive Developer Console */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 min-w-0"
          >
            <div className="relative space-y-4">
              {/* Glow behind cards */}
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-[#748563]/25 via-[#C4AF81]/15 to-[#183428]/40 blur-xl opacity-80"
              />

              {/* Prominent Profile Portrait Card */}
              <div className="relative rounded-2xl glass-panel border border-[#F3EFE2]/15 p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4 sm:gap-5">
                <div className="relative shrink-0 p-[2.5px] rounded-2xl bg-gradient-to-br from-[#F3EFE2] via-[#C4AF81] to-[#748563] shadow-[0_0_28px_-4px_rgba(196,175,129,0.45)]">
                  <img
                    src={PERSONAL_INFO.avatarUrl}
                    alt={`${PERSONAL_INFO.name} portrait`}
                    className="h-36 w-36 sm:h-40 sm:w-40 rounded-[14px] object-cover object-[50%_15%] bg-[#0b1913]"
                  />
                </div>
                <div className="min-w-0 text-center sm:text-left">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#748563]/20 border border-[#99ab87]/35 text-[#b7c7a7] mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C4AF81] animate-pulse" />
                    Open to Opportunities
                  </span>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F3EFE2] truncate">
                    {PERSONAL_INFO.name}
                  </h2>
                  <p className="text-xs sm:text-sm font-medium text-[#C4AF81] mt-0.5">
                    B.Tech CSE &bull; Software &amp; AI/ML
                  </p>
                  <p className="text-xs font-mono text-[#cdc7b5] mt-1.5">
                    IMSEC, AKTU &bull; {PERSONAL_INFO.location}
                  </p>
                  <div className="mt-3 flex flex-wrap justify-center sm:justify-start gap-1.5">
                    <span className="px-2 py-0.5 rounded-md bg-[#F3EFE2]/[0.06] border border-[#F3EFE2]/10 text-[10px] font-mono text-[#ddd0b0]">
                      GSSoC &apos;25
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-[#F3EFE2]/[0.06] border border-[#F3EFE2]/10 text-[10px] font-mono text-[#ddd0b0]">
                      SIH Participant
                    </span>
                  </div>
                </div>
              </div>

              <div className="relative rounded-2xl glass-panel overflow-hidden border border-[#F3EFE2]/15">
                {/* Window Chrome */}
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#F3EFE2]/10 bg-[#F3EFE2]/[0.02]">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#C4AF81]/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#748563]/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F3EFE2]/70" />
                  </div>
                  <span className="text-[11px] font-mono text-[#96998a]">
                    ayushi-rai &mdash; workspace
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#748563]/20 text-[#b7c7a7] border border-[#748563]/35">
                    READY
                  </span>
                </div>

                {/* Interactive Tabs */}
                <div className="flex items-center gap-1 px-3 pt-2 border-b border-[#F3EFE2]/10 bg-[#0d1e17]/80 overflow-x-auto">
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
                            ? 'border-[#C4AF81] text-[#F3EFE2] bg-[#183428]/80'
                            : 'border-transparent text-[#96998a] hover:text-[#F3EFE2]'
                        }`}
                      >
                        <TabIcon className="w-3.5 h-3.5 text-[#C4AF81]" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Code / Spec Body */}
                <div className="p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-relaxed bg-[#0d1e17]/75 min-h-[195px]">
                  <div className="text-[#748563] mb-3 select-none">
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
                      <div className="text-[#cdc7b5]">
                        <span className="text-[#C4AF81]">const</span>{' '}
                        <span className="text-[#F3EFE2]">{currentTab.id}</span> = {'{'}
                      </div>
                      {currentTab.lines.map((line, index) => (
                        <div key={line.key} className="pl-4 flex flex-wrap gap-x-1.5">
                          <span className="text-[#748563] select-none mr-1.5">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span className="text-[#cdc7b5]">{line.key}:</span>
                          <span className={`${line.color} break-words`}>{line.value},</span>
                        </div>
                      ))}
                      <div className="text-[#cdc7b5]">{'};'}</div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Bottom Status Strip */}
                <div className="flex items-center justify-between px-4 py-2.5 border-t border-[#F3EFE2]/10 bg-[#F3EFE2]/[0.02] text-[11px] font-mono text-[#96998a]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#748563]" />
                    IMSEC &bull; AKTU
                  </span>
                  <span className="text-[#C4AF81]">Open to SWE &amp; AI/ML Roles</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
