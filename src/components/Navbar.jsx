import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';

export default function Navbar({ activeSection }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      {/* Scroll progress indicator */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] origin-left bg-gradient-to-r from-[#65A5B6] via-[#95C7A8] to-[#EFF6D5]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-3">
        <nav
          aria-label="Primary Navigation"
          className={`flex items-center justify-between rounded-2xl px-4 sm:px-6 py-3 transition-all duration-300 ${
            isScrolled
              ? 'bg-[#272436]/92 backdrop-blur-xl border border-[#65A5B6]/30 shadow-[0_12px_40px_-12px_rgba(12,10,20,0.9)]'
              : 'bg-[#272436]/70 backdrop-blur-md border border-[#EFF6D5]/10'
          }`}
        >
          {/* Brand Logo */}
          <a
            href="#hero"
            className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#65A5B6] rounded-lg"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#65A5B6]/30 to-[#433F5B]/85 border border-[#65A5B6]/50 font-display text-sm font-bold text-[#EFF6D5] group-hover:border-[#95C7A8] transition-colors">
              {PERSONAL_INFO.initials}
            </span>
            <div className="hidden sm:block">
              <span className="font-display text-sm font-semibold tracking-tight text-[#EFF6D5]">
                {PERSONAL_INFO.name}
              </span>
              <span className="block text-[11px] font-mono text-[#9ea69c] leading-none mt-0.5">
                SWE &bull; AI/ML
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative px-3.5 py-2 text-sm font-medium transition-colors rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#65A5B6] ${
                      isActive ? 'text-[#EFF6D5]' : 'text-[#d5ddc1] hover:text-[#EFF6D5]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-[#433F5B]/80 border border-[#65A5B6]/45"
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Desktop Right CTA + Mobile Menu Button */}
          <div className="flex items-center gap-2.5">
            <a
              href={PERSONAL_INFO.resumeUrl}
              download={PERSONAL_INFO.resumeFilename}
              className="hidden sm:inline-flex items-center gap-2 rounded-xl border border-[#95C7A8]/45 bg-[#433F5B]/70 px-3.5 py-2 text-xs font-medium text-[#EFF6D5] hover:bg-[#433F5B] hover:border-[#95C7A8] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#95C7A8]"
            >
              <Download className="w-3.5 h-3.5 text-[#95C7A8]" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center rounded-xl border border-[#EFF6D5]/15 bg-[#433F5B]/60 p-2 text-[#EFF6D5] hover:bg-[#433F5B] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#65A5B6]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden mt-2 rounded-2xl bg-[#272436]/95 backdrop-blur-xl border border-[#65A5B6]/30 p-4 shadow-2xl"
            >
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        onClick={handleNavClick}
                        className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-[#433F5B]/85 text-[#EFF6D5] border border-[#65A5B6]/45'
                            : 'text-[#d5ddc1] hover:bg-[#433F5B]/45 hover:text-[#EFF6D5]'
                        }`}
                      >
                        <span>{link.label}</span>
                        {isActive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#95C7A8]" />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-3 pt-3 border-t border-[#EFF6D5]/10">
                <a
                  href={PERSONAL_INFO.resumeUrl}
                  download={PERSONAL_INFO.resumeFilename}
                  onClick={handleNavClick}
                  className="flex items-center justify-center gap-2 w-full rounded-xl bg-gradient-to-r from-[#65A5B6] to-[#95C7A8] px-4 py-2.5 text-sm font-semibold text-[#191724] shadow-lg shadow-black/30"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
