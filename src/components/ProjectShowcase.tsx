import { useMemo, useState } from 'react';
import { ExternalLink, Github, Search, X } from 'lucide-react';
import { PROJECT_CATEGORIES } from '../data/sampleData';
import type { ProjectCategory, StudentProject } from '../types';
import { safeExternalUrl } from '../utils/safeUrl';
import { ProjectVisual } from './ProjectVisual';

interface ProjectShowcaseProps {
  projects: StudentProject[];
  selectedProject: StudentProject | null;
  onSelectProject: (project: StudentProject | null) => void;
  onOpenBuilder: () => void;
}

export function ProjectShowcase({
  projects,
  selectedProject,
  onSelectProject,
  onOpenBuilder,
}: ProjectShowcaseProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory = activeCategory === 'All' || project.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.studentName.toLowerCase().includes(q) ||
        project.studentCollege.toLowerCase().includes(q) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(q))
      );
    });
  }, [projects, searchQuery, activeCategory]);

  return (
    <div className="bg-white min-h-[75vh]">
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div className="space-y-2 max-w-2xl">
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B172A]">
              Project Showcase
            </h1>
            <p className="text-base text-slate-600">
              Explore student projects across Web Development, AI, Machine Learning,
              Cybersecurity, Python, Data Science, and Mobile Applications.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenBuilder}
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#0B172A] rounded-lg hover:bg-[#19325B] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            Add Your Project
          </button>
        </div>

        {/* Search and Category Filters */}
        <div className="mt-8 space-y-5">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by project, technology, student, or college..."
              className="w-full pl-10 pr-4 py-2.5 text-sm text-[#0B172A] bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
            />
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {(['All', ...PROJECT_CATEGORIES] as const).map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#0B172A] text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-[#0B172A]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-slate-500 tabular-nums">
            Showing {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
            {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
          </p>
        </div>

        {/* Project Grid */}
        {filteredProjects.length === 0 ? (
          <div className="mt-12 py-16 px-6 text-center border border-slate-200 rounded-2xl bg-[#F8FAFC] space-y-3">
            <h2 className="font-display text-lg font-semibold text-[#0B172A]">
              No matching projects found
            </h2>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              Try a broader search term or switch back to all categories to view every
              student showcase.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All');
              }}
              className="mt-2 px-4 py-2 text-sm font-medium text-white bg-[#0B172A] rounded-lg hover:bg-[#19325B] transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => {
              const githubHref = safeExternalUrl(project.githubUrl);
              const demoHref = safeExternalUrl(project.liveDemoUrl);
              return (
                <article
                  key={project.id}
                  className="group flex flex-col bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-slate-300 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="aspect-[4/3] w-full overflow-hidden bg-slate-100 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2563EB]"
                  >
                    <ProjectVisual
                      imageUrl={project.imageUrl}
                      title={project.title}
                      category={project.category}
                      visualVariant={project.visualVariant}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </button>

                  <div className="p-6 flex flex-col flex-1 gap-3">
                    <div className="text-xs text-slate-500 flex flex-wrap items-center gap-1.5">
                      <span className="font-medium text-[#2563EB]">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.studentName}</span>
                    </div>

                    <h2 className="font-display text-lg font-semibold text-[#0B172A] leading-snug">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="text-left hover:text-[#2563EB] transition-colors"
                      >
                        {project.title}
                      </button>
                    </h2>

                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-3 flex-1">
                      {project.description}
                    </p>

                    <p className="text-xs text-slate-500">
                      {project.technologies.join(' · ')}
                    </p>

                    <div className="pt-4 mt-auto border-t border-slate-100 flex items-center justify-between gap-4 text-xs font-medium">
                      <div className="flex items-center gap-4">
                        {githubHref && (
                          <a
                            href={githubHref}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-slate-700 hover:text-[#0B172A]"
                          >
                            <Github className="w-3.5 h-3.5" />
                            GitHub
                          </a>
                        )}
                        {demoHref && (
                          <a
                            href={demoHref}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-[#2563EB] hover:text-[#1D4ED8]"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            Live Demo
                          </a>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="text-slate-700 hover:text-[#0B172A] underline underline-offset-4 decoration-slate-300"
                      >
                        Inspect
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-[#0B172A]/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => onSelectProject(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-slate-100 overflow-hidden">
              <ProjectVisual
                imageUrl={selectedProject.imageUrl}
                title={selectedProject.title}
                category={selectedProject.category}
                visualVariant={selectedProject.visualVariant}
              />
              <button
                type="button"
                onClick={() => onSelectProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/95 text-[#0B172A] flex items-center justify-center hover:bg-white shadow-sm"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-[#2563EB]">
                  {selectedProject.category} · {selectedProject.createdAt}
                </p>
                <h2
                  id="project-modal-title"
                  className="font-display text-2xl font-bold text-[#0B172A]"
                >
                  {selectedProject.title}
                </h2>
                <p className="text-sm text-slate-600">
                  Built by <strong className="font-semibold text-[#0B172A]">{selectedProject.studentName}</strong>
                  {' · '}
                  {selectedProject.studentCourse}
                  {' · '}
                  {selectedProject.studentCollege}
                </p>
              </div>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="pt-4 border-t border-slate-200 space-y-2">
                <h3 className="text-xs font-semibold text-slate-500">Technologies Used</h3>
                <p className="text-sm font-medium text-[#0B172A]">
                  {selectedProject.technologies.join(' · ')}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-3">
                {safeExternalUrl(selectedProject.githubUrl) && (
                  <a
                    href={safeExternalUrl(selectedProject.githubUrl)!}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B172A] rounded-lg hover:bg-[#19325B] transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    View GitHub Repository
                  </a>
                )}
                {safeExternalUrl(selectedProject.liveDemoUrl) && (
                  <a
                    href={safeExternalUrl(selectedProject.liveDemoUrl)!}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0B172A] border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Open Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
