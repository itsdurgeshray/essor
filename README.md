# Essor

Landing page for Essor, the growth partner for architecture, interior design and real estate firms.

Next.js 16 (App Router) + Tailwind CSS v4 + shadcn/ui (base-ui), GSAP, Lenis and a WebGL2 hero.

```bash
npm install
npm run dev      # http://localhost:5224
npm run build
```

- Copy and data: `src/content/site.ts` (team members are placeholders: add photos to `public/team/` and fill in names and roles).
- Sections: `src/components/sections/*`; shadcn primitives in `src/components/ui/*` with Essor variants.
- Design layer ported from the original build: `src/app/essor.css`; tokens in `src/app/globals.css`.
- Photos in `public/photo` are 2x Real-ESRGAN upscales of the original art set.
