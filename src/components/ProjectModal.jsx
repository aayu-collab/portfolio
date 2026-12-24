import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Layers, X, CheckCircle2 } from 'lucide-react';
import ProjectVisual from './ui/ProjectVisuals';
import { GitHubIcon } from './ui/BrandIcons';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key={project.id}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          {/* Backdrop */}
          <div
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Modal Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl glass-panel border border-white/15 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-3.5 right-3.5 z-20 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-black/60 border border-white/15 text-slate-200 hover:bg-black/80 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <X className="w-4 h-4" />
            </button>

            <ProjectVisual visualType={project.visualType} />

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <span
                  className={`px-2.5 py-0.5 text-xs font-mono rounded-full border ${project.badgeColor}`}
                >
                  {project.category}
                </span>
                <span className="text-xs font-mono text-slate-400">
                  Featured Project
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold text-white"
              >
                {project.name}
              </h3>
              <p className="mt-1 text-sm sm:text-base font-medium text-sky-300">
                {project.title}
              </p>

              <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                {project.description}
              </p>

              {/* Architecture & Key Capabilities */}
              <div className="mt-6">
                <h4 className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                  <Layers className="w-3.5 h-3.5 text-violet-300" />
                  <span>Key Highlights</span>
                </h4>
                <ul className="space-y-2.5">
                  {project.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-slate-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="mt-6">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg border border-white/10 bg-white/[0.04] text-xs font-mono text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110 transition-all"
                >
                  <GitHubIcon className="w-4 h-4" />
                  <span>
                    {project.isPlaceholderRepo ? 'View GitHub Repositories' : 'Source Code'}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-300 hover:bg-white/[0.08] hover:text-white transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
