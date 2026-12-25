import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Download, Sparkles, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './ui/BrandIcons';

export default function Hero() {
  const [interestIndex, setInterestIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setInterestIndex((prev) => (prev + 1) % PERSONAL_INFO.animatedInterests.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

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
      className="relative min-h-[88vh] flex items-center pt-28 pb-16 lg:pt-32 lg:pb-20 overflow-hidden"
    >
      {/* Ambient Background Layers */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-75" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-hero-glow" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#9A8168]/20 blur-[120px] animate-pulse-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-[#DEB67C]/15 blur-[130px] animate-pulse-slow"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 min-w-0 flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#DEB67C]/40 bg-[#614E3E]/45 px-3.5 py-1.5 text-xs font-mono text-[#edd9b7] mb-5"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#DEB67C] shrink-0" />
              <span>Aspiring Software Engineer &bull; B.Tech CSE</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.04 }}
              className="text-base sm:text-lg font-medium text-[#DEB67C] tracking-wide mb-2"
            >
              Hi, I&apos;m <span className="text-[#F5EBD4] font-semibold">{PERSONAL_INFO.name}</span>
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
              className="mt-5 text-sm sm:text-lg font-medium text-[#F5EBD4]"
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
              <span className="text-[#b1a08d] shrink-0">&gt; Exploring:</span>
              <div className="relative min-h-[1.75rem] flex-1 min-w-0 overflow-hidden flex items-center">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={PERSONAL_INFO.animatedInterests[interestIndex]}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="inline-flex items-center gap-2 text-[#DEB67C] truncate"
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
              className="mt-4 max-w-2xl text-sm sm:text-base text-[#dfd3bc] leading-relaxed"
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
                className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#DEB67C] via-[#e8c691] to-[#b98d4e] px-5 sm:px-6 py-3 sm:py-3.5 text-sm font-semibold text-[#1a1410] shadow-[0_0_28px_-6px_rgba(222,182,124,0.55)] hover:shadow-[0_0_36px_-4px_rgba(222,182,124,0.75)] hover:brightness-105 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5EBD4]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href={PERSONAL_INFO.resumeUrl}
                download={PERSONAL_INFO.resumeFilename}
                className="inline-flex items-center gap-2.5 rounded-xl border border-[#DEB67C]/35 bg-[#614E3E]/40 px-5 sm:px-6 py-3 sm:py-3.5 text-sm font-semibold text-[#F5EBD4] hover:border-[#DEB67C] hover:bg-[#614E3E]/65 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DEB67C]"
              >
                <Download className="w-4 h-4 text-[#DEB67C]" />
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
              <span className="text-xs font-mono uppercase tracking-wider text-[#b1a08d] mr-1">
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
                    className="group inline-flex items-center gap-2 rounded-xl border border-[#F5EBD4]/12 bg-[#614E3E]/30 px-3.5 py-2.5 text-[#dfd3bc] hover:text-[#F5EBD4] hover:border-[#DEB67C]/60 hover:bg-[#614E3E]/55 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DEB67C]"
                  >
                    <Icon className="w-4 h-4 text-[#dfd3bc] group-hover:text-[#DEB67C] transition-colors" />
                    <span className="text-xs font-medium hidden sm:inline">{item.name}</span>
                  </a>
                );
              })}
            </motion.div>
          </div>

          {/* Right Column: Prominent Profile Portrait Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 min-w-0 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-sm">
              {/* Glow behind card */}
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-[#9A8168]/25 via-[#DEB67C]/20 to-[#614E3E]/35 blur-xl opacity-80"
              />

              <div className="relative rounded-3xl glass-panel border border-[#DEB67C]/25 p-5 sm:p-6 flex flex-col items-center text-center">
                <div className="relative w-full aspect-square max-w-[260px] p-[3px] rounded-2xl bg-gradient-to-br from-[#F5EBD4] via-[#DEB67C] to-[#9A8168] shadow-[0_0_32px_-6px_rgba(222,182,124,0.45)]">
                  <img
                    src={PERSONAL_INFO.avatarUrl}
                    alt={`${PERSONAL_INFO.name} portrait`}
                    className="h-full w-full rounded-[13px] object-cover object-[50%_15%] bg-[#1a1410]"
                  />
                </div>

                <div className="mt-5 w-full">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono bg-[#614E3E]/70 border border-[#DEB67C]/40 text-[#F5EBD4] mb-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#DEB67C] animate-pulse" />
                    Open to Opportunities
                  </span>
                  <h2 className="font-display text-2xl font-bold text-[#F5EBD4]">
                    {PERSONAL_INFO.name}
                  </h2>
                  <p className="text-sm font-medium text-[#DEB67C] mt-0.5">
                    B.Tech CSE &bull; Software &amp; AI/ML
                  </p>
                  <p className="mt-1.5 inline-flex items-center justify-center gap-1.5 text-xs font-mono text-[#dfd3bc]">
                    <MapPin className="w-3.5 h-3.5 text-[#9A8168]" />
                    <span>IMSEC, AKTU &bull; {PERSONAL_INFO.location}</span>
                  </p>
                  <div className="mt-4 pt-4 border-t border-[#F5EBD4]/10 flex flex-wrap justify-center gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-[#9A8168]/25 border border-[#9A8168]/45 text-[11px] font-mono text-[#F5EBD4]">
                      GSSoC &apos;25
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-[#9A8168]/25 border border-[#9A8168]/45 text-[11px] font-mono text-[#F5EBD4]">
                      SIH Participant
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
