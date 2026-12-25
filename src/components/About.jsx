import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Lightbulb, ArrowUpRight } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import SpotlightCard from './ui/SpotlightCard';
import { ABOUT_CONTENT } from '../data/portfolioData';

const PILLAR_ICONS = [Code2, Cpu, Lightbulb];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering Mindset,"
          highlight="Driven by Curiosity"
          subtitle="Turning ideas into practical, well-architected digital solutions across full-stack software and applied machine learning."
        />

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 min-w-0"
          >
            <SpotlightCard className="p-6 sm:p-8 lg:p-10">
              <div className="space-y-5 text-base sm:text-[17px] text-[#cdc7b5] leading-relaxed">
                {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-[#F3EFE2]/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2.5">
                  <span className="px-3 py-1 rounded-full text-xs font-mono bg-[#C4AF81]/15 border border-[#C4AF81]/30 text-[#ddd0b0]">
                    Software Development
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-mono bg-[#748563]/20 border border-[#748563]/35 text-[#b7c7a7]">
                    AI &amp; Machine Learning
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-mono bg-[#F3EFE2]/[0.06] border border-[#F3EFE2]/15 text-[#F3EFE2]">
                    Open Source (GSSoC &apos;25)
                  </span>
                </div>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C4AF81] hover:text-[#F3EFE2] transition-colors"
                >
                  <span>Let&apos;s connect</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Engineering Pillars */}
          <div className="lg:col-span-5 min-w-0 grid gap-4">
            {ABOUT_CONTENT.pillars.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
              const spotlight =
                pillar.accent === 'blue'
                  ? 'rgba(116, 133, 99, 0.22)'
                  : 'rgba(196, 175, 129, 0.16)';

              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.1 }}
                >
                  <SpotlightCard spotlightColor={spotlight} className="p-5 sm:p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#C4AF81]/20 to-[#748563]/20 border border-[#F3EFE2]/15">
                        <Icon className="w-5 h-5 text-[#C4AF81]" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-semibold text-[#F3EFE2]">
                          {pillar.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-[#cdc7b5] leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
