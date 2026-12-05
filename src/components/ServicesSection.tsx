import { BRAND_ASSETS } from '../data/portfolioData';
import { WhatsAppButton } from './WhatsAppButton';

interface ServicesSectionProps {
  onRequestResume: () => void;
}

const SERVICES = [
  {
    kicker: 'API & BACKEND',
    title: 'API avec Django et DRF',
    description:
      'Développement d’API et de services web avec Python, Django, Django REST Framework et PostgreSQL.',
    icon: 'dns',
  },
  {
    kicker: 'APPLICATIONS WEB',
    title: 'Frontends et applications full-stack',
    description:
      'Réalisation d’interfaces et d’applications avec Next.js, React, Svelte ou TanStack Start.',
    icon: 'web',
  },
  {
    kicker: 'PLATEFORMES MÉTIER',
    title: 'Outils adaptés aux besoins du projet',
    description:
      'Conception de plateformes et dashboards, notamment autour de la santé, des services et de produits de paiement en développement.',
    icon: 'dashboard',
  },
  {
    kicker: 'ÉTABLISSEMENTS LOCAUX',
    title: 'Création de sites web pour établissements locaux',
    description: 'Un site sur mesure, pensé pour les restaurants, hôtels, salons et commerces de proximité présents sur Google Maps.',
    icon: 'storefront',
    inclus: [
      'Adapté mobile et fiche Google Maps intégrée',
      'Boutons Appeler / WhatsApp, menu ou liste de services',
      'Photos, nom de domaine, hébergement et maintenance',
    ],
    publicVise: 'Restaurants, hôtels, salons et commerces de proximité.',
  },
];

export function ServicesSection({ onRequestResume }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="bg-surface-container-low border-y border-outline-variant transition-colors duration-state-change"
    >
      <div className="max-w-6xl mx-auto px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">Services</h2>
          <p className="font-body text-body-md text-on-surface-variant max-w-prose">
            J’aide à concevoir et développer des applications web en fonction des besoins concrets du projet.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {SERVICES.map((service) => (
            <article
              key={service.kicker}
              className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md"
            >
              <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">
                {service.icon}
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-sm text-secondary">{service.kicker}</span>
                <h3 className="font-title text-title-lg text-on-surface">{service.title}</h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">{service.description}</p>
                {'inclus' in service && (
                  <>
                    <p className="font-label text-label-md text-on-surface">Ce qui est inclus :</p>
                    <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-on-surface-variant list-disc pl-5">
                      {service.inclus?.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                    <p className="font-body text-body-md text-on-surface-variant"><span className="font-semibold">Pour : </span>{service.publicVise}</p>
                    <div className="flex flex-col items-start gap-gutter-sm pt-gutter-sm">
                      <WhatsAppButton label="Obtenir une maquette gratuite" className="w-full px-gutter-md" />
                      <a href={`mailto:${BRAND_ASSETS.email}`} className="font-label text-label-md text-secondary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary rounded-sm">Ou par e-mail</a>
                    </div>
                  </>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-gutter-md border-t border-outline-variant pt-gutter-md">
          <a
            href={`mailto:${BRAND_ASSETS.email}`}
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
          >
            <span>Démarrer un projet</span>
            <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
              arrow_forward
            </span>
          </a>
          <button
            type="button"
            onClick={onRequestResume}
            className="font-label text-label-md text-on-surface-variant hover:text-secondary underline cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary rounded-sm"
          >
            Voir mon parcours
          </button>
          <p className="w-full font-label text-label-md text-on-surface-variant">
            Un poste à temps plein peut aussi être envisagé.
          </p>
        </div>
      </div>
    </section>
  );
}
