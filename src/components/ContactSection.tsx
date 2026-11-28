import { useState } from 'react';
import { BRAND_ASSETS } from '../data/portfolioData';

interface ContactSectionProps {
  onBookCall: () => void;
}

export function ContactSection({ onBookCall }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(BRAND_ASSETS.email).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <section id="contact" className="max-w-6xl mx-auto px-page-margin pb-section-lg">
      <div className="bg-surface-container border border-outline-variant rounded-lg p-gutter-xl md:p-section-sm flex flex-col md:flex-row md:items-center justify-between gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-xl">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Ready to ship your next product?
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            Reach out for freelance availability, technical architecture reviews, or full-time engineering roles.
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
            <span className="font-label text-label-lg">Email RODIMS-CODE</span>
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-surface-container-low text-on-surface border border-outline-variant hover:bg-surface-container-high transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary whitespace-nowrap cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {copied ? 'check' : 'content_copy'}
            </span>
            <span className="font-label text-label-lg">{copied ? 'Copied!' : 'Copy Address'}</span>
          </button>

          <button
            type="button"
            onClick={onBookCall}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-transparent text-secondary border border-outline-variant hover:bg-surface-container-high transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary whitespace-nowrap cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              calendar_today
            </span>
            <span className="font-label text-label-lg">Send Inquiry</span>
          </button>
        </div>
      </div>
    </section>
  );
}
