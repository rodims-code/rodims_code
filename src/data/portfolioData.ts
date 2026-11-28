export type StackFilter = 'all' | 'django' | 'js';

export interface ProjectItem {
  id: string;
  title: string;
  stackLabel: string;
  tags: Array<'django' | 'js'>;
  description: string;
  imageUrl?: string;
  imageAlt?: string;
  role: string;
  timeline: string;
  architectureHighlights: string[];
  metrics: Array<{ label: string; value: string }>;
  stackDetails: string[];
}

export interface EngineeringNote {
  id: string;
  title: string;
  summary: string;
  meta: string;
  publishedDate: string;
  sections: Array<{
    heading: string;
    body: string[];
    code?: string;
  }>;
}

export const BRAND_ASSETS = {
  logoUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrAHiCUzVCpL-0prQtSKpwLH3RZuyPn-bd9kPSbKw1gDXxkZfv0N5eD54rtE1A6tL52nR2sAgtRQcX1peqdXwsM8yE0FE7iSkorLBDI_F0149WJhBJIzGiGZQZFr6LlypuyfErcXKE5Mvim0hr-1lEh55e3gy0RCw-ku207qidyAktICTf5fIx9Byak5xWp24Wj4oPuCJXaZScsqB7t1U9Pr6TRmF_wMIgCl9VjN_V8_si3e4p6hxuzba5g',
  portraitUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrBOnSGefMBN7ZJyKyCymccHr06Rlh8PTkUfkWnK_c_WzT6bGBOcRjszEEjw5drv_KshS9xeesF1OKpKMsDPRkUnPG1esQCBBumH0KVskLnhqUCfP7VsrflmCDmdxBJw5dn-oUc4pGc4aYTKaigf28h5eEB-ZJGBcntYGbLsCo4NhLWRwHP4ewuERe0LWcTj_q9M4PFDFl6sL6S6fUPPUD0qGH1Iq6rN90xdcatDF2hOVK4hs9CBzHGfP44',
  email: 'hello@rodims-code.dev',
};

export const HERO_METRICS = [
  { label: 'Shipped Apps', value: '24+', accent: 'neutral' as const },
  { label: 'Core Stacks', value: 'Python & JS', accent: 'secondary' as const },
  { label: 'Response Time', value: '< 24h', accent: 'primary' as const },
];

export const STACK_PILLARS = [
  {
    id: 'backend',
    kicker: '01 / BACK-END & DATA',
    icon: 'dns',
    accent: 'primary' as const,
    title: 'Python & Django Systems',
    description:
      'REST & GraphQL APIs, multi-tenant SaaS data modeling, role-based authentication, background job queues, and PostgreSQL performance tuning.',
    technologies: ['Python 3.12', 'Django', 'DRF', 'PostgreSQL', 'Celery & Redis'],
  },
  {
    id: 'frontend',
    kicker: '02 / FRONT-END & FULL-STACK JS',
    icon: 'layers',
    accent: 'secondary' as const,
    title: 'React, Next.js, Svelte & TanStack Start',
    description:
      'Type-safe full-stack JavaScript applications, server-side rendering, optimistic UI updates, and accessible component architectures.',
    technologies: ['JavaScript / TS', 'React', 'Next.js', 'Svelte', 'TanStack Start'],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'pulsemetrics',
    title: 'PulseMetrics API Platform',
    stackLabel: 'Python · Django · React',
    tags: ['django', 'js'],
    description:
      'Multi-tenant SaaS telemetry engine ingesting 4M+ daily events with sub-50ms dashboard queries.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBLh9zyiwxvujIb8CdK26d5Vc-EjWCx77DRCv_pPdth9Sz4HM3qR7Uy9nQZaXjGLMSpGosawGwwfCqYdqEmf8tPQY4RweUuZL6boB_BoqP24v31rylOyEVmAKTt9zJzGOuYq1R8-0cJu2WWiDM_IBvbpY4Lsbx70xjufJVFZJPEiIUPQinjyUrB8fI7BATELjyOliLB7yC_LlBx-V44li4r2Y02nYHzz73qVEZqsFydUD7wQPqVzlfrmWNxWp1O',
    imageAlt: 'PulseMetrics API Platform interface',
    role: 'Lead Full-Stack Architect',
    timeline: '16 Weeks · Production SaaS',
    architectureHighlights: [
      'Partitioned PostgreSQL event tables by tenant and month with BRIN indexes for rapid range scans.',
      'Asynchronous ingestion workers built with Celery and Redis Streams handling bursts of 3,200 req/s.',
      'React analytics workspace with virtualized tables, saved query presets, and streaming anomaly filters.',
    ],
    metrics: [
      { label: 'Daily Events', value: '4.2M+' },
      { label: 'P95 Query Latency', value: '42ms' },
      { label: 'Uptime SLA', value: '99.98%' },
    ],
    stackDetails: ['Python 3.12', 'Django 5', 'Django REST Framework', 'PostgreSQL', 'Celery', 'React', 'TypeScript'],
  },
  {
    id: 'syncforge',
    title: 'SyncForge Deployments',
    stackLabel: 'TanStack Start · React · TS',
    tags: ['js'],
    description:
      'Type-safe full-stack JavaScript workspace for live release pipelines, preview logs, and team rollbacks.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCsOOgBvva8lZ-lSAnvYUSDgtYLFrVPLcgyAgVf_ehwC8wQBOVjBbR1HSuCjT3D4xl1XuAxIk9C5A_ArzyppleEf6VMmbAnZRylTmw3IQ7q1n1HUgYzE6hA0iD8A7aBuQQEel7fEjNr2AGdY-ChJLT_GLPt2b0JJOvTkoIgaG0Rr-kdFZ5Np2LHE2YLUlYOpwqR3NqDY8QMXIRyoQyO-CBuLfQXptjB5OHd2myRjsG4NVTBaxsFFRcKBgu1G1a4TBmpGfEM',
    imageAlt: 'SyncForge Deployment Workspace interface',
    role: 'Principal Full-Stack JS Engineer',
    timeline: '12 Weeks · Developer Tooling',
    architectureHighlights: [
      'End-to-end typed route loaders and server functions using TanStack Start and Zod schema contracts.',
      'Optimistic rollback controls and live Server-Sent Events log streaming without client bundle bloat.',
      'Role-scoped environment approval gates with audit-ready webhook signatures.',
    ],
    metrics: [
      { label: 'Rollback Time', value: '< 8s' },
      { label: 'Type Coverage', value: '100%' },
      { label: 'Weekly Releases', value: '1,400+' },
    ],
    stackDetails: ['TanStack Start', 'TanStack Router', 'React 19', 'TypeScript', 'PostgreSQL', 'SSE'],
  },
  {
    id: 'kinetix',
    title: 'Kinetix Headless Commerce',
    stackLabel: 'Svelte · Django · Redis',
    tags: ['django', 'js'],
    description:
      'Sub-100ms Svelte storefront coupled to a Django inventory, tax, and Stripe fulfillment backend.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrABtvTC2lSdNMPkHCPHu12Ju16uOlC2KOXRJG7TMtp3V6_pMShRmcxhZ7R5IZvUgXhRf8cCfZFOmjezs6LSpVGGqSmhmYhLNs9P9Y9qjzkj04vkK8_M0uGIP-bMxcSmjH82K2pqJe4Z0HQukTlJ6nqCUKcjG4mHFomZK4wlePT4sjBX2ddfRglGR_CQ-cdiH6eqICuuSGLn8tzM6SvmDBAgqddBs6nHi-uNv3nS46ZhtVzpSqPlbP0RLgJ6LNJs90UV',
    imageAlt: 'Kinetix Headless Storefront interface',
    role: 'Full-Stack Developer',
    timeline: '10 Weeks · Headless E-Commerce',
    architectureHighlights: [
      'Compiled Svelte storefront delivering zero-jank cart drawers and instant facet filtering.',
      'Django inventory reservation engine backed by Redis atomic locks to prevent overselling during flash drops.',
      'Idempotent Stripe webhook pipeline reconciling multi-currency taxes, refunds, and warehouse dispatches.',
    ],
    metrics: [
      { label: 'TTFB Edge', value: '68ms' },
      { label: 'Checkout Conv.', value: '+22%' },
      { label: 'Cart Bundle', value: '18 KB' },
    ],
    stackDetails: ['SvelteKit', 'TypeScript', 'Django', 'Redis', 'Stripe API', 'PostgreSQL'],
  },
];

export const ARCHIVE_PROJECTS: ProjectItem[] = [
  {
    id: 'ledgerflow',
    title: 'LedgerFlow Usage Billing',
    stackLabel: 'Next.js · Django',
    tags: ['django', 'js'],
    description: 'Automated B2B metering, Stripe webhooks, and PDF invoice generation.',
    role: 'Full-Stack Consultant',
    timeline: '8 Weeks · FinTech SaaS',
    architectureHighlights: [
      'Idempotent usage aggregation jobs closing monthly billing cycles in under 4 minutes.',
      'Next.js customer billing portal with downloadable itemized PDF statements and seat management.',
    ],
    metrics: [
      { label: 'Invoices / Mo', value: '18,500' },
      { label: 'Reconciliation', value: '100%' },
      { label: 'Billing Errors', value: '0' },
    ],
    stackDetails: ['Next.js', 'Django', 'Celery', 'Stripe Billing', 'WeasyPrint'],
  },
  {
    id: 'docuvault',
    title: 'DocuVault RBAC Portal',
    stackLabel: 'Python · React',
    tags: ['django', 'js'],
    description: 'Encrypted client document exchange with granular audit trails and S3 presigned URLs.',
    role: 'Backend & Frontend Engineer',
    timeline: '9 Weeks · Enterprise Compliance',
    architectureHighlights: [
      'Row-level permission matrix enforced in Django middleware with immutable access logging.',
      'Direct-to-S3 multipart uploads via short-lived presigned URLs and React progress tracking.',
    ],
    metrics: [
      { label: 'Max Upload', value: '5 GB' },
      { label: 'Audit Events', value: '1.1M+' },
      { label: 'SOC2 Ready', value: 'Verified' },
    ],
    stackDetails: ['Python', 'Django', 'React', 'AWS S3', 'PostgreSQL'],
  },
  {
    id: 'formcraft',
    title: 'FormCraft Schema Studio',
    stackLabel: 'Svelte · TypeScript',
    tags: ['js'],
    description: 'Open-source visual JSON Schema form builder with live validation export.',
    role: 'Creator & Maintainer',
    timeline: 'Ongoing · Open Source',
    architectureHighlights: [
      'Drag-free keyboard-accessible schema tree editor compiled in Svelte with zero external state libraries.',
      'Exports clean Zod, JSON Schema Draft 2020-12, and TypeScript definitions on demand.',
    ],
    metrics: [
      { label: 'Bundle Size', value: '14 KB' },
      { label: 'Schema Rules', value: '45+' },
      { label: 'Test Suite', value: '180 tests' },
    ],
    stackDetails: ['Svelte', 'TypeScript', 'JSON Schema', 'Zod', 'Vitest'],
  },
];

export const ENGINEERING_NOTES: EngineeringNote[] = [
  {
    id: 'django-migrations',
    title: 'Zero-Downtime Django Migrations at Scale',
    summary: 'Practical patterns for non-blocking schema changes in high-traffic PostgreSQL clusters.',
    meta: '8 min read · Python',
    publishedDate: 'October 2026',
    sections: [
      {
        heading: 'Why Default Migrations Lock Production Tables',
        body: [
          'In PostgreSQL, adding a NOT NULL column with a volatile default or creating a standard index acquires an ACCESS EXCLUSIVE or SHARE lock. Even a brief lock queue backs up incoming Django gunicorn workers behind it, cascading into 502 timeouts.',
          'The reliable antidote is splitting every risky schema evolution into expand-and-contract phases: add nullable columns first, backfill in small throttled batches, validate constraints with NOT VALID, and only enforce final strictness once all application pods run the compatible release.',
        ],
      },
      {
        heading: 'Non-Blocking Indexes & Safe Constraints',
        body: [
          'Always use AddIndexConcurrently inside a non-atomic migration (atomic = False). For foreign keys on multi-million-row tables, bypass immediate validation during the ALTER TABLE pass and validate in a subsequent step.',
        ],
        code: `from django.contrib.postgres.operations import AddIndexConcurrently
from django.db import migrations, models

class Migration(migrations.Migration):
    atomic = False

    operations = [
        AddIndexConcurrently(
            model_name="telemetryevent",
            index=models.Index(
                fields=["tenant_id", "-created_at"],
                name="idx_event_tenant_recent",
            ),
        ),
    ]`,
      },
    ],
  },
  {
    id: 'tanstack-type-safety',
    title: 'Full-Stack Type Safety with TanStack Start',
    summary: 'Structuring server functions, loaders, and optimistic mutations without API boilerplate.',
    meta: '6 min read · TypeScript',
    publishedDate: 'September 2026',
    sections: [
      {
        heading: 'Eliminating the Client-Server Boundary Drift',
        body: [
          'Traditional REST integrations drift when backend DTOs evolve faster than frontend TypeScript interfaces. TanStack Start co-locates validated server functions directly beside route loaders, letting TypeScript infer exact return payloads across the network boundary.',
          'By pairing createServerFn with runtime input validators, your route components receive guaranteed typed data on initial SSR and client transitions without generating or syncing separate Swagger clients.',
        ],
      },
      {
        heading: 'Composable Route Loaders & Optimistic Cache Updates',
        body: [
          'Keep server functions thin and transport-focused: authenticate the session, validate input parameters, invoke your domain service, and return serializable records ready for TanStack Query hydration.',
        ],
        code: `export const toggleReleaseLock = createServerFn({ method: 'POST' })
  .validator((input: { envId: string; locked: boolean }) => input)
  .handler(async ({ data }) => {
    const updated = await deploymentService.setLock(data.envId, data.locked);
    return { envId: updated.id, locked: updated.isLocked };
  });`,
      },
    ],
  },
  {
    id: 'svelte-high-frequency',
    title: 'Why Svelte Excels at High-Frequency UIs',
    summary: 'Compiled reactivity vs. virtual DOM overhead in real-time telemetry dashboards.',
    meta: '5 min read · Svelte',
    publishedDate: 'August 2026',
    sections: [
      {
        heading: 'Fine-Grained Signals Without Re-Render Cascades',
        body: [
          'When a telemetry dashboard ingests 20–60 state frames per second over WebSockets or SSE, virtual DOM diffing spends measurable main-thread budget comparing subtrees that did not change. Svelte compiles reactive assignments into targeted DOM surgery.',
          'In our headless commerce and observability benchmarks, moving high-churn ticker grids and filter counters to Svelte cut scripting time per frame by over 60% on mid-tier laptops while keeping the shipped JavaScript bundle under 20 KB.',
        ],
      },
      {
        heading: 'Balancing Ecosystems Deliberately',
        body: [
          'React and Next.js remain unbeatable when teams need deep third-party enterprise component ecosystems or TanStack Start end-to-end routing. Svelte shines whenever payload budget, buttery 60fps interaction latency, and minimal runtime overhead decide user retention.',
        ],
      },
    ],
  },
];

export const RESUME_SUMMARY = {
  headline: 'Senior Full-Stack Software Engineer',
  availability: 'Open to Freelance Contracts & Full-Time Senior Roles',
  location: 'Remote / Hybrid (EU & US Timezones)',
  experience: [
    {
      period: '2023 — Present',
      role: 'Independent Full-Stack Consultant & Architect',
      company: 'RODIMS-CODE Studio',
      highlights:
        'Architected and shipped 14+ multi-tenant SaaS platforms, headless storefronts, and developer consoles using Python/Django, PostgreSQL, React, Next.js, Svelte, and TanStack Start.',
    },
    {
      period: '2020 — 2023',
      role: 'Senior Full-Stack Engineer',
      company: 'CloudScale Telemetry',
      highlights:
        'Led backend API throughput optimizations in Django/DRF + Celery, cutting P95 query latency from 310ms to 42ms while building a unified TypeScript/React observability frontend.',
    },
    {
      period: '2018 — 2020',
      role: 'Full-Stack Web Developer',
      company: 'NorthStar Digital Products',
      highlights:
        'Delivered B2B billing workflows, RBAC client portals, and responsive component libraries across Python, PostgreSQL, and modern JavaScript.',
    },
  ],
};
