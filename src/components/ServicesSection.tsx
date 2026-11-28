interface ServicesSectionProps {
  onBookDiscoveryCall: () => void;
  onRequestResume: () => void;
}

export function ServicesSection({ onBookDiscoveryCall, onRequestResume }: ServicesSectionProps) {
  return (
    <section id="services" className="bg-surface-container-low border-y border-outline-variant transition-colors duration-state-change">
      <div className="max-w-6xl mx-auto px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Ways to Work Together
          </h2>
          <p className="font-body text-body-md text-on-surface-variant max-w-prose">
            Whether you need a dedicated freelance partner to ship an MVP or a senior full-stack engineer on your core
            team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          <article className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-lg h-full">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm text-primary">FREELANCE &amp; CONSULTING</span>
              <h3 className="font-title text-title-lg text-on-surface">End-to-End Product Delivery</h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Fixed-scope builds or weekly retainers for startups and agencies. From database schema and Django APIs
                to Next.js, Svelte, or TanStack Start frontends.
              </p>
            </div>
            <footer className="pt-gutter-md border-t border-outline-variant flex items-center gap-gutter-md">
              <button
                type="button"
                onClick={onBookDiscoveryCall}
                className="font-label text-label-lg text-primary hover:underline inline-flex items-center gap-gutter-xs whitespace-nowrap cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
              >
                <span>Book a Discovery Call</span>
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </footer>
          </article>

          <article className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-lg h-full">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm text-secondary">FULL-TIME ENGINEERING</span>
              <h3 className="font-title text-title-lg text-on-surface">Senior Full-Stack Roles</h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Available for remote or hybrid product engineering teams looking for strong ownership across Python
                backends and modern TypeScript UIs.
              </p>
            </div>
            <footer className="pt-gutter-md border-t border-outline-variant flex items-center gap-gutter-md">
              <button
                type="button"
                onClick={onRequestResume}
                className="font-label text-label-lg text-secondary hover:underline inline-flex items-center gap-gutter-xs whitespace-nowrap cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary rounded-sm"
              >
                <span>Request Full Resume</span>
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </footer>
          </article>
        </div>
      </div>
    </section>
  );
}
