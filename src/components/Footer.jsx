import React from 'react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './ui/BrandIcons';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-[#F3EFE2]/10 bg-[#08130e] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#C4AF81]/25 to-[#748563]/20 border border-[#C4AF81]/40 font-display text-sm font-bold text-[#F3EFE2]">
              {PERSONAL_INFO.initials}
            </span>
            <div>
              <span className="font-display text-sm font-semibold text-[#F3EFE2]">
                {PERSONAL_INFO.name}
              </span>
              <p className="text-xs text-[#96998a]">
                Computer Science Engineering &bull; Software Developer &bull; AI/ML Enthusiast
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <nav aria-label="Footer Navigation" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="text-xs font-medium text-[#cdc7b5] hover:text-[#C4AF81] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.profiles.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#F3EFE2]/15 bg-[#183428]/60 text-[#cdc7b5] hover:text-[#F3EFE2] hover:border-[#C4AF81]/50 transition-colors"
            >
              <GitHubIcon className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.profiles.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#F3EFE2]/15 bg-[#183428]/60 text-[#cdc7b5] hover:text-[#F3EFE2] hover:border-[#C4AF81]/50 transition-colors"
            >
              <LinkedInIcon className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.profiles.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#F3EFE2]/15 bg-[#183428]/60 text-[#cdc7b5] hover:text-[#F3EFE2] hover:border-[#99ab87]/50 transition-colors"
            >
              <LeetCodeIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#F3EFE2]/[0.08] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#96998a]">
          <p>&copy; {year} {PERSONAL_INFO.name}. All rights reserved.</p>
          <p className="font-mono">
            Built with React, Tailwind CSS &amp; Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
