import { BRAND_ASSETS, HERO_METRICS } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';
import { ThemeMode, ThemeToggle } from './ThemeToggle';

interface HeroProps {
  theme: ThemeMode;
  onThemeChange: (theme: ThemeMode) => void;
}

export function Hero({ theme, onThemeChange }: HeroProps) {
  return (
    <section className="max-w-6xl mx-auto px-page-margin py-section-sm md:py-section-lg">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-7 flex flex-col items-start gap-gutter-lg">
          <div className="w-full flex flex-wrap items-center justify-between gap-gutter-sm">
            <span className="inline-flex items-center gap-gutter-xs px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container whitespace-nowrap">
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                check_circle
              </span>
              <span className="font-label text-label-md">Ouvert aux missions freelance</span>
            </span>

            <ThemeToggle theme={theme} onChange={onThemeChange} />
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Je transforme des besoins concrets en produits web utiles.
          </h1>

          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            Je construis des produits qui résolvent des problèmes en Afrique. Je partage chaque étape, des premières
            lignes de code à l’entrepreneuriat.
          </p>
          <p className="font-body text-body-md text-on-surface-variant max-w-prose">
            Je suis <strong className="font-semibold text-on-surface">Dieuveil RODIM&apos;S</strong>, développeur
            full-stack basé à Kinshasa, en RDC. J’accompagne les entrepreneurs, équipes et organisations dans la
            réalisation de leurs applications web.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <a
              href={`mailto:${BRAND_ASSETS.email}`}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap"
            >
              <span className="font-label text-label-lg">Démarrer un projet</span>
            </a>

            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-surface-container-low text-on-surface border border-outline-variant hover:bg-surface-container-high transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary whitespace-nowrap"
            >
              <span className="font-label text-label-lg">Voir mes projets</span>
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

        <div className="lg:col-span-5">
          <figure className="bg-surface-container-low border border-outline-variant rounded-lg p-gutter-sm">
            <div className="aspect-[3/4] w-full rounded-md overflow-hidden bg-surface-container">
              <ResilientImage
                src={BRAND_ASSETS.portraitUrl}
                alt="Portrait de Dieuveil RODIM'S"
                fallbackLabel="Dieuveil RODIM'S"
                fallbackIcon="person"
                width={1000}
                height={750}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="px-gutter-sm pt-gutter-sm pb-gutter-xs flex items-center justify-between gap-gutter-sm">
              <span className="font-mono text-mono-sm text-primary">RODIMS-CODE</span>
              <span className="font-mono text-mono-sm text-secondary">Kinshasa, RDC</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
