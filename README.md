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

This repository is connected to Cloudflare Pages at:

`https://github.com/painplays-s/kiran-public-school-web.git`

Use these settings:

- Production branch: `main`
- Framework preset: `Vite`
- Install command: `npm ci`
- Build command: `npm run build`
- Build output directory: `dist`
- Node.js version: `20`
- Environment variables: none required

Clean URLs such as `/about` are handled by `public/_redirects`, which Cloudflare Pages copies into the build output. Do not upload the source folder directly to the static uploader; Cloudflare Pages must run the build from Git.

## Domain

Canonical URLs, the sitemap, and `robots.txt` use `https://binaryvision.linkpc.net`. If the production domain changes, update `SCHOOL_INFO.domain` in `src/data/site.ts` and the URLs in `public/sitemap.xml` and `public/robots.txt`, then push the change.
