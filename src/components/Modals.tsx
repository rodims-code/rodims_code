import { FormEvent, ReactNode, useEffect, useState } from 'react';
import {
  BRAND_ASSETS,
  EngineeringNote,
  ProjectItem,
  RESUME_SUMMARY,
} from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface ModalShellProps {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: ReactNode;
}

function ModalShell({ title, subtitle, onClose, children }: ModalShellProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-black/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-surface-container border border-outline-variant rounded-lg shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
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
            aria-label="Close modal"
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

export function ProjectDetailModal({
  project,
  onClose,
  onRequestWalkthrough,
}: {
  project: ProjectItem;
  onClose: () => void;
  onRequestWalkthrough: (project: ProjectItem) => void;
}) {
  return (
    <ModalShell title={project.title} subtitle={`${project.role} · ${project.timeline}`} onClose={onClose}>
      {project.imageUrl && (
        <div className="aspect-video w-full rounded-md overflow-hidden border border-outline-variant bg-surface-container-lowest">
          <ResilientImage
            src={project.imageUrl}
            alt={project.imageAlt || project.title}
            fallbackLabel={project.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <p className="font-body text-body-lg text-on-surface-variant text-pretty">{project.description}</p>

      <dl className="grid grid-cols-3 gap-gutter-md p-gutter-md rounded-md bg-surface-container-low border border-outline-variant">
        {project.metrics.map((m) => (
          <div key={m.label} className="flex flex-col gap-1">
            <dt className="font-label text-label-md text-on-surface-variant">{m.label}</dt>
            <dd className="font-headline text-title-lg text-on-surface tabular-nums">{m.value}</dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-col gap-gutter-sm">
        <h3 className="font-title text-title-md text-on-surface">Architecture Highlights</h3>
        <ul className="flex flex-col gap-gutter-sm">
          {project.architectureHighlights.map((item) => (
            <li key={item} className="flex items-start gap-gutter-sm font-body text-body-md text-on-surface-variant">
              <span className="material-symbols-outlined text-title-md text-primary shrink-0 mt-0.5" aria-hidden="true">
                check
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap gap-gutter-xs pt-gutter-sm border-t border-outline-variant">
        {project.stackDetails.map((tech) => (
          <span
            key={tech}
            className="px-2.5 py-1 rounded bg-surface-container-high font-mono text-mono-sm text-on-surface"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-end gap-gutter-md pt-gutter-sm border-t border-outline-variant">
        <button
          type="button"
          onClick={onClose}
          className="px-gutter-md py-2.5 rounded bg-surface-container-low border border-outline-variant font-label text-label-lg text-on-surface hover:bg-surface-container-high transition-colors duration-state-change cursor-pointer"
        >
          Close
        </button>
        <button
          type="button"
          onClick={() => onRequestWalkthrough(project)}
          className="inline-flex items-center gap-gutter-xs px-gutter-lg py-2.5 rounded bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary transition-colors duration-state-change font-label text-label-lg cursor-pointer"
        >
          <span>Request Live Walkthrough</span>
          <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
            arrow_outward
          </span>
        </button>
      </div>
    </ModalShell>
  );
}

export function NoteReaderModal({
  note,
  onClose,
  onDiscuss,
}: {
  note: EngineeringNote;
  onClose: () => void;
  onDiscuss: (topic: string) => void;
}) {
  return (
    <ModalShell title={note.title} subtitle={`${note.meta} · ${note.publishedDate}`} onClose={onClose}>
      <p className="font-body text-body-lg text-on-surface text-pretty">{note.summary}</p>

      <div className="flex flex-col gap-gutter-lg">
        {note.sections.map((section) => (
          <section key={section.heading} className="flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-lg text-on-surface">{section.heading}</h3>
            {section.body.map((paragraph) => (
              <p key={paragraph} className="font-body text-body-md text-on-surface-variant text-pretty">
                {paragraph}
              </p>
            ))}
            {section.code && (
              <pre className="p-gutter-md rounded-md bg-surface-container-lowest border border-outline-variant overflow-x-auto font-mono text-mono-sm text-secondary leading-relaxed">
                <code>{section.code}</code>
              </pre>
            )}
          </section>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md border-t border-outline-variant">
        <span className="font-mono text-mono-sm text-on-surface-variant">Written by RODIMS-CODE</span>
        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={onClose}
            className="px-gutter-md py-2 rounded bg-surface-container-low border border-outline-variant font-label text-label-lg text-on-surface hover:bg-surface-container-high transition-colors duration-state-change cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => onDiscuss(note.title)}
            className="px-gutter-md py-2 rounded bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary transition-colors duration-state-change font-label text-label-lg cursor-pointer"
          >
            Discuss Architecture
          </button>
        </div>
      </div>
    </ModalShell>
  );
}

export function DiscoveryCallModal({
  initialSubject,
  onClose,
}: {
  initialSubject?: string;
  onClose: () => void;
}) {
  const [engagementType, setEngagementType] = useState<'freelance' | 'fulltime' | 'walkthrough'>(
    initialSubject ? 'walkthrough' : 'freelance',
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState(
    initialSubject ? `I'd like to schedule a walkthrough / technical discussion regarding ${initialSubject}.` : '',
  );
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <ModalShell
      title="Book a Discovery Call"
      subtitle="Response time < 24h · Python, Django & Modern JS"
      onClose={onClose}
    >
      {submitted ? (
        <div className="flex flex-col gap-gutter-md py-gutter-md">
          <div className="p-gutter-lg rounded-md bg-surface-container-low border border-outline-variant flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm text-secondary">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                check_circle
              </span>
              <h3 className="font-title text-title-lg text-on-surface">Inquiry Prepared</h3>
            </div>
            <p className="font-body text-body-md text-on-surface-variant">
              Thank you, <strong className="text-on-surface">{name}</strong>. Your inquiry has been logged for{' '}
              <span className="font-mono text-secondary">{email}</span>. You can also launch your email client
              directly with the pre-filled brief below.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-gutter-sm">
            <a
              href={`mailto:${BRAND_ASSETS.email}?subject=${encodeURIComponent(
                `[${engagementType.toUpperCase()}] Discovery Call — ${name}`,
              )}&body=${encodeURIComponent(notes)}`}
              className="inline-flex items-center gap-gutter-xs px-gutter-lg py-2.5 rounded bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary transition-colors duration-state-change font-label text-label-lg"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                mail
              </span>
              <span>Open in Email Client</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="px-gutter-md py-2.5 rounded bg-surface-container-low border border-outline-variant font-label text-label-lg text-on-surface hover:bg-surface-container-high transition-colors duration-state-change cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-on-surface-variant">Engagement Focus</span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
              {[
                { id: 'freelance' as const, label: 'Freelance Build' },
                { id: 'fulltime' as const, label: 'Full-Time Role' },
                { id: 'walkthrough' as const, label: 'Walkthrough' },
              ].map((opt) => {
                const active = engagementType === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setEngagementType(opt.id)}
                    className={`px-gutter-md py-2 rounded font-label text-label-md transition-colors duration-state-change cursor-pointer border ${
                      active
                        ? 'bg-primary-container border-primary-container text-on-primary-container'
                        : 'bg-surface-container-low border-outline-variant text-on-surface hover:bg-surface-container-high'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface-variant">Your Name</span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Morgan"
                className="px-3 py-2.5 rounded bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline font-body text-body-md focus:outline-none focus:border-secondary"
              />
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface-variant">Work Email</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@company.com"
                className="px-3 py-2.5 rounded bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline font-body text-body-md focus:outline-none focus:border-secondary"
              />
            </label>
          </div>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-on-surface-variant">Project Scope or Role Details</span>
            <textarea
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Tell me about your stack (Django, React, Next.js, Svelte, TanStack Start), timeline, and goals..."
              className="px-3 py-2.5 rounded bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline font-body text-body-md focus:outline-none focus:border-secondary"
            />
          </label>

          <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
            <span className="font-mono text-mono-sm text-on-surface-variant">{BRAND_ASSETS.email}</span>
            <div className="flex items-center gap-gutter-sm">
              <button
                type="button"
                onClick={onClose}
                className="px-gutter-md py-2.5 rounded bg-surface-container-low border border-outline-variant font-label text-label-lg text-on-surface hover:bg-surface-container-high transition-colors duration-state-change cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-gutter-lg py-2.5 rounded bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary transition-colors duration-state-change font-label text-label-lg cursor-pointer"
              >
                Submit Inquiry
              </button>
            </div>
          </div>
        </form>
      )}
    </ModalShell>
  );
}

export function ResumeModal({
  onClose,
  onBookCall,
}: {
  onClose: () => void;
  onBookCall: () => void;
}) {
  const [copiedSummary, setCopiedSummary] = useState(false);

  const handleCopySummary = () => {
    const plainText = [
      `RODIMS-CODE — ${RESUME_SUMMARY.headline}`,
      RESUME_SUMMARY.availability,
      RESUME_SUMMARY.location,
      '',
      ...RESUME_SUMMARY.experience.map(
        (exp) => `${exp.period} | ${exp.role} @ ${exp.company}\n${exp.highlights}`,
      ),
      '',
      `Contact: ${BRAND_ASSETS.email}`,
    ].join('\n');

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(plainText).catch(() => {});
    }
    setCopiedSummary(true);
    window.setTimeout(() => setCopiedSummary(false), 2000);
  };

  return (
    <ModalShell
      title="RODIMS-CODE · Engineering Resume"
      subtitle={`${RESUME_SUMMARY.headline} · ${RESUME_SUMMARY.location}`}
      onClose={onClose}
    >
      <div className="p-gutter-md rounded-md bg-surface-container-low border border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
        <span className="font-body text-body-md text-on-surface">{RESUME_SUMMARY.availability}</span>
        <span className="font-mono text-mono-sm text-secondary whitespace-nowrap">Python · Django · JS/TS</span>
      </div>

      <div className="flex flex-col gap-gutter-md">
        <h3 className="font-title text-title-md text-on-surface">Experience Timeline</h3>
        <div className="divide-y divide-outline-variant border border-outline-variant rounded-md bg-surface-container-low">
          {RESUME_SUMMARY.experience.map((item) => (
            <div key={item.period} className="p-gutter-md flex flex-col gap-1">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <span className="font-title text-title-md text-on-surface">{item.role}</span>
                <span className="font-mono text-mono-sm text-primary tabular-nums">{item.period}</span>
              </div>
              <span className="font-mono text-mono-sm text-secondary">{item.company}</span>
              <p className="font-body text-body-md text-on-surface-variant pt-1">{item.highlights}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
        <button
          type="button"
          onClick={handleCopySummary}
          className="inline-flex items-center gap-gutter-xs px-gutter-md py-2.5 rounded bg-surface-container-low border border-outline-variant font-label text-label-lg text-on-surface hover:bg-surface-container-high transition-colors duration-state-change cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            {copiedSummary ? 'check' : 'content_copy'}
          </span>
          <span>{copiedSummary ? 'Copied Resume Summary' : 'Copy Summary'}</span>
        </button>

        <div className="flex items-center gap-gutter-sm">
          <a
            href={`mailto:${BRAND_ASSETS.email}?subject=${encodeURIComponent('Full Resume PDF Request — Senior Full-Stack Role')}`}
            className="px-gutter-md py-2.5 rounded bg-surface-container-low border border-outline-variant font-label text-label-lg text-secondary hover:bg-surface-container-high transition-colors duration-state-change"
          >
            Request PDF via Email
          </a>
          <button
            type="button"
            onClick={onBookCall}
            className="px-gutter-lg py-2.5 rounded bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary transition-colors duration-state-change font-label text-label-lg cursor-pointer"
          >
            Schedule Intro Call
          </button>
        </div>
      </div>
    </ModalShell>
  );
}
