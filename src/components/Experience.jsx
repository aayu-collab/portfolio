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
    iconWrap: 'bg-[#C4AF81]/15 border-[#C4AF81]/35 text-[#C4AF81]',
    spotlight: 'rgba(196, 175, 129, 0.16)',
  },
  blue: {
    iconWrap: 'bg-[#748563]/20 border-[#748563]/40 text-[#b7c7a7]',
    spotlight: 'rgba(116, 133, 99, 0.2)',
  },
  violet: {
    iconWrap: 'bg-[#F3EFE2]/10 border-[#F3EFE2]/25 text-[#F3EFE2]',
    spotlight: 'rgba(243, 239, 226, 0.12)',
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
                  className="h-full p-6 sm:p-7 flex flex-col justify-between hover:border-[#C4AF81]/35"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border ${style.iconWrap}`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-mono border border-[#F3EFE2]/15 bg-[#0b1913]/45 text-[#cdc7b5]">
                        {exp.type}
                      </span>
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#F3EFE2] leading-snug">
                      {exp.organization}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#C4AF81]">
                      {exp.role}
                    </p>

                    <p className="mt-4 text-sm text-[#cdc7b5] leading-relaxed">
                      {exp.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#F3EFE2]/10 flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg border border-[#F3EFE2]/10 bg-[#0b1913]/45 text-[11px] font-mono text-[#ddd0b0]"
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
