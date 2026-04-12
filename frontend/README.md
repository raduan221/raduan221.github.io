# Frontend (Next.js)

Cybersecurity-themed portfolio frontend built with Next.js App Router and Tailwind CSS.

## Local Run

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables

- `STRAPI_API_URL` - Strapi base URL (example: `http://127.0.0.1:1337`)
- `STRAPI_API_TOKEN` - Strapi read-only API token

## Commands

- `npm run dev` - start development server
- `npm run lint` - run ESLint
- `npm run build` - production build
- `npm run start` - start production server
