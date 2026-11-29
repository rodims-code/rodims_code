import { ReactNode, useEffect, useRef, useState } from 'react';
import { BRAND_ASSETS, getProjectContribution, ProjectItem, RESUME_SUMMARY } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface ModalShellProps {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: ReactNode;
}

function ModalShell({ title, subtitle, onClose, children }: ModalShellProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const dialog = dialogRef.current;
    const focusableSelector =
      'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const focusableElements = () =>
      Array.from(dialog?.querySelectorAll<HTMLElement>(focusableSelector) ?? []).filter(
        (element) => element.getClientRects().length > 0,
      );
    const initialFocus = dialog?.querySelector<HTMLElement>('[data-modal-initial-focus]');
    (initialFocus ?? focusableElements()[0] ?? dialog)?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseRef.current();
        return;
      }

      if (event.key !== 'Tab') return;
      const focusable = focusableElements();
      if (focusable.length === 0) {
        event.preventDefault();
        dialog?.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || !dialog?.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !dialog?.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-black/70 backdrop-blur-xs"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-surface-container border border-outline-variant rounded-lg shadow-2xl flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className="sticky top-0 z-10 bg-surface-container border-b border-outline-variant px-gutter-lg py-gutter-md flex items-start justify-between gap-gutter-md">
          <div className="flex flex-col gap-1">
            {subtitle && <span className="font-mono text-mono-sm text-secondary">{subtitle}</span>}
            <h2 id="modal-title" className="font-headline text-headline-md text-on-surface">
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            data-modal-initial-focus
            aria-label="Fermer la fenêtre"
            className="inline-flex items-center justify-center w-10 h-10 rounded bg-surface-container-low border border-outline-variant text-on-surface hover:bg-surface-container-high transition-colors duration-state-change shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-gutter-lg flex flex-col gap-gutter-lg">{children}</div>
      </div>
    </div>
  );
}

export function ProjectDetailModal({ project, onClose }: { project: ProjectItem; onClose: () => void }) {
  const contribution = getProjectContribution(project);

  return (
    <ModalShell title={project.title} subtitle={`${project.statusLabel} · ${project.stackLabel}`} onClose={onClose}>
      <div className="aspect-video w-full rounded-md overflow-hidden border border-outline-variant bg-surface-container-lowest">
        <ResilientImage
          src={project.imageUrl}
          alt={project.imageAlt}
          fallbackLabel={project.title}
          width={1200}
          height={675}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <h3 className="font-title text-title-md text-on-surface">Problème traité</h3>
        <p className="font-body text-body-md text-on-surface-variant text-pretty">{project.problem}</p>
      </div>

      {contribution && (
        <div className="flex flex-col gap-gutter-xs">
          <h3 className="font-title text-title-md text-on-surface">Ma contribution</h3>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">{contribution}</p>
        </div>
      )}

      {project.id === 'nexpay' && (
        <p className="rounded-md border border-outline-variant bg-surface-container-low p-gutter-md font-body text-body-md text-on-surface">
          Le MVP est en développement. Aucun transfert réel n’est annoncé comme opérationnel.
        </p>
      )}

      <div className="flex flex-wrap gap-gutter-xs">
        {project.stackDetails.map((technology) => (
          <span
            key={technology}
            className="px-2.5 py-1 rounded bg-surface-container-high font-mono text-mono-sm text-on-surface"
          >
            {technology}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm border-t border-outline-variant">
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-label text-label-lg text-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
        >
          Ouvrir la démo
        </a>
        {project.codeUrl && (
          <a
            href={project.codeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-label text-label-lg text-secondary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary rounded-sm"
          >
            Voir le code
          </a>
        )}
      </div>
    </ModalShell>
  );
}

export function ResumeModal({ onClose }: { onClose: () => void }) {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle');

  const handleCopySummary = async () => {
    const plainText = [
      `${BRAND_ASSETS.name} — ${RESUME_SUMMARY.headline}`,
      RESUME_SUMMARY.availability,
      RESUME_SUMMARY.location,
      '',
      ...RESUME_SUMMARY.experience.map(
        (item) => `${item.role} — ${item.organization}\n${item.details}`,
      ),
      '',
      `Contact : ${BRAND_ASSETS.email}`,
    ].join('\n');

    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard API indisponible');
      await navigator.clipboard.writeText(plainText);
      setCopyState('copied');
      window.setTimeout(() => setCopyState('idle'), 2000);
    } catch {
      setCopyState('error');
    }
  };

  return (
    <ModalShell title="Parcours" subtitle={`${RESUME_SUMMARY.headline} · ${RESUME_SUMMARY.location}`} onClose={onClose}>
      <p className="font-body text-body-md text-on-surface-variant">{RESUME_SUMMARY.availability}</p>
      <div className="flex flex-col gap-gutter-md">
        <h3 className="font-title text-title-md text-on-surface">Études et expérience</h3>
        <div className="divide-y divide-outline-variant border border-outline-variant rounded-md bg-surface-container-low">
          {RESUME_SUMMARY.experience.map((item) => (
            <div key={item.id} className="p-gutter-md flex flex-col gap-1">
              <span className="font-title text-title-md text-on-surface">{item.role}</span>
              <span className="font-mono text-mono-sm text-secondary">{item.organization}</span>
              <p className="font-body text-body-md text-on-surface-variant pt-1">{item.details}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
        <div>
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-2.5 rounded bg-surface-container-low border border-outline-variant font-label text-label-lg text-on-surface hover:bg-surface-container-high transition-colors duration-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {copyState === 'copied' ? 'check' : 'content_copy'}
            </span>
            <span>{copyState === 'copied' ? 'Résumé copié' : 'Copier le résumé'}</span>
          </button>
          <p aria-live="polite" className="mt-1 font-label text-label-md text-on-surface-variant">
            {copyState === 'error' ? 'La copie a échoué. Vérifiez les permissions du navigateur.' : ''}
          </p>
        </div>
        <div className="flex items-center gap-gutter-sm">
          <a
            href={`mailto:${BRAND_ASSETS.email}`}
            className="px-gutter-md py-2.5 rounded bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary transition-colors duration-state-change font-label text-label-lg"
          >
            Me contacter
          </a>
          <button
            type="button"
            onClick={onClose}
            className="px-gutter-md py-2.5 rounded bg-surface-container-low border border-outline-variant font-label text-label-lg text-on-surface hover:bg-surface-container-high transition-colors duration-state-change cursor-pointer"
          >
            Fermer
          </button>
        </div>
      </div>
    </ModalShell>
  );
}
