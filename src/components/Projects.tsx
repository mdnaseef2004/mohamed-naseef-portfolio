import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Layers } from 'lucide-react';
import { PROJECTS_DATA, ProjectItem } from '../data/projects';
import { ProjectMockup } from './ProjectMockups';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function Projects({ onSelectProject }: ProjectsProps) {
  return (
    <section
      id="projects"
      className="relative border-b border-[#F5F6F8]/10 bg-[#101114] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 flex flex-col justify-between gap-6 border-b border-[#F5F6F8]/10 pb-8 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#4D7CFE]">
              04 / FEATURED WORK
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#F5F6F8] sm:text-5xl">
              Selected Digital Solutions.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#969BA5]">
            Real platforms and operational software systems built to simplify
            admissions, guest relationships, enquiries, and event workflows.
            Select any project to read its full case study.
          </p>
        </motion.div>

        {/* Alternating Editorial Project Showcase */}
        <div className="space-y-16 lg:space-y-24">
          {PROJECTS_DATA.map((project, index) => {
            const isEven = index % 2 === 1;
            const liveLinks = project.links.filter((l) => Boolean(l.url));

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="group grid grid-cols-1 items-center gap-8 rounded-3xl border border-[#F5F6F8]/10 bg-[#151A24]/45 p-5 transition-colors duration-300 hover:border-[#4D7CFE]/45 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10"
              >
                {/* Visual Preview Mockup */}
                <div
                  onClick={() => onSelectProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  aria-label={`Open case study for ${project.title}`}
                  className={`cursor-pointer overflow-hidden rounded-2xl transition-transform duration-500 group-hover:-translate-y-1 lg:col-span-7 ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <ProjectMockup type={project.mockupType} />
                </div>

                {/* Editorial Details Column */}
                <div
                  className={`flex flex-col justify-between lg:col-span-5 ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs font-medium tracking-[0.2em] text-[#4D7CFE]">
                        PROJECT {project.number}
                      </span>
                      <span className="rounded-full border border-[#F5F6F8]/12 bg-[#101114] px-3 py-1 text-[11px] font-medium text-[#969BA5]">
                        {project.subtitle}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#F5F6F8] sm:text-3xl">
                      {project.title}
                    </h3>

                    <p className="mt-4 text-base leading-relaxed text-[#969BA5]">
                      {project.shortDescription}
                    </p>

                    {/* Key Feature Highlights */}
                    <div className="mt-6 border-t border-[#F5F6F8]/10 pt-5">
                      <p className="mb-3 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#969BA5]">
                        <Layers className="h-3.5 w-3.5 text-[#4D7CFE]" />
                        Key Capabilities
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.keyFeatures.slice(0, 5).map((feat) => (
                          <span
                            key={feat}
                            className="rounded-lg border border-[#F5F6F8]/10 bg-[#101114] px-2.5 py-1 text-xs text-[#F5F6F8]/85"
                          >
                            {feat}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Technology Tags */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#4D7CFE]/35 bg-[#4D7CFE]/10 px-3 py-1 font-mono text-[11px] text-[#F5F6F8]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#4D7CFE] px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-[#3d6ceb]"
                    >
                      <span>View Case Study</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>

                    {liveLinks.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#F5F6F8]/16 bg-[#101114] px-4 py-2.5 text-xs font-medium text-[#F5F6F8] transition-colors hover:border-[#4D7CFE]"
                      >
                        <span>{link.label}</span>
                        <ExternalLink className="h-3.5 w-3.5 text-[#4D7CFE]" />
                      </a>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
