import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Calendar, Award } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import SpotlightCard from './ui/SpotlightCard';
import { EDUCATION_TIMELINE } from '../data/portfolioData';

export default function Education() {
  const btech = EDUCATION_TIMELINE[0];
  const schooling = EDUCATION_TIMELINE.slice(1);

  return (
    <section id="education" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="[&>div]:mb-8 sm:[&>div]:mb-10">
          <SectionHeading
            eyebrow="Education"
            title="Academic"
            highlight="Journey"
            subtitle="Formal computer science foundations and consistent academic performance."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* B.Tech Card */}
          {btech && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7 min-w-0"
            >
              <SpotlightCard className="h-full p-5 sm:p-6 hover:border-[#65A5B6]/55 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#433F5B] to-[#272436] border border-[#65A5B6]/45">
                        <GraduationCap className="w-5 h-5 text-[#95C7A8]" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-lg sm:text-xl font-bold text-[#EFF6D5]">
                            {btech.degree}
                          </h3>
                          <span className="px-2 py-0.5 text-[11px] font-mono rounded-full border border-[#95C7A8]/45 bg-[#95C7A8]/15 text-[#95C7A8]">
                            {btech.status}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-[#65A5B6] mt-0.5">
                          {btech.field}
                        </p>
                        <p className="text-xs sm:text-sm text-[#d5ddc1] mt-0.5">
                          {btech.institution}
                        </p>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#EFF6D5]/15 bg-[#433F5B]/65 px-2.5 py-1 text-[11px] font-mono text-[#d5ddc1]">
                      <Calendar className="w-3 h-3 text-[#65A5B6]" />
                      <span>{btech.period}</span>
                    </div>
                  </div>
                </div>

                {btech.semesters && (
                  <div className="mt-5 pt-4 border-t border-[#EFF6D5]/12">
                    <span className="block text-[11px] font-mono uppercase tracking-wider text-[#9ea69c] mb-2.5">
                      Semester Performance
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {btech.semesters.map((sem) => (
                        <div
                          key={sem.label}
                          className="rounded-xl border border-[#EFF6D5]/12 bg-[#191724]/55 px-3 py-2 hover:border-[#65A5B6]/60 transition-colors"
                        >
                          <span className="block text-[10px] font-mono text-[#9ea69c]">
                            {sem.label}
                          </span>
                          <span className="block font-display text-sm sm:text-base font-bold text-[#EFF6D5]">
                            {sem.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </SpotlightCard>
            </motion.div>
          )}

          {/* Schooling Compact Cards (Class 12 & Class 10) */}
          <div className="lg:col-span-5 min-w-0 grid gap-4">
            {schooling.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: (index + 1) * 0.08 }}
              >
                <SpotlightCard
                  spotlightColor="rgba(149, 199, 168, 0.22)"
                  className="p-4 sm:p-5 hover:border-[#95C7A8]/55"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#433F5B] to-[#272436] border border-[#95C7A8]/45">
                        <BookOpen className="w-4 h-4 text-[#65A5B6]" />
                      </div>
                      <div>
                        <h3 className="font-display text-base sm:text-lg font-bold text-[#EFF6D5] leading-snug">
                          {edu.degree}
                        </h3>
                        <p className="text-xs text-[#d5ddc1] mt-0.5">
                          {edu.institution} &bull; {edu.period}
                        </p>
                      </div>
                    </div>

                    {edu.highlightStat && (
                      <div className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#95C7A8]/40 bg-[#433F5B]/75 px-2.5 py-1.5">
                        <Award className="w-3.5 h-3.5 text-[#95C7A8]" />
                        <span className="font-display text-sm font-bold text-[#EFF6D5]">
                          {edu.highlightStat.value}
                        </span>
                      </div>
                    )}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
