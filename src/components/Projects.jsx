import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Eye, Layers3 } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import ProjectVisual from './ui/ProjectVisuals';
import ProjectModal from './ProjectModal';
import { GitHubIcon } from './ui/BrandIcons';
import { PROJECTS } from '../data/portfolioData';

const CATEGORIES = ['All', 'AI / ML', 'Full-Stack', 'Computer Vision'];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-14">
          <div className="mb-0 [&>div]:mb-0">
            <SectionHeading
              eyebrow="Featured Projects"
              title="Selected Engineering"
              highlight="Work"
              subtitle="Practical systems combining full-stack development, deep learning, computer vision, and generative AI."
            />
          </div>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2 self-start lg:self-end"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative px-4 py-2 text-xs sm:text-sm font-medium rounded-xl border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DEB67C] ${
                    active
                      ? 'text-[#1a1410] font-semibold border-[#DEB67C] bg-[#DEB67C] shadow-[0_0_20px_-6px_rgba(222,182,124,0.6)]'
                      : 'text-[#dfd3bc] border-[#F5EBD4]/15 bg-[#614E3E]/40 hover:text-[#F5EBD4] hover:border-[#DEB67C]/45'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 ${
            selectedCategory === 'All' ? 'lg:grid-cols-6' : 'lg:grid-cols-2'
          } gap-6`}
        >
          {filteredProjects.map((project, index) => {
            const spanClass =
              selectedCategory === 'All'
                ? index < 2
                  ? 'lg:col-span-3'
                  : 'lg:col-span-2'
                : 'lg:col-span-1';

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -5 }}
                className={`group relative flex flex-col rounded-2xl glass-panel border border-[#F5EBD4]/12 transition-colors duration-300 overflow-hidden ${project.borderAccent} ${spanClass}`}
              >
                {/* Hover Top Ambient Gradient */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                {/* Unique Custom Visual Header */}
                <div className="relative z-10">
                  <ProjectVisual visualType={project.visualType} />
                </div>

                {/* Card Body */}
                <div className="relative z-10 flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono border ${project.badgeColor}`}
                    >
                      <Layers3 className="w-3 h-3" />
                      {project.category}
                    </span>

                    <span className="text-[11px] font-mono text-[#b1a08d]">
                      0{PROJECTS.findIndex((p) => p.id === project.id) + 1}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F5EBD4] group-hover:text-[#DEB67C] transition-colors">
                    {project.name}
                  </h3>

                  <p className="mt-1 text-xs sm:text-sm font-medium text-[#cbb6a0]">
                    {project.title}
                  </p>

                  <p className="mt-3 text-sm text-[#dfd3bc] leading-relaxed flex-1">
                    {project.description}
                  </p>

                  {/* Tech Stack Tags */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg border border-[#F5EBD4]/12 bg-[#1a1410]/55 text-[11px] font-mono text-[#edd9b7]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Card Footer Actions */}
                  <div className="mt-6 pt-4 border-t border-[#F5EBD4]/10 flex items-center justify-between gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-[#F5EBD4]/15 bg-[#614E3E]/40 px-3.5 py-2 text-xs font-medium text-[#F5EBD4] hover:border-[#DEB67C]/65 hover:bg-[#614E3E]/70 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DEB67C]"
                    >
                      <GitHubIcon className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium text-[#DEB67C] hover:text-[#F5EBD4] hover:bg-[#DEB67C]/15 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DEB67C]"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Project Details</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
