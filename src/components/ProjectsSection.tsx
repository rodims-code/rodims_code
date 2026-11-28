import {
  ARCHIVE_PROJECTS,
  FEATURED_PROJECTS,
  ProjectItem,
  StackFilter,
} from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface ProjectsSectionProps {
  activeFilter: StackFilter;
  onFilterChange: (filter: StackFilter) => void;
  onSelectProject: (project: ProjectItem) => void;
  onRequestWalkthrough: (project: ProjectItem) => void;
}

const FILTER_OPTIONS: Array<{ value: StackFilter; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'django', label: 'Python & Django' },
  { value: 'js', label: 'Full-Stack JS' },
];

export function ProjectsSection({
  activeFilter,
  onFilterChange,
  onSelectProject,
  onRequestWalkthrough,
}: ProjectsSectionProps) {
  const visibleFeatured = FEATURED_PROJECTS.filter(
    (project) => activeFilter === 'all' || project.tags.includes(activeFilter),
  );

  const visibleArchive = ARCHIVE_PROJECTS.filter(
    (project) => activeFilter === 'all' || project.tags.includes(activeFilter),
  );

  return (
    <section
      id="projects"
      className="max-w-6xl mx-auto px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-xl"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Selected Projects
          </h2>
          <p className="font-body text-body-md text-on-surface-variant max-w-prose">
            Production builds across SaaS analytics, real-time developer tooling, and headless commerce.
          </p>
        </div>

        {/* Interactive Filter Controls */}
        <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Filter projects by stack">
          {FILTER_OPTIONS.map((option) => {
            const isSelected = activeFilter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onFilterChange(option.value)}
                className={`inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  isSelected
                    ? 'bg-primary-container text-on-primary-container'
                    : 'bg-surface-container-low text-on-surface border border-outline-variant hover:bg-surface-container-high'
                }`}
              >
                <span className="font-label text-label-md">{option.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured Project Cards Grid */}
      {visibleFeatured.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {visibleFeatured.map((project) => (
            <article
              key={project.id}
              className="bg-surface-container border border-outline-variant rounded-md overflow-hidden flex flex-col justify-between h-full transition-colors duration-state-change hover:border-outline"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Inspect ${project.title} architecture details`}
                  className="block w-full text-left cursor-pointer group focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-secondary"
                >
                  <div className="aspect-video w-full bg-surface-container-lowest overflow-hidden border-b border-outline-variant">
                    <ResilientImage
                      src={project.imageUrl || ''}
                      alt={project.imageAlt || project.title}
                      fallbackLabel={project.title}
                      fallbackIcon="terminal"
                      className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                    <header className="flex flex-col gap-gutter-xs">
                      <span className="font-mono text-mono-sm text-secondary">{project.stackLabel}</span>
                      <h3 className="font-title text-title-lg text-on-surface group-hover:text-primary transition-colors duration-state-change">
                        {project.title}
                      </h3>
                    </header>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      {project.description}
                    </p>
                  </div>
                </button>
              </div>

              <footer className="px-gutter-lg py-gutter-md border-t border-outline-variant flex items-center justify-between gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => onRequestWalkthrough(project)}
                  className="font-label text-label-lg text-primary hover:underline inline-flex items-center gap-gutter-xs whitespace-nowrap cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
                >
                  <span>Request Walkthrough</span>
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    arrow_outward
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="font-mono text-mono-sm text-on-surface-variant hover:text-secondary transition-colors duration-state-change whitespace-nowrap cursor-pointer"
                >
                  Case Study
                </button>
              </footer>
            </article>
          ))}
        </div>
      ) : (
        <div className="bg-surface-container border border-outline-variant rounded-md p-gutter-xl text-center">
          <p className="font-body text-body-md text-on-surface-variant">
            No featured projects match this filter.
          </p>
        </div>
      )}

      {/* Additional Projects Archive List */}
      {visibleArchive.length > 0 && (
        <div className="bg-surface-container-low border border-outline-variant rounded-md divide-y divide-outline-variant">
          {visibleArchive.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectProject(item)}
              className="w-full text-left px-gutter-lg py-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm hover:bg-surface-container transition-colors duration-state-change cursor-pointer group focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-secondary"
            >
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-title text-title-md text-on-surface group-hover:text-primary transition-colors duration-state-change">
                  {item.title}
                </span>
                <span className="font-body text-body-md text-on-surface-variant">{item.description}</span>
              </div>
              <div className="flex items-center gap-gutter-md shrink-0">
                <span className="font-mono text-mono-sm text-secondary whitespace-nowrap">{item.stackLabel}</span>
                <span
                  className="material-symbols-outlined text-title-md text-on-surface-variant group-hover:text-primary transition-colors duration-state-change"
                  aria-hidden="true"
                >
                  arrow_outward
                </span>
              </div>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
