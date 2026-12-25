import React from 'react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './ui/BrandIcons';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-[#EFF6D5]/12 bg-[#14121d] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#65A5B6]/30 to-[#433F5B]/85 border border-[#65A5B6]/50 font-display text-sm font-bold text-[#EFF6D5]">
              {PERSONAL_INFO.initials}
            </span>
            <div>
              <span className="font-display text-sm font-semibold text-[#EFF6D5]">
                {PERSONAL_INFO.name}
              </span>
              <p className="text-xs text-[#9ea69c]">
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
                className="text-xs font-medium text-[#d5ddc1] hover:text-[#95C7A8] transition-colors"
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
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#EFF6D5]/15 bg-[#433F5B]/60 text-[#d5ddc1] hover:text-[#EFF6D5] hover:border-[#65A5B6]/65 transition-colors"
            >
              <GitHubIcon className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.profiles.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#EFF6D5]/15 bg-[#433F5B]/60 text-[#d5ddc1] hover:text-[#EFF6D5] hover:border-[#65A5B6]/65 transition-colors"
            >
              <LinkedInIcon className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.profiles.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#EFF6D5]/15 bg-[#433F5B]/60 text-[#d5ddc1] hover:text-[#EFF6D5] hover:border-[#95C7A8]/65 transition-colors"
            >
              <LeetCodeIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#EFF6D5]/[0.08] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#9ea69c]">
          <p>&copy; {year} {PERSONAL_INFO.name}. All rights reserved.</p>
          <p className="font-mono">
            Built with React, Tailwind CSS &amp; Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
