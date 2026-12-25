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
    badge: 'bg-[#65A5B6]/20 border-[#65A5B6]/45 text-[#65A5B6]',
    chipHover: 'hover:border-[#65A5B6]/70 hover:bg-[#433F5B]/75',
    spotlight: 'rgba(101, 165, 182, 0.22)',
  },
  blue: {
    badge: 'bg-[#95C7A8]/20 border-[#95C7A8]/45 text-[#95C7A8]',
    chipHover: 'hover:border-[#95C7A8]/70 hover:bg-[#433F5B]/75',
    spotlight: 'rgba(149, 199, 168, 0.22)',
  },
  violet: {
    badge: 'bg-[#433F5B]/80 border-[#EFF6D5]/30 text-[#EFF6D5]',
    chipHover: 'hover:border-[#EFF6D5]/60 hover:bg-[#433F5B]/80',
    spotlight: 'rgba(239, 246, 213, 0.14)',
  },
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-96 bg-gradient-to-r from-[#433F5B]/25 via-[#65A5B6]/12 to-[#95C7A8]/15 blur-3xl"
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
                  className="h-full p-6 sm:p-7 hover:border-[#95C7A8]/45"
                >
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border ${style.badge}`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-semibold text-[#EFF6D5]">
                          {category.title}
                        </h3>
                        <p className="text-xs text-[#9ea69c] mt-0.5">
                          {category.subtitle}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className={`group/skill flex items-center gap-2 rounded-xl border border-[#EFF6D5]/12 bg-[#191724]/55 px-3.5 py-2 transition-all duration-200 ${style.chipHover}`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#65A5B6] to-[#95C7A8]" />
                        <span className="text-sm font-medium text-[#EFF6D5]">
                          {skill.name}
                        </span>
                        <span className="hidden sm:inline text-[11px] font-mono text-[#9ea69c] group-hover/skill:text-[#d5ddc1] transition-colors">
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
