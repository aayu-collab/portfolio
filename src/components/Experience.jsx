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
    iconWrap: 'bg-purple-500/15 border-purple-400/30 text-purple-300',
    spotlight: 'rgba(168, 85, 247, 0.16)',
  },
  blue: {
    iconWrap: 'bg-sky-500/15 border-sky-400/30 text-sky-300',
    spotlight: 'rgba(56, 189, 248, 0.16)',
  },
  violet: {
    iconWrap: 'bg-violet-500/15 border-violet-400/30 text-violet-300',
    spotlight: 'rgba(124, 58, 237, 0.16)',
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
                  className="h-full p-6 sm:p-7 flex flex-col justify-between hover:border-white/20"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border ${style.iconWrap}`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-mono border border-white/10 bg-white/[0.03] text-slate-300">
                        {exp.type}
                      </span>
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-snug">
                      {exp.organization}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-sky-300">
                      {exp.role}
                    </p>

                    <p className="mt-4 text-sm text-slate-400 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg border border-white/10 bg-white/[0.03] text-[11px] font-mono text-slate-300"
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
