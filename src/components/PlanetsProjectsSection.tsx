import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import {
  COSMIC_ARCHIVE,
  PLANET_PROJECTS,
  ProjectCaseStudy,
} from '../data/portfolioData';
import { ProjectEnvironmentStage } from './ProjectEnvironmentStage';

export const PlanetsProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section
      id="projects"
      className="relative border-t border-[#4B8DFF]/15 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <span className="font-interface text-xs font-medium uppercase tracking-[0.28em] text-[#65DDF5]">
              02 — PROJECTS // THE PROJECT WORLDS
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#EAF5FF] sm:text-5xl">
              Systems in <span className="cosmic-text-gradient">Real Environments</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#EAF5FF]/75 sm:text-base">
            Each project opens into its own real-world domain—from clinical validation rooms
            and smart EV grids to predictive factories and analytical data streams.
          </p>
        </motion.div>

        {/* Project Environment Showcase Rows */}
        <div className="space-y-24">
          {PLANET_PROJECTS.map((project, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.75 }}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12"
              >
                {/* Real-World 3D Tilt Project Environment */}
                <div
                  className={`relative lg:col-span-6 ${
                    reversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-4 rounded-3xl opacity-25 blur-2xl"
                    style={{
                      background: `radial-gradient(circle, ${project.accentColor}, transparent 70%)`,
                    }}
                  />
                  <ProjectEnvironmentStage
                    project={project}
                    onClick={() => setSelectedProject(project)}
                  />
                </div>

                {/* Project Narrative */}
                <div
                  className={`lg:col-span-6 ${
                    reversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-3 font-interface text-xs uppercase tracking-[0.22em]">
                    <span style={{ color: project.accentColor }}>
                      PROJECT {project.number}
                    </span>
                    <span className="text-[#EAF5FF]/40">•</span>
                    <span className="text-[#EAF5FF]/70">{project.domain}</span>
                  </div>

                  <h3 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#EAF5FF] sm:text-4xl">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-interface text-sm font-medium text-[#65DDF5]">
                    {project.subtitle}
                  </p>

                  <p className="mt-5 text-base leading-relaxed text-[#EAF5FF]/85">
                    {project.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#4B8DFF]/30 bg-[#07152B]/65 px-3 py-1 font-interface text-xs text-[#EAF5FF]/90 backdrop-blur-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="focus-ring inline-flex items-center gap-2 rounded-full bg-[#4B8DFF] px-5 py-3 font-interface text-xs font-semibold uppercase tracking-[0.16em] text-[#EAF5FF] shadow-[0_0_24px_rgba(75,141,255,0.35)] transition-transform hover:scale-[1.03]"
                    >
                      Explore World
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Verified Additional Star Systems */}
        <div className="mt-24 border-t border-[#4B8DFF]/20 pt-14">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-2 font-interface text-xs uppercase tracking-[0.22em] text-[#6854B8]">
                <Sparkles className="h-3.5 w-3.5 text-[#65DDF5]" />
                BEYOND THE MAIN WORLDS
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#EAF5FF]">
                Additional Explorations &amp; Builds
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {COSMIC_ARCHIVE.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-[#4B8DFF]/20 bg-[#07152B]/45 p-6 backdrop-blur-sm transition-colors hover:border-[#65DDF5]/45"
              >
                <div>
                  <span className="font-interface text-[11px] uppercase tracking-[0.18em] text-[#65DDF5]">
                    {item.category}
                  </span>
                  <h4 className="mt-2 font-display text-xl font-semibold text-[#EAF5FF]">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#EAF5FF]/80">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#4B8DFF]/15 pt-4">
                  <div className="flex flex-wrap gap-2">
                    {item.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-[#02050C]/70 px-2.5 py-0.5 font-interface text-[11px] text-[#EAF5FF]/75"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  {item.liveUrl && (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="focus-ring inline-flex items-center gap-1 font-interface text-xs text-[#EAF5FF] hover:text-[#65DDF5]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Full-Screen Real-World Project Environment Experience */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-experience-title"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="nebula-backdrop fixed inset-0 z-50 overflow-y-auto bg-[#02050C]/95 backdrop-blur-xl"
          >
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-12">
              <div className="flex items-center justify-between gap-4 border-b border-[#4B8DFF]/20 pb-5">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="focus-ring inline-flex items-center gap-2 rounded-full border border-[#65DDF5]/40 bg-[#07152B]/80 px-4 py-2 font-interface text-xs uppercase tracking-[0.16em] text-[#EAF5FF] transition-colors hover:border-[#65DDF5]"
                >
                  <ArrowLeft className="h-4 w-4 text-[#65DDF5]" />
                  Return to Projects
                </button>
                <span className="font-interface text-xs uppercase tracking-[0.2em] text-[#65DDF5]">
                  PROJECT {selectedProject.number} // {selectedProject.environmentTag}
                </span>
              </div>

              {/* Large Cinematic Project Visual + Header */}
              <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <ProjectEnvironmentStage project={selectedProject} expanded />
                </div>

                <div className="lg:col-span-5">
                  <span className="font-interface text-xs uppercase tracking-[0.22em] text-[#65DDF5]">
                    {selectedProject.domain}
                  </span>
                  <h3
                    id="project-experience-title"
                    className="mt-2 font-display text-3xl font-bold text-[#EAF5FF] sm:text-4xl"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="mt-2 font-interface text-base text-[#4B8DFF]">
                    {selectedProject.subtitle}
                  </p>
                  <p className="mt-5 text-base leading-relaxed text-[#EAF5FF]/85">
                    {selectedProject.summary}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {selectedProject.techStack.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-[#4B8DFF]/40 bg-[#07152B] px-3.5 py-1 font-interface text-xs text-[#EAF5FF]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {selectedProject.liveUrl && (
                    <div className="mt-6 flex flex-wrap gap-3">
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="focus-ring inline-flex items-center gap-2 rounded-full border border-[#65DDF5] px-5 py-2.5 font-interface text-xs font-semibold uppercase tracking-[0.16em] text-[#EAF5FF]"
                      >
                        <ExternalLink className="h-4 w-4 text-[#65DDF5]" />
                        Live Project
                      </a>
                    </div>
                  )}
                </div>
              </div>

              {/* Problem, Solution, Contribution & Implementation */}
              <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-[#4B8DFF]/25 bg-[#07152B]/55 p-6">
                  <span className="font-interface text-xs uppercase tracking-[0.2em] text-[#65DDF5]">
                    The Problem
                  </span>
                  <p className="mt-3 text-sm leading-relaxed text-[#EAF5FF]/85 sm:text-base">
                    {selectedProject.problemStatement}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#4B8DFF]/25 bg-[#07152B]/55 p-6">
                  <span className="font-interface text-xs uppercase tracking-[0.2em] text-[#4B8DFF]">
                    The Solution
                  </span>
                  <p className="mt-3 text-sm leading-relaxed text-[#EAF5FF]/85 sm:text-base">
                    {selectedProject.proposedSolution}
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-[#4B8DFF]/25 bg-[#07152B]/45 p-6">
                <span className="font-interface text-xs uppercase tracking-[0.2em] text-[#6854B8]">
                  My Contribution
                </span>
                <p className="mt-2.5 text-sm leading-relaxed text-[#EAF5FF]/90 sm:text-base">
                  {selectedProject.contribution}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-[#4B8DFF]/15 pt-5">
                  {selectedProject.implementationDetails.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#EAF5FF]/85"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#65DDF5]" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selectedProject.availabilityNote && (
                <p className="mt-5 font-interface text-xs text-[#EAF5FF]/60">
                  Note: {selectedProject.availabilityNote}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
