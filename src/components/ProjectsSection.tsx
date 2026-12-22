import { useEffect, useState } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import {
  PORTFOLIO_DATA,
  type ProjectFilter,
  type ProjectItem,
} from '../data/portfolioData';
import { SafeImage } from './SafeImage';
import { TiltCard } from './TiltCard';

const FILTERS: ProjectFilter[] = [
  'All',
  'AI & Automation',
  'Computer Vision',
  'Mobile & Web',
  'Educational',
];

function ProjectCard({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}) {
  return (
    <TiltCard maxTilt={3} className="h-full">
      <article className="h-full flex flex-col overflow-hidden rounded-2xl bg-white border border-[#DADCE0] shadow-[0_2px_12px_rgba(32,33,36,0.06),0_1px_3px_rgba(32,33,36,0.06)] hover:border-[#1A73E8]/50 hover:-translate-y-1.5 hover:shadow-[0_18px_38px_rgba(32,33,36,0.10),0_8px_22px_rgba(26,115,232,0.12)] transition-all duration-300 group">
        <button
          type="button"
          onClick={() => onSelect(project)}
          aria-label={`Inspect ${project.title} details`}
          className="relative aspect-[16/9] w-full overflow-hidden bg-[#F1F3F4] border-b border-[#E8EAED] text-left cursor-pointer block"
        >
          <SafeImage
            src={project.image}
            alt={`${project.title} preview`}
            fallbackLabel={project.title}
            loading="lazy"
            className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
          />
          {project.status && (
            <span className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-white/95 border border-[#FBBC05] font-mono-tech text-[0.7rem] font-semibold text-[#202124] shadow-sm">
              {project.status}
            </span>
          )}
        </button>

        <div className="p-6 flex flex-col flex-1 gap-3">
          <div className="font-mono-tech text-[0.73rem] font-semibold text-[#1A73E8] uppercase tracking-[0.11em]">
            {project.category}
          </div>

          <h3 className="font-heading text-[1.22rem] font-bold text-[#202124] leading-snug">
            {project.title}
          </h3>

          <p className="text-[0.94rem] text-[#5F6368] leading-relaxed">
            {project.shortDescription}
          </p>

          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono-tech text-[0.76rem] text-[#5F6368] pt-0.5">
            {project.technologies.map((tech, idx) => (
              <span key={tech} className="inline-flex items-center gap-2">
                <span className="text-[#202124] font-medium">{tech}</span>
                {idx < project.technologies.length - 1 && (
                  <span className="text-[#80868B]" aria-hidden="true">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-3 mt-auto">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex items-center justify-center btn-primary-nd px-4 py-2 rounded-full font-heading text-[0.82rem] font-semibold whitespace-nowrap cursor-pointer"
            >
              View Details
            </button>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 btn-secondary-nd px-4 py-2 rounded-full font-heading text-[0.82rem] font-semibold whitespace-nowrap"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 btn-ghost-nd px-4 py-2 rounded-full font-heading text-[0.82rem] font-semibold whitespace-nowrap"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </article>
    </TiltCard>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectFilter>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const isAllView = filter === 'All';
  const visibleProjects = isAllView
    ? PORTFOLIO_DATA.projects
    : PORTFOLIO_DATA.projects.filter((p) => p.filterGroup === filter);

  // Clean 2-featured + 3 + 3 balanced rows when viewing all 8 projects
  const flagshipProjects = isAllView ? PORTFOLIO_DATA.projects.filter((p) => p.featured) : [];
  const standardProjects = isAllView ? PORTFOLIO_DATA.projects.filter((p) => !p.featured) : [];

  useEffect(() => {
    if (!selectedProject) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="relative z-10 py-20 sm:py-24 bg-white">
      <div className="w-full max-w-[1240px] mx-auto px-5 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div className="max-w-[680px]">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold tracking-[0.14em] uppercase text-[#1A73E8] mb-3">
              <span className="w-6 h-[2px] rounded bg-[#1A73E8]" aria-hidden="true" />
              <span>Portfolio</span>
            </div>
            <h2
              className="font-display font-bold tracking-[-0.02em] leading-[1.16] text-[#202124]"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 2.85rem)' }}
            >
              THINGS I&apos;VE BUILT
            </h2>
            <p className="mt-3.5 text-[#5F6368] text-[1.03rem] leading-relaxed">
              From computer vision and voice automation to cross-platform apps and SkillSetra AI.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#F1F3F4] border border-[#DADCE0] self-start lg:self-end"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {FILTERS.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                    active
                      ? 'bg-white text-[#1A73E8] shadow-[0_1px_3px_rgba(32,33,36,0.12)]'
                      : 'text-[#5F6368] hover:text-[#202124]'
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>

        {isAllView ? (
          <div className="grid gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {flagshipProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={setSelectedProject}
                />
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {standardProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={setSelectedProject}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {visibleProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        )}
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="no-print fixed inset-0 z-[90] bg-[#202124]/60 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedProject.title} details`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProject(null);
          }}
        >
          <div className="w-full max-w-[760px] max-h-[90vh] overflow-y-auto bg-white border border-[#DADCE0] rounded-[24px] shadow-[0_24px_64px_rgba(32,33,36,0.24)]">
            <div className="relative aspect-[16/9] overflow-hidden border-b border-[#DADCE0] bg-[#F1F3F4]">
              <SafeImage
                src={selectedProject.image}
                alt={selectedProject.title}
                fallbackLabel={selectedProject.title}
                className="w-full h-full object-cover object-top"
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project modal"
                className="absolute top-3.5 right-3.5 w-10 h-10 rounded-full bg-white/95 border border-[#DADCE0] text-[#202124] shadow-md grid place-items-center hover:border-[#1A73E8] hover:text-[#1A73E8] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-7 space-y-5">
              <div>
                <div className="font-mono-tech text-xs font-semibold text-[#1A73E8] uppercase tracking-[0.1em]">
                  {selectedProject.category}
                  {selectedProject.status ? ` · ${selectedProject.status}` : ''}
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#202124] mt-1">
                  {selectedProject.title}
                </h3>
              </div>

              <p className="text-[#5F6368] text-[0.98rem] leading-relaxed">
                {selectedProject.fullDescription}
              </p>

              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono-tech text-xs">
                {selectedProject.technologies.map((tech, idx) => (
                  <span key={tech} className="inline-flex items-center gap-2.5">
                    <span className="font-semibold text-[#202124]">{tech}</span>
                    {idx < selectedProject.technologies.length - 1 && (
                      <span className="text-[#80868B]" aria-hidden="true">
                        /
                      </span>
                    )}
                  </span>
                ))}
              </div>

              {(selectedProject.implementedFeatures ||
                selectedProject.plannedFeatures ||
                selectedProject.features) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {selectedProject.implementedFeatures && (
                    <div className="p-4 rounded-xl bg-[#F1F3F4] border border-[#DADCE0]">
                      <h4 className="font-mono-tech text-xs font-semibold text-[#1A73E8] uppercase mb-2.5">
                        Implemented
                      </h4>
                      <ul className="grid gap-1.5 text-sm text-[#5F6368]">
                        {selectedProject.implementedFeatures.map((feat) => (
                          <li key={feat} className="pl-4 relative">
                            <span className="absolute left-0 text-[#1A73E8]" aria-hidden="true">
                              •
                            </span>
                            {feat}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {selectedProject.plannedFeatures && (
                    <div className="p-4 rounded-xl bg-[#F1F3F4] border border-[#DADCE0]">
                      <h4 className="font-mono-tech text-xs font-semibold text-[#1A73E8] uppercase mb-2.5">
                        Planned Roadmap
                      </h4>
                      <ul className="grid gap-1.5 text-sm text-[#5F6368]">
                        {selectedProject.plannedFeatures.map((feat) => (
                          <li key={feat} className="pl-4 relative">
                            <span className="absolute left-0 text-[#1A73E8]" aria-hidden="true">
                              •
                            </span>
                            {feat}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {selectedProject.features && (
                    <div className="sm:col-span-2 p-4 rounded-xl bg-[#F1F3F4] border border-[#DADCE0]">
                      <h4 className="font-mono-tech text-xs font-semibold text-[#1A73E8] uppercase mb-2.5">
                        Key Capabilities
                      </h4>
                      <ul className="grid gap-1.5 text-sm text-[#5F6368]">
                        {selectedProject.features.map((feat) => (
                          <li key={feat} className="pl-4 relative">
                            <span className="absolute left-0 text-[#1A73E8]" aria-hidden="true">
                              •
                            </span>
                            {feat}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 btn-primary-nd px-5 py-2.5 rounded-full font-heading text-sm font-semibold"
                >
                  <Github className="w-4 h-4" />
                  <span>Open on GitHub</span>
                </a>
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 btn-ghost-nd px-5 py-2.5 rounded-full font-heading text-sm font-semibold"
                  >
                    <span>Open Live Demo</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
