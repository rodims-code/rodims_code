import { STACK_PILLARS, StackFilter } from '../data/portfolioData';

interface StackSectionProps {
  onFilterSelect: (filter: StackFilter) => void;
}

export function StackSection({ onFilterSelect }: StackSectionProps) {
  const handlePillarExplore = (pillarId: string) => {
    onFilterSelect(pillarId === 'backend' ? 'django' : 'js');
    const target = document.getElementById('projects');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="stack" className="bg-surface-container-low border-y border-outline-variant transition-colors duration-state-change">
      <div className="max-w-6xl mx-auto px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Full-Stack Architecture
            </h2>
            <p className="font-body text-body-md text-on-surface-variant max-w-prose">
              Deep specialization in Python/Django backends paired with modern JavaScript meta-frameworks.
            </p>
          </div>
          <span className="font-mono text-mono-sm text-primary whitespace-nowrap">END-TO-END DELIVERY</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {STACK_PILLARS.map((pillar) => {
            const accentText = pillar.accent === 'primary' ? 'text-primary' : 'text-secondary';
            return (
              <div
                key={pillar.id}
                className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-lg h-full"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className={`font-mono text-mono-sm ${accentText}`}>{pillar.kicker}</span>
                    <span className={`material-symbols-outlined text-title-lg ${accentText}`} aria-hidden="true">
                      {pillar.icon}
                    </span>
                  </div>
                  <h3 className="font-title text-title-lg text-on-surface">{pillar.title}</h3>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {pillar.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
                  <div className="flex flex-wrap gap-gutter-xs">
                    {pillar.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded bg-surface-container-high font-mono text-mono-sm text-on-surface"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => handlePillarExplore(pillar.id)}
                    className={`font-label text-label-md ${accentText} hover:underline inline-flex items-center gap-1 whitespace-nowrap cursor-pointer`}
                  >
                    <span>Filter Projects</span>
                    <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                      arrow_downward
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
