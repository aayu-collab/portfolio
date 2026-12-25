import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './ui/BrandIcons';
import { CODING_PROFILES } from '../data/portfolioData';

const PROFILE_ICONS = {
  github: GitHubIcon,
  leetcode: LeetCodeIcon,
  linkedin: LinkedInIcon,
};

export default function CodingProfiles() {
  return (
    <section id="profiles" className="relative py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="[&>div]:mb-7 sm:[&>div]:mb-8">
          <SectionHeading
            eyebrow="Coding Profiles"
            title="Where I Code &"
            highlight="Connect"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {CODING_PROFILES.map((profile, index) => {
            const Icon = PROFILE_ICONS[profile.id] || GitHubIcon;

            return (
              <motion.a
                key={profile.id}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                whileHover={{ y: -3 }}
                className={`group relative overflow-hidden rounded-2xl border bg-gradient-to-br p-4 sm:p-5 backdrop-blur-md transition-all duration-300 flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DEB67C] ${profile.accent}`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1a1410]/45 border border-[#F5EBD4]/15 group-hover:scale-105 transition-transform">
                    <Icon className={`w-5 h-5 ${profile.iconColor}`} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-lg font-bold text-[#F5EBD4]">
                        {profile.name}
                      </h3>
                      <span className="text-xs font-mono text-[#DEB67C] truncate">
                        {profile.handle}
                      </span>
                    </div>
                    <p className="text-xs text-[#dfd3bc] truncate mt-0.5">
                      {profile.role}
                    </p>
                  </div>
                </div>

                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#F5EBD4]/15 bg-[#1a1410]/40 text-[#dfd3bc] group-hover:bg-[#DEB67C]/25 group-hover:text-[#F5EBD4] transition-colors">
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
