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
          © 2026 RODIMS-CODE · Python, Django, React, Next.js, Svelte, TanStack Start
        </span>
        <div className="flex flex-wrap items-center justify-center gap-gutter-lg">
          <ThemeToggle theme={theme} onChange={onThemeChange} />
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-label text-label-md text-on-surface-variant hover:text-secondary transition-colors duration-state-change whitespace-nowrap"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-label text-label-md text-on-surface-variant hover:text-secondary transition-colors duration-state-change whitespace-nowrap"
          >
            LinkedIn
          </a>
          <a
            href="#contact"
            className="font-label text-label-md text-on-surface-variant hover:text-primary transition-colors duration-state-change whitespace-nowrap"
          >
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
