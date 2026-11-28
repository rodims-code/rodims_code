import { BRAND_ASSETS, HERO_METRICS } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';
import { ThemeMode, ThemeToggle } from './ThemeToggle';

interface HeroProps {
  onBookCall: () => void;
  theme: ThemeMode;
  onThemeChange: (theme: ThemeMode) => void;
}

export function Hero({ onBookCall, theme, onThemeChange }: HeroProps) {
  return (
    <section className="max-w-6xl mx-auto px-page-margin py-section-sm md:py-section-lg">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        {/* Left Column: Editorial Introduction & Metrics */}
        <div className="lg:col-span-7 flex flex-col items-start gap-gutter-lg">
          <div className="w-full flex flex-wrap items-center justify-between gap-gutter-sm">
            <span className="inline-flex items-center gap-gutter-xs px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container whitespace-nowrap">
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                check_circle
              </span>
              <span className="font-label text-label-md">
                Open to Freelance Clients &amp; Full-Time Roles
              </span>
            </span>

            <ThemeToggle theme={theme} onChange={onThemeChange} />
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Full-stack engineering from Django APIs to modern JS interfaces.
          </h1>

          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            I&apos;m <strong className="font-semibold text-on-surface">RODIMS-CODE</strong>. I design and ship
            production web applications using Python &amp; Django on the backend, and React, Next.js, Svelte, and
            TanStack Start on the frontend.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <button
              type="button"
              onClick={onBookCall}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap cursor-pointer"
            >
              <span className="font-label text-label-lg">Book a Discovery Call</span>
            </button>

            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-surface-container-low text-on-surface border border-outline-variant hover:bg-surface-container-high transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary whitespace-nowrap"
            >
              <span className="font-label text-label-lg">Explore Projects</span>
            </a>
          </div>

          <dl className="grid grid-cols-3 gap-gutter-lg pt-gutter-md border-t border-outline-variant w-full max-w-lg">
            {HERO_METRICS.map((metric) => {
              const valueColor =
                metric.accent === 'secondary'
                  ? 'text-secondary'
                  : metric.accent === 'primary'
                    ? 'text-primary'
                    : 'text-on-surface';
              return (
                <div key={metric.label} className="flex flex-col gap-gutter-xs">
                  <dt className="font-label text-label-md text-on-surface-variant">{metric.label}</dt>
                  <dd className={`font-headline text-headline-md tabular-nums ${valueColor}`}>{metric.value}</dd>
                </div>
              );
            })}
          </dl>
        </div>

        {/* Right Column: Framed Portrait */}
        <div className="lg:col-span-5">
          <figure className="bg-surface-container-low border border-outline-variant rounded-lg p-gutter-sm">
            <div className="aspect-[3/4] w-full rounded-md overflow-hidden bg-surface-container">
              <ResilientImage
                src={BRAND_ASSETS.portraitUrl}
                alt="RODIMS-CODE — Full-Stack Software Developer"
                fallbackLabel="RODIMS-CODE · Full-Stack Engineer"
                fallbackIcon="person"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="px-gutter-sm pt-gutter-sm pb-gutter-xs flex items-center justify-between gap-gutter-sm">
              <span className="font-mono text-mono-sm text-primary">RODIMS-CODE</span>
              <span className="font-mono text-mono-sm text-secondary">Django · Next.js · TanStack</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
