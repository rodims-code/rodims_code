import { getWhatsAppLink } from '../data/portfolioData';

interface WhatsAppButtonProps {
  label?: string;
  className?: string;
}

export function WhatsAppButton({ label = 'Écrire sur WhatsApp', className = '' }: WhatsAppButtonProps) {
  return (
    <a
      href={getWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap ${className}`}
    >
      <span className="material-symbols-outlined text-title-md" aria-hidden="true">chat</span>
      <span className="font-label text-label-lg">{label}</span>
    </a>
  );
}
