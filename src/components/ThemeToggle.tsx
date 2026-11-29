export type ThemeMode = 'dark' | 'light';

interface ThemeToggleProps {
  theme: ThemeMode;
  onChange: (theme: ThemeMode) => void;
}

export function ThemeToggle({ theme, onChange }: ThemeToggleProps) {
  return (
    <div
      role="group"
      aria-label="Thème de couleur"
      className="inline-flex items-center gap-1 p-1 rounded-md bg-surface-container-low border border-outline-variant shrink-0"
    >
      <button
        type="button"
        onClick={() => onChange('light')}
        aria-pressed={theme === 'light'}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary ${
          theme === 'light'
            ? 'bg-surface-container-lowest text-on-surface shadow-xs'
            : 'text-on-surface-variant hover:text-on-surface'
        }`}
      >
        <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
          light_mode
        </span>
        <span>Clair</span>
      </button>
      <button
        type="button"
        onClick={() => onChange('dark')}
        aria-pressed={theme === 'dark'}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary ${
          theme === 'dark'
            ? 'bg-surface-container-high text-on-surface shadow-xs'
            : 'text-on-surface-variant hover:text-on-surface'
        }`}
      >
        <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
          dark_mode
        </span>
        <span>Sombre</span>
      </button>
    </div>
  );
}
