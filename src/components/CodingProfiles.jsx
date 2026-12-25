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
    <section id="profiles" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Coding Profiles"
          title="Where I Code &"
          highlight="Connect"
          subtitle="Follow my repositories, algorithmic problem-solving journey, and professional updates."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CODING_PROFILES.map((profile, index) => {
            const Icon = PROFILE_ICONS[profile.id] || GitHubIcon;

            return (
              <motion.a
                key={profile.id}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className={`group relative overflow-hidden rounded-2xl border bg-gradient-to-br p-6 sm:p-7 backdrop-blur-md transition-all duration-300 flex flex-col justify-between focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4AF81] ${profile.accent}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F3EFE2]/[0.07] border border-[#F3EFE2]/15 group-hover:scale-105 transition-transform">
                      <Icon className={`w-6 h-6 ${profile.iconColor}`} />
                    </div>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F3EFE2]/15 bg-[#F3EFE2]/[0.05] text-[#cdc7b5] group-hover:bg-[#C4AF81]/20 group-hover:text-[#F3EFE2] transition-colors">
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#96998a]">
                    {profile.role}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#F3EFE2]">
                    {profile.name}
                  </h3>
                  <p className="mt-0.5 text-sm font-mono text-[#C4AF81]">
                    {profile.handle}
                  </p>

                  <p className="mt-4 text-sm text-[#cdc7b5] leading-relaxed">
                    {profile.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#F3EFE2]/10 flex items-center justify-between text-xs font-semibold text-[#F3EFE2]">
                  <span>{profile.cta}</span>
                  <span className="font-mono text-[#96998a] group-hover:text-[#C4AF81] transition-colors">
                    &rarr;
                  </span>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
