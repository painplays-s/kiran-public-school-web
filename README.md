# Kiran Public School Website

Full-stack website for Kiran Public School (Mirza) â€” a React + TypeScript + Vite
single-page app served by an Express API with a MySQL database and a private
admin CMS.

- Public site: `https://www.kpsmirza.in`
- Admin console: `https://www.kpsmirza.in/admincms` (not linked anywhere public)

## Stack

| Layer     | Technology                                        |
| --------- | ------------------------------------------------- |
| Frontend  | React 18, TypeScript, Vite 8, Tailwind CSS 4      |
| Routing   | react-router-dom                                  |
| Server    | Node.js 22, Express 4                             |
| Database  | MySQL 8 (`mysql2`)                                |
| Auth      | Single admin account + bcrypt + JWT httpOnly cookie |
| Uploads   | multer (images/PDF) served from `/uploads`        |

## Requirements

- Node.js 22.x (see `.nvmrc`)
- MySQL 8 (local or Hostinger)

## Local development

1. Install dependencies:

   ```bash
   npm ci
   ```

2. Create `.env` from the template and fill in your database credentials plus an
   admin password hash:

   ```bash
   cp .env.example .env
   npm run hash:password "YourStrongPassword"
   ```

   Paste the printed bcrypt hash into `ADMIN_PASSWORD_HASH`.

3. Create the schema and seed the initial content:

   ```bash
   npm run db:migrate
   npm run db:seed
   ```

4. Run the Vite dev server and the API together:

   ```bash
   npm run dev:full
   ```

   - Public site: `http://localhost:5173`
   - API: `http://localhost:3000` (Vite proxies `/api` and `/uploads`)
   - Admin: `http://localhost:5173/admincms`

## Scripts

| Script                | Purpose                                          |
| --------------------- | ------------------------------------------------ |
| `npm run dev`         | Vite dev server only                             |
| `npm run dev:server`  | Express API with `--watch`                       |
| `npm run dev:full`    | Both frontend and API concurrently               |
| `npm run build`       | Type-check and build the SPA into `dist/`        |
| `npm start`           | Start Express (serves API + `dist` + uploads)    |
| `npm run typecheck`   | TypeScript check without emitting                |
| `npm run db:migrate`  | Apply `server/sql/001_init.sql`                  |
| `npm run db:seed`     | Seed initial content (idempotent)                |
| `npm run hash:password` | Print a bcrypt hash for `ADMIN_PASSWORD_HASH`  |

## Admin console

- URL: `/admincms` (login at `/admincms/login`)
- Credentials come from `ADMIN_USERNAME` + `ADMIN_PASSWORD_HASH`
  (or plaintext `ADMIN_PASSWORD` for local development only). To change the
  password, regenerate the hash, update the environment, and redeploy.
- Sessions use a signed JWT in an httpOnly `kps_admin` cookie (7 days).
- The console is excluded from `robots.txt` and the sitemap, and both the admin
  pages and server responses send `noindex` directives. The password is the real
  protection â€” the hidden path is only an extra layer.

Content managed from the console: notices, gallery, faculty, HSLC toppers,
campus pillars, home stats, admission steps, fee structure, notice/gallery
categories, school info, principal's message, SEO pages, media library, and
admission enquiries.

## Admission enquiries

The public form posts to `POST /api/enquiries` (rate-limited, validated with Zod,
honeypot field included). Enquiries are stored in the database and shown in the
admin console under **Enquiries**; they are not emailed. Update each enquiry's
status (`new`, `contacted`, `closed`) from the detail drawer.

## Uploads

Files are uploaded through the admin media library / content forms, stored on
disk, and recorded in `media_assets`. Set `UPLOAD_DIR` to an absolute path
**outside** the release folder so images survive redeploys. Maximum file size is
8 MB; allowed types are JPEG, PNG, WebP, GIF, SVG, and PDF.

## Deploying on Hostinger (Node.js Web App)

1. In hPanel, remove any existing website bound to `kpsmirza.in` (already done),
   then create a **Web App** from this GitHub repository.
2. Settings:
   - Runtime: **Node.js 22.x**, application type **Express**
   - Entry file: `server/index.js`
   - Install command: `npm install`
   - Build command: `npm install --include=dev && npm run build`
   - Start command: `npm start`
3. Add the environment variables from `.env.example` (database, admin, JWT,
   `SITE_DOMAIN=https://www.kpsmirza.in`, and an absolute `UPLOAD_DIR`).
4. Create a MySQL database and user in hPanel and fill in the `DB_*` values.
5. Run migrations and seed once (via the hPanel terminal):
   `npm run db:migrate && npm run db:seed`
6. Bind `kpsmirza.in` and `www.kpsmirza.in` to the app; SSL is issued
   automatically.

Hostinger Node apps run on demand (cold starts), have a 120-second request
timeout, and do not support inbound WebSockets or always-on background workers â€”
all fine for this site.

## SEO

- Canonical/OG URLs live in `index.html` and `SCHOOL_INFO.domain`
  (`src/data/site.ts`).
- The sitemap is `public/sitemap.xml`; `robots.txt` allows the site but disallows
  `/admincms`.
- Per-route titles, descriptions, keywords, and robots directives are managed
  from **Admin â†’ SEO Pages**.

If the production domain ever changes, update `index.html`,
`src/data/site.ts`, `public/sitemap.xml`, `public/robots.txt`, and `SITE_DOMAIN`.

