import React from 'react';
import { motion } from 'framer-motion';
import {
  Braces,
  BrainCircuit,
  Cpu,
  Database,
  Layout,
  Server,
  Sparkles,
} from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import SpotlightCard from './ui/SpotlightCard';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const CATEGORY_ICONS = {
  languages: Braces,
  frontend: Layout,
  backend: Server,
  database: Database,
  corecs: Cpu,
  aiml: BrainCircuit,
};

const ACCENT_STYLES = {
  purple: {
    badge: 'bg-[#DEB67C]/15 border-[#DEB67C]/40 text-[#DEB67C]',
    chipHover: 'hover:border-[#DEB67C]/60 hover:bg-[#614E3E]/45',
    spotlight: 'rgba(222, 182, 124, 0.16)',
  },
  blue: {
    badge: 'bg-[#9A8168]/25 border-[#9A8168]/50 text-[#edd9b7]',
    chipHover: 'hover:border-[#9A8168]/65 hover:bg-[#9A8168]/20',
    spotlight: 'rgba(154, 129, 104, 0.22)',
  },
  violet: {
    badge: 'bg-[#614E3E]/65 border-[#F5EBD4]/25 text-[#F5EBD4]',
    chipHover: 'hover:border-[#DEB67C]/55 hover:bg-[#614E3E]/50',
    spotlight: 'rgba(245, 235, 212, 0.12)',
  },
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-96 bg-gradient-to-r from-[#614E3E]/20 via-[#DEB67C]/10 to-[#9A8168]/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools & Technologies"
          highlight="I Build With"
          subtitle="A focused stack spanning systems programming, modern web engineering, databases, and applied AI/ML."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.id] || Sparkles;
            const style = ACCENT_STYLES[category.accent] || ACCENT_STYLES.purple;
            const colSpanClass =
              category.id === 'aiml'
                ? 'md:col-span-2 lg:col-span-6'
                : category.id === 'corecs'
                  ? 'md:col-span-2 lg:col-span-4'
                  : 'lg:col-span-2';

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className={colSpanClass}
              >
                <SpotlightCard
                  spotlightColor={style.spotlight}
                  className="h-full p-6 sm:p-7 hover:border-[#DEB67C]/40"
                >
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border ${style.badge}`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-semibold text-[#F5EBD4]">
                          {category.title}
                        </h3>
                        <p className="text-xs text-[#b1a08d] mt-0.5">
                          {category.subtitle}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className={`group/skill flex items-center gap-2 rounded-xl border border-[#F5EBD4]/12 bg-[#1a1410]/55 px-3.5 py-2 transition-all duration-200 ${style.chipHover}`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#DEB67C] to-[#9A8168]" />
                        <span className="text-sm font-medium text-[#F5EBD4]">
                          {skill.name}
                        </span>
                        <span className="hidden sm:inline text-[11px] font-mono text-[#b1a08d] group-hover/skill:text-[#dfd3bc] transition-colors">
                          &bull; {skill.tag}
                        </span>
                      </div>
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
