import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = 'left',
}) {
  const alignClasses =
    align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col max-w-3xl mb-12 md:mb-16 ${alignClasses}`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 px-3.5 py-1 mb-4 text-xs font-mono uppercase tracking-widest rounded-full border border-[#DEB67C]/40 bg-[#614E3E]/45 text-[#DEB67C]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#F5EBD4] animate-pulse" />
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#F5EBD4] leading-tight">
        {title}{' '}
        {highlight && <span className="text-gradient-accent">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-[#dfd3bc] leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
