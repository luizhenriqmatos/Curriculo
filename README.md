# Luiz Matos · Portfolio

Bilingual portfolio for software development, backend engineering and applied AI. This is an evidence-first personal site; it deliberately avoids invented client projects, unsupported metrics and claims of seniority.

## Run

Use Node.js 20+.

```sh
npm ci
npm run dev
npm test
npm run build
npm run typecheck
npx playwright-core install chromium
npm run test:e2e
```

The English edition is available at `/` and `/en/`; Brazilian Portuguese at `/pt/`. The static output is generated in `out/`. Serve that directory using a static web host. The old `/projects/`, `/about/` and `/contact/` paths link to the corresponding sections.

- `content/portfolio.ts`: bilingual text and verified public evidence links.
- `components/Portfolio.tsx`: shared accessible UI.
- `app/`: Next.js App Router and layouts.
- `tests/`: checks against false claims and broken internal references.

Round1 links point to the released source commit and its passing CI run. Its audio workflow is described as a beta, with field testing outstanding. PayGate is labeled a documented prototype because the public repo does not yet contain implementation or reproducible benchmark results.

Production uses https://luizmatos.vercel.app/ as the canonical domain. The old curriculo-ten-alpha.vercel.app domain is preserved and redirects to the canonical host with its path and query. The Vercel configuration explicitly builds and serves the static output from out/. Preview builds are noindex; only VERCEL_ENV=production enables indexing. Legacy routes stay noindex. The previous template is retained in Git history, not in the public navigation.

## Design

The prior portfolio's dark canvas and mint accent are preserved. The hierarchy is informed by [Brittany Chiang's portfolio](https://brittanychiang.com/): readable technical descriptions, named projects, and clear source links. The conceptual Round1 flow is explicitly labeled rather than using stock imagery as product screenshots. The site has no third-party font loads, analytics, or contact form.

The maintained Next.js 15 branch replaces unsupported Next.js 14; see [December 2026 security release](https://nextjs.org/blog/december-2026-security-release).
