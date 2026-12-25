import React from 'react';
import { motion } from 'framer-motion';
import { Award, GitPullRequest, Rocket, TerminalSquare } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import SpotlightCard from './ui/SpotlightCard';
import { EXPERIENCES } from '../data/portfolioData';

const EXP_ICONS = {
  gssoc: GitPullRequest,
  hackathons: Rocket,
  'ibm-ai': Award,
  dsa: TerminalSquare,
};

const EXP_ACCENTS = {
  purple: {
    iconWrap: 'bg-[#DEB67C]/15 border-[#DEB67C]/40 text-[#DEB67C]',
    spotlight: 'rgba(222, 182, 124, 0.16)',
  },
  blue: {
    iconWrap: 'bg-[#9A8168]/25 border-[#9A8168]/50 text-[#edd9b7]',
    spotlight: 'rgba(154, 129, 104, 0.22)',
  },
  violet: {
    iconWrap: 'bg-[#614E3E]/65 border-[#F5EBD4]/25 text-[#F5EBD4]',
    spotlight: 'rgba(245, 235, 212, 0.12)',
  },
};

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience & Achievements"
          title="Open Source, Building &"
          highlight="Problem Solving"
          subtitle="Hands-on growth through open-source contribution, collaborative prototyping, and algorithmic practice."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EXPERIENCES.map((exp, index) => {
            const Icon = EXP_ICONS[exp.id] || Rocket;
            const style = EXP_ACCENTS[exp.accent] || EXP_ACCENTS.purple;

            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
              >
                <SpotlightCard
                  spotlightColor={style.spotlight}
                  className="h-full p-6 sm:p-7 flex flex-col justify-between hover:border-[#DEB67C]/40"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border ${style.iconWrap}`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-mono border border-[#F5EBD4]/15 bg-[#614E3E]/40 text-[#dfd3bc]">
                        {exp.type}
                      </span>
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#F5EBD4] leading-snug">
                      {exp.organization}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#DEB67C]">
                      {exp.role}
                    </p>

                    <p className="mt-4 text-sm text-[#dfd3bc] leading-relaxed">
                      {exp.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#F5EBD4]/10 flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg border border-[#F5EBD4]/12 bg-[#1a1410]/50 text-[11px] font-mono text-[#edd9b7]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
