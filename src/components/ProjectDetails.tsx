import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react';
import { PROJECTS_DATA, ProjectItem } from '../data/projects';
import { ProjectMockup } from './ProjectMockups';

interface ProjectDetailsProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectDetails({
  project,
  onClose,
  onSelectProject,
}: ProjectDetailsProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  const currentIndex = project
    ? PROJECTS_DATA.findIndex((p) => p.id === project.id)
    : -1;
  const prevProject =
    currentIndex > 0
      ? PROJECTS_DATA[currentIndex - 1]
      : PROJECTS_DATA[PROJECTS_DATA.length - 1];
  const nextProject =
    currentIndex >= 0 && currentIndex < PROJECTS_DATA.length - 1
      ? PROJECTS_DATA[currentIndex + 1]
      : PROJECTS_DATA[0];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-case-study-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-end justify-center bg-[#090A0D]/85 backdrop-blur-md sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-t-3xl border border-[#F5F6F8]/14 bg-[#101114] shadow-2xl sm:rounded-3xl"
          >
            {/* Top Sticky Modal Bar */}
            <div className="flex items-center justify-between border-b border-[#F5F6F8]/10 bg-[#151A24] px-5 py-4 sm:px-8">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-medium tracking-[0.2em] text-[#4D7CFE]">
                  CASE STUDY {project.number}
                </span>
                <span className="hidden text-[#F5F6F8]/20 sm:inline">|</span>
                <span className="hidden text-xs text-[#969BA5] sm:inline">
                  {project.subtitle}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F5F6F8]/14 bg-[#101114] text-[#F5F6F8] transition-colors hover:border-[#4D7CFE]"
                aria-label="Close case study"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Case Study Content */}
            <div className="flex-1 overflow-y-auto px-5 py-7 sm:px-8 sm:py-10">
              {/* Title & Overview */}
              <div className="max-w-3xl">
                <span className="inline-block rounded-full border border-[#F5F6F8]/12 bg-[#151A24] px-3 py-1 text-xs text-[#969BA5] sm:hidden">
                  {project.subtitle}
                </span>
                <h2
                  id="case-study-title"
                  className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F6F8] sm:mt-0 sm:text-4xl"
                >
                  {project.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#969BA5] sm:text-lg">
                  {project.overview}
                </p>
              </div>

              {/* Large Visual Preview */}
              <div className="mt-8">
                <ProjectMockup type={project.mockupType} />
              </div>

              {/* Problem & Solution Split */}
              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-[#F5F6F8]/10 bg-[#151A24]/60 p-6">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#4D7CFE]">
                    Problem Being Addressed
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#F5F6F8]/85 sm:text-base">
                    {project.problem}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#F5F6F8]/10 bg-[#151A24]/60 p-6">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#4D7CFE]">
                    Solution
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#F5F6F8]/85 sm:text-base">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Key Features & Contribution */}
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-12">
                <div className="rounded-2xl border border-[#F5F6F8]/10 bg-[#151A24]/40 p-6 md:col-span-7">
                  <div className="flex items-center gap-2 font-display text-base font-semibold text-[#F5F6F8]">
                    <Layers className="h-4 w-4 text-[#4D7CFE]" />
                    <span>Key Features</span>
                  </div>
                  <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {project.keyFeatures.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-[#969BA5]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4D7CFE]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#F5F6F8]/10 bg-[#151A24]/40 p-6 md:col-span-5">
                  <div className="flex items-center gap-2 font-display text-base font-semibold text-[#F5F6F8]">
                    <UserCheck className="h-4 w-4 text-[#4D7CFE]" />
                    <span>My Contribution</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#969BA5]">
                    {project.contribution}
                  </p>
                </div>
              </div>

              {/* Tech Stack & Live Links */}
              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#F5F6F8]/10 pt-8 md:grid-cols-2">
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#969BA5]">
                    <Sparkles className="h-3.5 w-3.5 text-[#4D7CFE]" />
                    <span>Technology Stack</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#4D7CFE]/40 bg-[#4D7CFE]/10 px-3.5 py-1.5 font-mono text-xs text-[#F5F6F8]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#969BA5]">
                    Project Access &amp; Links
                  </p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    {project.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#4D7CFE] px-5 py-2.5 text-xs font-medium text-white transition-opacity hover:opacity-90"
                      >
                        <span>{link.label}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Case Study Switcher */}
            <div className="flex items-center justify-between border-t border-[#F5F6F8]/10 bg-[#151A24] px-5 py-3.5 sm:px-8">
              <button
                type="button"
                onClick={() => onSelectProject(prevProject)}
                className="inline-flex items-center gap-2 text-xs font-medium text-[#969BA5] transition-colors hover:text-[#F5F6F8]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Previous: {prevProject.title}</span>
                <span className="sm:hidden">Prev ({prevProject.number})</span>
              </button>

              <button
                type="button"
                onClick={() => onSelectProject(nextProject)}
                className="inline-flex items-center gap-2 text-xs font-medium text-[#F5F6F8] transition-colors hover:text-[#4D7CFE]"
              >
                <span className="hidden sm:inline">Next: {nextProject.title}</span>
                <span className="sm:hidden">Next ({nextProject.number})</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
