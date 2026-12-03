# Kiran Public School Website

React + TypeScript + Vite site for Kiran Public School.

## Local development

Requires Node.js 20 or newer.

```bash
npm ci
npm run dev
```

The development server runs at `http://localhost:5173`.

## Production build

```bash
npm run build
npm run preview
```

The build is written to `dist/`. The preview server runs at `http://localhost:4173`.

Run `npm run typecheck` to check TypeScript without emitting files.

## Cloudflare Pages deployment

Deploy this repository to Cloudflare Pages from GitHub:

`https://github.com/painplays-s/kiran-public-school-web.git`

Create the Pages project with the name `kiran-public-school-web` so the production URL is:

`https://kiran-public-school-web.pages.dev`

Use these settings:

- Production branch: `main`
- Framework preset: `Vite` (or `React (Vite)` if listed)
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: leave blank
- Environment variable: `NODE_VERSION=20` (recommended)
- Install command: leave unset; Cloudflare installs dependencies automatically

If Cloudflare offers Workers Builds instead of Pages, choose `Continue to Pages`. Use Git integration rather than Direct Upload; a Direct Upload project cannot be switched to Git integration later.

The repository includes a minimal `wrangler.toml` that sets `pages_build_output_dir` to `./dist`. Clean URLs such as `/about` are handled by `public/_redirects`, which Cloudflare Pages copies into the build output.

## Domain

Canonical URLs, the sitemap, and `robots.txt` use `https://kiran-public-school-web.pages.dev`. If the production domain changes, update `SCHOOL_INFO.domain` in `src/data/site.ts` and the URLs in `index.html`, `public/sitemap.xml`, and `public/robots.txt`, then push the change.
