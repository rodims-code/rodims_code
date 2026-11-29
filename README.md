# RODIMS-CODE Portfolio

A Vite and React portfolio for Dieuveil RODIM'S (RODIMS-CODE), a full-stack developer based in Kinshasa, DRC. It presents four verified projects, services, technical skills, and direct email and social links.

## Requirements

- Node.js 22 or later
- npm

## Local development

```sh
npm ci
npm run dev
```

The development server is available at `http://localhost:3000`.

## Checks and production build

```sh
npm run lint
npm run build
npm run preview
```

The static production site is written to `dist/`. No application secrets or backend service are required.

## Deployment

See [DEPLOY.md](./DEPLOY.md) for the Docker and VPS instructions.

## Content and assets

Project details and shared portfolio data live in `src/data/portfolioData.ts`. The site currently uses French copy (`SITE_LOCALE`); additional translations can be added there and in the UI when needed. Project screenshots and the final public domain still need to be supplied before launch.
