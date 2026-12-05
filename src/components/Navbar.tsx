import { useState } from 'react';
import { BRAND_ASSETS } from '../data/portfolioData';

const NAV_LINKS = [
  { href: '#projects', label: 'Projets' },
  { href: '#stack', label: 'Compétences' },
  { href: '#services', label: 'Services' },
  { href: '#establishment-projects', label: 'Réalisations locales' },
];

export function Navbar() {
  const [logoError, setLogoError] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant transition-colors duration-state-change">
      <div className="max-w-6xl mx-auto px-page-margin py-gutter-md flex items-center justify-between gap-gutter-lg">
        <a
          href="/"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary rounded-sm"
          aria-label="Retour à l’accueil — RODIMS-CODE"
        >
          {logoError ? (
            <span className="font-display text-title-lg font-bold tracking-tight text-on-surface whitespace-nowrap">
              RODIMS-CODE
            </span>
          ) : (
            <img
              src={BRAND_ASSETS.logoUrl}
              alt=""
              width={144}
              height={40}
              onError={() => setLogoError(true)}
              className="h-10 w-36 object-contain dark:invert"
            />
          )}
        </a>

        <nav aria-label="Navigation principale" className="hidden md:flex items-center gap-gutter-xl">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-lg text-on-surface hover:text-secondary transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <a
            href={`mailto:${BRAND_ASSETS.email}`}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap shrink-0"
          >
            <span className="font-label text-label-lg">Me contacter</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-surface-container-low border border-outline-variant text-on-surface hover:bg-surface-container-high transition-colors duration-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navigation mobile"
          className="md:hidden border-t border-outline-variant bg-surface-container-low px-page-margin py-gutter-md flex flex-col gap-gutter-sm"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-2 font-label text-label-lg text-on-surface hover:text-secondary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
