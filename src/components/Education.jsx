import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Calendar, Award } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import SpotlightCard from './ui/SpotlightCard';
import { EDUCATION_TIMELINE } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic"
          highlight="Journey"
          subtitle="Formal computer science foundations and consistent academic performance."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Vertical Timeline Spine */}
          <div
            aria-hidden="true"
            className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-px bg-gradient-to-b from-violet-500 via-sky-400/60 to-transparent"
          />

          <div className="space-y-8">
            {EDUCATION_TIMELINE.map((edu, index) => {
              const Icon = index === 0 ? GraduationCap : BookOpen;
              return (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className="relative"
                >
                  {/* Timeline Node */}
                  <div
                    aria-hidden="true"
                    className="absolute -left-[22px] sm:-left-[33px] top-6 flex h-5 w-5 items-center justify-center rounded-full bg-[#05060a] border-2 border-violet-400 shadow-[0_0_16px_rgba(139,92,246,0.7)]"
                  >
                    <span className="h-2 w-2 rounded-full bg-sky-400" />
                  </div>

                  <SpotlightCard
                    spotlightColor={
                      index === 0
                        ? 'rgba(139, 92, 246, 0.16)'
                        : 'rgba(56, 189, 248, 0.16)'
                    }
                    className="p-6 sm:p-8 hover:border-white/20"
                  >
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-sky-500/20 border border-white/10">
                          <Icon className="w-6 h-6 text-sky-300" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                              {edu.degree}
                            </h3>
                            <span className="px-2.5 py-0.5 text-[11px] font-mono rounded-full border border-violet-400/30 bg-violet-500/15 text-violet-200">
                              {edu.status}
                            </span>
                          </div>
                          <p className="mt-1 text-sm sm:text-base font-medium text-sky-300">
                            {edu.field}
                          </p>
                          <p className="mt-0.5 text-sm text-slate-300 font-medium">
                            {edu.institution}
                          </p>
                        </div>
                      </div>

                      <div className="inline-flex items-center gap-2 self-start rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs font-mono text-slate-300">
                        <Calendar className="w-3.5 h-3.5 text-violet-300" />
                        <span>{edu.period}</span>
                      </div>
                    </div>

                    <p className="mt-4 text-sm sm:text-base text-slate-400 leading-relaxed">
                      {edu.summary}
                    </p>

                    {/* Semester CGPA Breakdown */}
                    {edu.semesters && (
                      <div className="mt-6 pt-5 border-t border-white/10">
                        <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                          Academic Performance (CGPA)
                        </h4>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          {edu.semesters.map((sem) => (
                            <div
                              key={sem.label}
                              className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 hover:border-sky-400/40 transition-colors"
                            >
                              <span className="block text-[11px] font-mono text-slate-400">
                                {sem.label}
                              </span>
                              <span className="mt-1 block font-display text-lg font-bold text-white">
                                {sem.value}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Class 12 Highlight */}
                    {edu.highlightStat && (
                      <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center gap-4">
                        <div className="inline-flex items-center gap-3 rounded-xl border border-sky-400/25 bg-sky-500/10 px-4 py-2.5">
                          <Award className="w-4 h-4 text-sky-300" />
                          <div>
                            <span className="block text-[11px] font-mono text-slate-400">
                              {edu.highlightStat.label}
                            </span>
                            <span className="font-display text-lg font-bold text-white">
                              {edu.highlightStat.value}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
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
