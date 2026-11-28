import { useState } from 'react';
import { BRAND_ASSETS } from '../data/portfolioData';

interface NavbarProps {
  onBookCall: () => void;
}

const NAV_LINKS = [
  { href: '#projects', label: 'Projects' },
  { href: '#stack', label: 'Stack' },
  { href: '#writing', label: 'Writing' },
  { href: '#services', label: 'Work With Me' },
];

export function Navbar({ onBookCall }: NavbarProps) {
  const [logoError, setLogoError] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant transition-colors duration-state-change">
      <div className="max-w-6xl mx-auto px-page-margin py-gutter-md flex items-center justify-between gap-gutter-lg">
        {/* Zone 1: Brand Mark */}
        <a
          href="#"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary rounded-sm"
          aria-label="RODIMS-CODE Home"
        >
          {logoError ? (
            <span className="font-display text-title-lg font-bold tracking-tight text-on-surface whitespace-nowrap">
              RODIMS-CODE
            </span>
          ) : (
            <div className="h-10 w-36 overflow-hidden rounded flex items-center justify-center bg-[#12131A] px-2">
              <img
                src={BRAND_ASSETS.logoUrl}
                alt="RODIMS-CODE"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="w-44 max-w-none h-auto object-center"
              />
            </div>
          )}
        </a>

        {/* Zone 2: Primary Navigation */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-gutter-xl">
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

        {/* Zone 3: Primary Action */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={onBookCall}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              calendar_today
            </span>
            <span className="font-label text-label-lg">Book a Call</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-surface-container-low border border-outline-variant text-on-surface hover:bg-surface-container-high transition-colors duration-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-outline-variant bg-surface-container-low px-page-margin py-gutter-md flex flex-col gap-gutter-sm"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-2 font-label text-label-lg text-on-surface hover:text-secondary transition-colors duration-state-change"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
