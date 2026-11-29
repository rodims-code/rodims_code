import { useState } from 'react';
import { BRAND_ASSETS } from '../data/portfolioData';

export function ContactSection() {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle');

  const handleCopyEmail = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard API indisponible');
      await navigator.clipboard.writeText(BRAND_ASSETS.email);
      setCopyState('copied');
      window.setTimeout(() => setCopyState('idle'), 2000);
    } catch {
      setCopyState('error');
    }
  };

  return (
    <section id="contact" className="max-w-6xl mx-auto px-page-margin pb-section-lg">
      <div className="bg-surface-container border border-outline-variant rounded-lg p-gutter-xl md:p-section-sm flex flex-col md:flex-row md:items-center justify-between gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-xl">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Vous avez un projet à concrétiser ?
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            Écrivez-moi pour discuter de vos besoins et de ma disponibilité pour une mission freelance.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-md">
          <a
            href={`mailto:${BRAND_ASSETS.email}`}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              mail
            </span>
            <span className="font-label text-label-lg">Me contacter</span>
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-surface-container-low text-on-surface border border-outline-variant hover:bg-surface-container-high transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary whitespace-nowrap cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {copyState === 'copied' ? 'check' : 'content_copy'}
            </span>
            <span className="font-label text-label-lg">
              {copyState === 'copied' ? 'Adresse copiée' : 'Copier l’adresse e-mail'}
            </span>
          </button>
          <p aria-live="polite" className="w-full font-label text-label-md text-on-surface-variant">
            {copyState === 'error'
              ? 'La copie a échoué. Vérifiez les permissions du navigateur ou copiez l’adresse affichée.'
              : BRAND_ASSETS.email}
          </p>
        </div>
      </div>
    </section>
  );
}
