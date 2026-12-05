export type StackFilter = 'all' | 'django' | 'js';
export type ProjectStatus = 'production' | 'mvp-dev' | 'pro';
export type EstablishmentStatus = 'concept' | 'en-ligne';

export interface EstablishmentProject {
  id: string;
  name: string;
  establishmentType: string;
  commune: string;
  status: EstablishmentStatus;
  statusLabel: string;
  imageUrl: string;
  imageAlt: string;
  technologies: string[];
  demoUrl?: string;
  testimonial?: { quote: string; author: string };
}

export interface ProjectItem {
  id: string;
  title: string;
  status: ProjectStatus;
  statusLabel: string;
  stackLabel: string;
  tags: Array<'django' | 'js'>;
  problem: string;
  description: string;
  role: string;
  contribution?: string;
  imageUrl: string;
  imageAlt: string;
  demoUrl: string;
  codeUrl?: string;
  stackDetails: string[];
}

export function getProjectContribution(project: ProjectItem): string | undefined {
  return project.role.startsWith('TODO_') ? project.contribution : project.role;
}

export const SITE_LOCALE = 'fr';

export const TODO = {
  domain: 'TODO_DOMAIN',
  responseTime: 'TODO_RESPONSE_TIME',
  medilinkCode: 'TODO_MEDILINK_CODE',
  nexpayRole: 'TODO_ROLE_NEXPAY',
  cyberCedestRole: 'TODO_ROLE_CYBER_CEDEST',
  cyberCedestApproval: 'TODO_CYBER_CEDEST_APPROVAL',
  experienceDates: 'TODO_EXPERIENCE_DATES',
  projectScreenshots: {
    medilink: 'TODO_SCREENSHOT_MEDILINK',
    myista: 'TODO_SCREENSHOT_MYISTA',
    nexpay: 'TODO_SCREENSHOT_NEXPAY',
    cyberCedest: 'TODO_SCREENSHOT_CYBER_CEDEST',
  },
  professionalEmail: 'TODO_PRO_EMAIL',
} as const;

export const BRAND_ASSETS = {
  name: "Dieuveil RODIM'S",
  alias: 'RODIMS-CODE',
  email: 'ridrodims@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/dieuveil-rodim-s-777a5b354',
  githubUrl: 'https://github.com/rodims-code',
  logoUrl: '/logo.svg',
  portraitUrl: '/portrait.webp',
};

export const WHATSAPP_CONTACT = {
  phone: '243895652891',
  message:
    "Bonjour, j'ai vu votre service de création de site web pour établissements. Je voudrais une maquette gratuite pour mon établissement.",
} as const;

export function getWhatsAppLink(): string {
  return `https://wa.me/${WHATSAPP_CONTACT.phone}?text=${encodeURIComponent(WHATSAPP_CONTACT.message)}`;
}

export const ESTABLISHMENT_PROJECTS: EstablishmentProject[] = [
  {
    id: 'b-kin-bistro',
    name: 'B-kin bistro',
    establishmentType: 'Restaurant africain',
    commune: 'Kinshasa',
    status: 'concept',
    statusLabel: 'Concept / Maquette',
    imageUrl: '/projects/b-kin-bistro-placeholder.svg',
    imageAlt: 'Visuel temporaire de la maquette du site B-kin bistro',
    technologies: ['React', 'Design responsive'],
  },
];

export const HERO_METRICS = [
  { label: 'Projets', value: '4', accent: 'neutral' as const },
  { label: 'Technologies', value: 'Python & JS', accent: 'secondary' as const },
  { label: 'Délai de réponse', value: '48h', accent: 'primary' as const },
];

export const STACK_PILLARS = [
  {
    id: 'backend',
    kicker: '01 / API & DONNÉES',
    icon: 'dns',
    accent: 'primary' as const,
    title: 'API Python, Django & DRF',
    description:
      'Conception d’API et de services web avec Django et Django REST Framework, associés à PostgreSQL.',
    technologies: ['Python', 'Django', 'Django REST Framework', 'PostgreSQL'],
  },
  {
    id: 'frontend',
    kicker: '02 / APPLICATIONS WEB',
    icon: 'layers',
    accent: 'secondary' as const,
    title: 'Interfaces et applications full-stack',
    description:
      'Réalisation d’applications avec Next.js, React, Svelte et TanStack Start, en TypeScript selon les projets.',
    technologies: ['Next.js', 'React', 'Svelte', 'TanStack Start', 'TypeScript', 'Drizzle'],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'medilink',
    title: 'MediLink',
    status: 'production',
    statusLabel: 'En production · MVP',
    stackLabel: 'Django · DRF · Next.js',
    tags: ['django', 'js'],
    problem:
      'Les médecins ont besoin de consulter rapidement l’état, l’historique et le suivi d’un patient ; les patients doivent pouvoir accéder clairement à leur dossier et à leurs rendez-vous.',
    description:
      'Plateforme de santé qui facilite le suivi des patients et l’accès à leur dossier médical.',
    role: 'CTO dans une équipe projet.',
    imageUrl: '/projects/MediLink.png',
    imageAlt: 'Capture du projet MediLink à fournir.',
    demoUrl: 'https://medi-link-self.vercel.app/',
    stackDetails: ['Django', 'Django REST Framework', 'Next.js'],
  },
  {
    id: 'myista',
    title: 'MyISTA',
    status: 'production',
    statusLabel: 'En production',
    stackLabel: 'Svelte · Django',
    tags: ['django', 'js'],
    problem: 'Améliorer l’expérience web des étudiants de l’ISTA.',
    description:
      'Application web moderne destinée aux étudiants de l’Institut Supérieur des Technologies Appliquées.',
    role: 'Créateur et développeur full-stack.',
    imageUrl: '/projects/MyISTA.png',
    imageAlt: 'Capture du projet MyISTA à fournir.',
    demoUrl: 'https://my-ista-seven.vercel.app/',
    codeUrl: 'https://github.com/rodims-code/MyISTA',
    stackDetails: ['Svelte', 'Django', 'Python', 'TypeScript'],
  },
  {
    id: 'nexpay',
    title: 'NexPay',
    status: 'mvp-dev',
    statusLabel: 'MVP en développement',
    stackLabel: 'TanStack Start · TypeScript · PostgreSQL',
    tags: ['js'],
    problem:
      'Concevoir une plateforme destinée aux transferts d’argent entre pays africains et de l’Europe vers l’Afrique.',
    description:
      'MVP en développement. Le produit vise à faciliter les transferts transfrontaliers ; aucun transfert réel n’est annoncé comme opérationnel.',
    role: TODO.nexpayRole,
    imageUrl: '/projects/NexPay.png',
    imageAlt: 'Capture du projet NexPay à fournir.',
    demoUrl: 'https://nexpay-production.up.railway.app/',
    codeUrl: 'https://github.com/rodims-code/nexpay',
    stackDetails: ['TanStack Start', 'TypeScript', 'React', 'Drizzle', 'PostgreSQL'],
  },
  {
    id: 'cyber-cedest',
    title: 'Cyber Cedest',
    status: 'pro',
    statusLabel: 'Projet professionnel',
    stackLabel: 'Next.js · TypeScript · Drizzle',
    tags: ['js'],
    problem:
      'Présenter les services de Cyber Cedest à Kinshasa et fournir un outil interne pour le planning du personnel, le pointage des heures et le calcul de la rémunération selon les heures et les recettes.',
    description:
      'Site vitrine et dashboard interne pour les sites KIMIALA et SHELL. Services : bureautique, internet Wi-Fi (MikroTik), énergie solaire et formation.',
    role: TODO.cyberCedestRole,
    contribution: 'Projet réalisé pour Cyber Cedest.',
    imageUrl: '/projects/Cyber Cedest.png',
    imageAlt: 'Capture publique du projet Cyber Cedest à fournir, sans données internes.',
    demoUrl: 'https://cyber-cedest.vercel.app/',
    codeUrl: 'https://github.com/rodims-code/Cyber_Cedest',
    stackDetails: ['Next.js', 'TypeScript', 'Drizzle'],
  },
];

export const RESUME_SUMMARY = {
  headline: 'Développeur full-stack',
  availability: 'Ouvert aux missions freelance',
  location: 'Kinshasa, RDC · Missions à distance possibles',
  experience: [
    {
      id: 'ista',
      role: 'Étudiant',
      organization: 'ISTA — Institut Supérieur des Technologies Appliquées',
      details: 'Étudiant à l’ISTA.',
    },
    {
      id: 'cyber-cedest',
      role: 'Développeur',
      organization: 'Cyber Cedest',
      details: 'Projet professionnel réalisé pour Cyber Cedest.',
    },
    {
      id: 'personal-projects',
      role: 'Projets personnels',
      organization: 'Projets web',
      details: 'Conception et développement de projets web personnels.',
    },
  ],
};
