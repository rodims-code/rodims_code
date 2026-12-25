import { BRAND_ASSETS, ESTABLISHMENT_PROJECTS } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

export function EstablishmentsSection() {
  return (
    <section id="establishment-projects" className="bg-surface-container-low border-y border-outline-variant transition-colors duration-state-change">
      <div className="max-w-6xl mx-auto px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">Réalisations pour établissements</h2>
          <p className="font-body text-body-md text-on-surface-variant max-w-prose">
            Des sites pensés pour aider les établissements locaux à être trouvés, compris et contactés depuis un téléphone.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {ESTABLISHMENT_PROJECTS.map((project) => (
            <article key={project.id} className="bg-surface-container border border-outline-variant rounded-md overflow-hidden flex flex-col h-full transition-colors duration-state-change hover:border-outline">
              <div className="aspect-video w-full bg-surface-container-lowest overflow-hidden border-b border-outline-variant">
                <ResilientImage src={project.imageUrl} alt={project.imageAlt} fallbackLabel={project.name} fallbackIcon="storefront" className="w-full h-full object-cover transition-transform duration-surface-enter" width={1200} height={675} />
              </div>
              <div className="p-gutter-lg flex flex-1 flex-col gap-gutter-md">
                <header className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-primary">{project.statusLabel}</span>
                  <span className="font-mono text-mono-sm text-on-surface-variant">{project.establishmentType} · {project.commune}</span>
                  <h3 className="font-title text-title-lg text-on-surface">{project.name}</h3>
                </header>
                <div className="flex flex-wrap gap-gutter-xs">
                  {project.technologies.map((technology) => (
                    <span key={technology} className="px-2.5 py-1 rounded bg-surface-container-high font-mono text-mono-sm text-on-surface">{technology}</span>
                  ))}
                </div>
                {project.testimonial && (
                  <blockquote className="border-l-2 border-secondary pl-gutter-md font-body text-body-md text-on-surface-variant">
                    <p>« {project.testimonial.quote} »</p>
                    <cite className="block mt-gutter-xs not-italic font-label text-label-md text-on-surface">{project.testimonial.author}</cite>
                  </blockquote>
                )}
                <div className="mt-auto flex flex-wrap items-center gap-gutter-md pt-gutter-md border-t border-outline-variant">
                  {project.demoUrl ? (
                    <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="font-label text-label-lg text-primary hover:underline inline-flex items-center gap-gutter-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm">
                      <span>Voir le site</span><span className="material-symbols-outlined text-label-lg" aria-hidden="true">open_in_new</span>
                    </a>
                  ) : <span className="font-label text-label-md text-on-surface-variant">Site en préparation</span>}
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="font-label text-label-md text-on-surface-variant">
          Vous souhaitez présenter votre établissement ici ?{' '}
          <a href={`mailto:${BRAND_ASSETS.email}`} className="text-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm">Écrivez-moi par e-mail.</a>
        </p>
      </div>
    </section>
  );
}
