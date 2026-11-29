import { BRAND_ASSETS } from '../data/portfolioData';
import { ThemeMode, ThemeToggle } from './ThemeToggle';

interface FooterProps {
  theme: ThemeMode;
  onThemeChange: (theme: ThemeMode) => void;
}

export function Footer({ theme, onThemeChange }: FooterProps) {
  return (
    <footer className="border-t border-outline-variant bg-surface transition-colors duration-state-change">
      <div className="max-w-6xl mx-auto px-page-margin py-gutter-lg flex flex-col md:flex-row items-center justify-between gap-gutter-md">
        <span className="font-mono text-mono-sm text-on-surface-variant text-center md:text-left">
          © {new Date().getFullYear()} {BRAND_ASSETS.alias} · Kinshasa, RDC
        </span>
        <div className="flex flex-wrap items-center justify-center gap-gutter-lg">
          <ThemeToggle theme={theme} onChange={onThemeChange} />
          <a
            href={BRAND_ASSETS.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-label text-label-md text-on-surface-variant hover:text-secondary transition-colors duration-state-change whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary rounded-sm"
          >
            GitHub
          </a>
          <a
            href={BRAND_ASSETS.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-label text-label-md text-on-surface-variant hover:text-secondary transition-colors duration-state-change whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary rounded-sm"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${BRAND_ASSETS.email}`}
            className="font-label text-label-md text-on-surface-variant hover:text-primary transition-colors duration-state-change whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
          >
            Me contacter
          </a>
        </div>
      </div>
    </footer>
  );
}
