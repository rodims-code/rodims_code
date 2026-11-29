import { FEATURED_PROJECTS, getProjectContribution, ProjectItem, StackFilter } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface ProjectsSectionProps {
  activeFilter: StackFilter;
  onFilterChange: (filter: StackFilter) => void;
  onSelectProject: (project: ProjectItem) => void;
}

const FILTER_OPTIONS: Array<{ value: StackFilter; label: string }> = [
  { value: 'all', label: 'Tous les projets' },
  { value: 'django', label: 'Python & Django' },
  { value: 'js', label: 'JavaScript' },
];

export function ProjectsSection({
  activeFilter,
  onFilterChange,
  onSelectProject,
}: ProjectsSectionProps) {
  const visibleProjects = FEATURED_PROJECTS.filter(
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
            Projets sélectionnés
          </h2>
          <p className="font-body text-body-md text-on-surface-variant max-w-prose">
            Des projets de santé, d’éducation, de paiement et de services numériques à Kinshasa.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Filtrer les projets par stack">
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
        {visibleProjects.map((project) => (
          <article
            key={project.id}
            className="bg-surface-container border border-outline-variant rounded-md overflow-hidden flex flex-col h-full transition-colors duration-state-change hover:border-outline"
          >
            <div className="aspect-video w-full bg-surface-container-lowest overflow-hidden border-b border-outline-variant">
              <ResilientImage
                src={project.imageUrl}
                alt={project.imageAlt}
                fallbackLabel={project.title}
                fallbackIcon="terminal"
                className="w-full h-full object-cover transition-transform duration-surface-enter"
                width={1200}
                height={675}
              />
            </div>
            <div className="p-gutter-lg flex flex-1 flex-col gap-gutter-md">
              <header className="flex flex-col gap-gutter-xs">
                <span
                  className={`font-label text-label-md ${
                    project.status === 'mvp-dev' ? 'text-primary' : 'text-secondary'
                  }`}
                >
                  {project.statusLabel}
                </span>
                <span className="font-mono text-mono-sm text-on-surface-variant">{project.stackLabel}</span>
                <h3 className="font-title text-title-lg text-on-surface">{project.title}</h3>
              </header>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">{project.description}</p>
              {getProjectContribution(project) && (
                <p className="font-body text-body-md text-on-surface">
                  <span className="font-semibold">Contribution : </span>
                  {getProjectContribution(project)}
                </p>
              )}
              <div className="flex flex-wrap gap-gutter-xs">
                {project.stackDetails.map((technology) => (
                  <span
                    key={technology}
                    className="px-2.5 py-1 rounded bg-surface-container-high font-mono text-mono-sm text-on-surface"
                  >
                    {technology}
                  </span>
                ))}
              </div>
              <div className="mt-auto flex flex-wrap items-center gap-gutter-md pt-gutter-md border-t border-outline-variant">
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label text-label-lg text-primary hover:underline inline-flex items-center gap-gutter-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
                >
                  <span>Voir la démo</span>
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    open_in_new
                  </span>
                </a>
                {project.codeUrl && (
                  <a
                    href={project.codeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-label text-label-lg text-secondary hover:underline inline-flex items-center gap-gutter-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary rounded-sm"
                  >
                    <span>Code</span>
                    <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                      open_in_new
                    </span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="ml-auto font-label text-label-md text-on-surface-variant hover:text-primary underline cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
                >
                  Étude de projet
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
