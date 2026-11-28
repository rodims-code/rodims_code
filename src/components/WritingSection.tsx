import { ENGINEERING_NOTES, EngineeringNote } from '../data/portfolioData';

interface WritingSectionProps {
  onSelectNote: (note: EngineeringNote) => void;
}

export function WritingSection({ onSelectNote }: WritingSectionProps) {
  return (
    <section
      id="writing"
      className="max-w-6xl mx-auto px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-xl"
    >
      <div className="flex flex-col gap-gutter-xs">
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
          Engineering Notes
        </h2>
        <p className="font-body text-body-md text-on-surface-variant max-w-prose">
          Field notes on database migrations, full-stack TypeScript routing, and frontend performance.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
        {ENGINEERING_NOTES.map((note) => (
          <button
            key={note.id}
            type="button"
            onClick={() => onSelectNote(note)}
            className="text-left bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-primary hover:bg-surface-container-high transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary h-full cursor-pointer group"
          >
            <div className="flex flex-col gap-gutter-sm">
              <header className="flex items-start justify-between gap-gutter-sm">
                <h3 className="font-title text-title-md text-on-surface group-hover:text-primary transition-colors duration-state-change">
                  {note.title}
                </h3>
                <span className="material-symbols-outlined text-title-md text-primary shrink-0" aria-hidden="true">
                  arrow_outward
                </span>
              </header>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">{note.summary}</p>
            </div>
            <span className="font-mono text-mono-sm text-secondary">{note.meta}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
