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
        className="h-[2px] origin-left bg-gradient-to-r from-[#748563] via-[#C4AF81] to-[#F3EFE2]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-3">
        <nav
          aria-label="Primary Navigation"
          className={`flex items-center justify-between rounded-2xl px-4 sm:px-6 py-3 transition-all duration-300 ${
            isScrolled
              ? 'bg-[#12281f]/90 backdrop-blur-xl border border-[#F3EFE2]/15 shadow-[0_12px_40px_-12px_rgba(4,10,7,0.85)]'
              : 'bg-[#12281f]/65 backdrop-blur-md border border-[#F3EFE2]/[0.08]'
          }`}
        >
          {/* Brand Logo */}
          <a
            href="#hero"
            className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4AF81] rounded-lg"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#C4AF81]/25 to-[#748563]/20 border border-[#C4AF81]/40 font-display text-sm font-bold text-[#F3EFE2] group-hover:border-[#C4AF81]/80 transition-colors">
              {PERSONAL_INFO.initials}
            </span>
            <div className="hidden sm:block">
              <span className="font-display text-sm font-semibold tracking-tight text-[#F3EFE2]">
                {PERSONAL_INFO.name}
              </span>
              <span className="block text-[11px] font-mono text-[#96998a] leading-none mt-0.5">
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
                    className={`relative px-3.5 py-2 text-sm font-medium transition-colors rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4AF81] ${
                      isActive ? 'text-[#F3EFE2]' : 'text-[#cdc7b5] hover:text-[#F3EFE2]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-[#F3EFE2]/[0.09] border border-[#C4AF81]/30"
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
              className="hidden sm:inline-flex items-center gap-2 rounded-xl border border-[#C4AF81]/40 bg-[#C4AF81]/15 px-3.5 py-2 text-xs font-medium text-[#F3EFE2] hover:bg-[#C4AF81]/25 hover:border-[#C4AF81]/70 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4AF81]"
            >
              <Download className="w-3.5 h-3.5 text-[#C4AF81]" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center rounded-xl border border-[#F3EFE2]/15 bg-[#F3EFE2]/[0.05] p-2 text-[#F3EFE2] hover:bg-[#F3EFE2]/[0.1] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4AF81]"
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
              className="lg:hidden mt-2 rounded-2xl bg-[#12281f]/95 backdrop-blur-xl border border-[#F3EFE2]/15 p-4 shadow-2xl"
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
                            ? 'bg-[#C4AF81]/15 text-[#F3EFE2] border border-[#C4AF81]/35'
                            : 'text-[#cdc7b5] hover:bg-[#F3EFE2]/[0.06] hover:text-[#F3EFE2]'
                        }`}
                      >
                        <span>{link.label}</span>
                        {isActive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C4AF81]" />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-3 pt-3 border-t border-[#F3EFE2]/10">
                <a
                  href={PERSONAL_INFO.resumeUrl}
                  download={PERSONAL_INFO.resumeFilename}
                  onClick={handleNavClick}
                  className="flex items-center justify-center gap-2 w-full rounded-xl bg-gradient-to-r from-[#C4AF81] to-[#9A7E3B] px-4 py-2.5 text-sm font-semibold text-[#0b1913] shadow-lg shadow-black/30"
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
