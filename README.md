# RASTTHACK Portfolio (rastthack.me)

Production-ready personal portfolio with a cyberpunk/hacker design.

## Stack

- **Frontend**: Next.js (App Router) + Tailwind CSS
- **CMS/API**: Strapi (Headless CMS)
- **Database**: PostgreSQL
- **Deploy**: DigitalOcean (Strapi + PostgreSQL) + Vercel (Next.js)

## Folder Structure

```txt
raduan221.github.io/
├── frontend/                 # Next.js app
│   ├── app/
│   │   ├── about/page.tsx
│   │   ├── blog/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── projects/page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── loading.tsx
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   └── lib/
└── backend/                  # Strapi app
    ├── config/
    ├── src/api/
    │   ├── project/
    │   ├── blog/
    │   ├── skill/
    │   ├── experience/
    │   ├── contact-message/
    │   └── contact/
    └── ...
```

## Implemented Features

### UI/UX
- Dark background `#0d1117`
- Neon green primary `#00ff9f`
- Monospace font (`JetBrains Mono`)
- Terminal hero typing animation
- Matrix rain animated background
- Scanner loading animation
- Responsive layout and glow/hover effects

### Pages
- Home
- About
- Projects (dynamic from Strapi)
- Blog / Writeups (dynamic from Strapi)
- Contact (posts to Strapi API)

### Strapi Content Types
- `Project`: title, slug, description, techStack, githubLink, liveLink, image, featured
- `Blog`: title, slug, excerpt, content, tags, publishedDate, coverImage
- `Skill`: name, level, percentage
- `Experience`: role, company, startDate, endDate, description
- `Contact Message`: name, email, message, source

### Backend API
- Default REST endpoints from Strapi for all content types
- Custom endpoint: `POST /api/contact/submit`
- Validation for name, email, message length
- Stores messages in `contact_messages`

---

## Local Development

## 1) Run PostgreSQL

You can use local PostgreSQL or Docker.

Example Docker command:

```bash
docker run --name rastthack-postgres \
  -e POSTGRES_DB=rastthack \
  -e POSTGRES_USER=strapi \
  -e POSTGRES_PASSWORD=strapi_password \
  -p 5432:5432 -d postgres:16
```

## 2) Backend (Strapi)

```bash
cd /home/runner/work/raduan221.github.io/raduan221.github.io/backend
cp .env.example .env
npm install
npm run develop
```

Open `http://localhost:1337/admin`, create the first admin user.

### Set public API permissions (important)
In Strapi Admin:
- Settings → Users & Permissions Plugin → Roles → Public
- Enable `find` and `findOne` for:
  - project
  - blog
  - skill
  - experience
- Enable custom route permission for `contact.submit` (if needed in your role settings)

## 3) Frontend (Next.js)

```bash
cd /home/runner/work/raduan221.github.io/raduan221.github.io/frontend
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`.

---

## Environment Variables

### backend/.env
Use `backend/.env.example` as template.

Required:
- `DATABASE_CLIENT=postgres`
- `DATABASE_HOST`
- `DATABASE_PORT`
- `DATABASE_NAME`
- `DATABASE_USERNAME`
- `DATABASE_PASSWORD`
- `CORS_ORIGIN`
- Strapi secrets (`APP_KEYS`, `JWT_SECRET`, etc.)

### frontend/.env.local
Use `frontend/.env.example`.

Required:
- `STRAPI_API_URL` (example: `https://api.rastthack.me`)
- `STRAPI_API_TOKEN` (read-only token from Strapi)

---

## Deployment

## A) Deploy Strapi on DigitalOcean (Ubuntu)

1. Create Ubuntu Droplet (or App Platform service).
2. Install Node.js 20+, npm, nginx, PM2.
3. Install PostgreSQL (managed DB recommended).
4. Clone/upload backend code.
5. Configure `backend/.env` with production DB and secrets.
6. Build and start:
   ```bash
   cd backend
   npm ci
   npm run build
   pm2 start npm --name rastthack-strapi -- start
   pm2 save
   ```
7. Set nginx reverse proxy from `api.rastthack.me` to `localhost:1337`.
8. Add SSL with Let’s Encrypt.

## B) Deploy Next.js on Vercel

1. Import repository in Vercel.
2. Set root directory to `frontend`.
3. Add env vars:
   - `STRAPI_API_URL=https://api.rastthack.me`
   - `STRAPI_API_TOKEN=<token>`
4. Deploy.

## C) Connect Domain `rastthack.me`

- Point `rastthack.me` and `www` to Vercel (A/CNAME per Vercel dashboard).
- Point `api.rastthack.me` to DigitalOcean droplet IP.
- Verify SSL certs for both domains.

---

## SEO

Included:
- Metadata in layout
- Open Graph + Twitter metadata
- `robots.ts`
- `sitemap.ts`

---

## Suggested Cybersecurity Portfolio Improvements

1. Add dedicated **CTF Writeups** with filters (web, crypto, rev, pwn).
2. Add **Tooling Projects** section (Burp extensions, scripts, scanners).
3. Add **Achievements** section (rankings, bug bounties, certifications).
4. Add **Labs Timeline** (TryHackMe/HackTheBox progress).
5. Add **Responsible Disclosure** page + PGP key.
6. Add **Downloadable Resume** with security-focused metrics.

---

## Production Notes

- Put Strapi behind reverse proxy + TLS
- Restrict admin panel access by IP where possible
- Use read-only API tokens in frontend
- Enable backups for PostgreSQL
- Add monitoring/logging (PM2, uptime probes, alerting)

