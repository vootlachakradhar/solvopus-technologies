# Solvopus Technologies — Corporate Website

A production-grade corporate website for Solvopus Technologies, a software services company. Built with Next.js 14 (App Router), TypeScript, Tailwind CSS, Prisma, and PostgreSQL.

## Features

### Public website
- **Home page** with hero, trust signals, services, solutions, AI/automation feature, data+cloud feature, industries, how-we-work, technology capabilities, case studies, insights, and final CTA
- **Services** — 6 categories with detail pages (Software Engineering, AI & Intelligent Automation, Data & Analytics, Cloud & DevOps, Digital Experience, Consulting & Transformation)
- **Solutions** — 8 outcome-focused solution pages
- **Industries** — 10 industry pages with challenges, opportunities, and capabilities
- **Work / Case Studies** — demonstration pages with challenge, approach, solution, and outcome
- **Insights** — blog with markdown content and individual post pages
- **About** — company story, values, and security practices
- **Technology** — technology capabilities and security practices
- **How We Work** — delivery process and engagement models
- **Contact** — quick contact form with enquiry types
- **Start a Project** — 7-step multi-step project request form with conditional fields, file uploads, and reference number generation
- **Legal pages** — Privacy, Terms, Cookie Policy

### Admin dashboard
- **Session-based authentication** with bcrypt password hashing and HTTP-only cookies
- **Dashboard** with metrics: total enquiries, new/qualified/proposals/won/lost, conversion rate, pipeline value, won value, enquiries by month, top services, lead sources
- **Enquiries list** with search, filters (status, priority, service, budget, sort), pagination
- **Lead detail** with full project info, technology, contact, source/UTM, files, notes, activity timeline, status/priority management, follow-up scheduling, won/lost capture
- **Contact submissions** list
- **CSV export** of all leads
- **File download** (authenticated only)

### Backend
- **Lead storage** with full project request data, services, integrations, conditional answers
- **Contact form** submissions with enquiry types
- **File uploads** with local or S3 storage (S3 optional via `@aws-sdk/client-s3`)
- **Email notifications** — sales notification + customer confirmation (console/SMTP/SendGrid/Nodemailer providers)
- **Analytics** — GA4/GTM/Meta Pixel/Plausible/PostHog/Custom abstraction with UTM tracking
- **Rate limiting** — IP-based rate limits on all public endpoints
- **Validation** — Zod schemas for all inputs
- **Audit logging** — admin actions tracked
- **SEO** — sitemap.xml, robots.txt, per-page metadata, structured data, Open Graph

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| ORM | Prisma 6 |
| Database | PostgreSQL |
| Auth | bcryptjs + signed HTTP-only cookies |
| Validation | Zod |
| Email | Nodemailer (SMTP/SendGrid/console) |
| Storage | Local filesystem or AWS S3 (optional) |
| Analytics | Configurable (GA4/GTM/Meta/Plausible/PostHog) |

## Prerequisites

- Node.js 18+ 
- PostgreSQL 14+
- npm 9+

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Set up PostgreSQL

```bash
# Create database and user
sudo -u postgres psql
postgres=# CREATE USER solvopus WITH PASSWORD 'solvopus';
postgres=# CREATE DATABASE solvopus OWNER solvopus;
postgres=# \q
```

### 3. Configure environment

Copy `.env.example` to `.env` and update values:

```bash
cp .env.example .env
```

Key variables to set:

| Variable | Description | Default |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://solvopus:solvopus@localhost:5432/solvopus` |
| `AUTH_SECRET` | Secret for signing session cookies (use a 32+ char random string) | — |
| `ADMIN_BOOTSTRAP_EMAIL` | Initial admin email | `admin@solvopus.com` |
| `ADMIN_BOOTSTRAP_PASSWORD` | Initial admin password (change immediately) | — |
| `SITE_URL` | Public site URL | `http://localhost:3000` |
| `EMAIL_PROVIDER` | Email provider: `console`, `smtp`, `sendgrid` | `console` |
| `ANALYTICS_PROVIDER` | Analytics: `none`, `ga4`, `gtm`, `meta`, `plausible`, `posthog`, `custom` | `none` |
| `STORAGE_PROVIDER` | File storage: `local` or `s3` | `local` |

Generate a secure `AUTH_SECRET`:

```bash
openssl rand -base64 32
```

### 4. Run database migrations

```bash
npm run db:migrate
```

### 5. Seed the database

```bash
npm run seed
```

This creates:
- The bootstrap admin user
- All services, industries, technology entries
- Case study demonstrations
- Insight/blog posts
- 6 demo leads (clearly marked as demo data)

### 6. Start the development server

```bash
npm run dev
```

Visit:
- **Website**: http://localhost:3000
- **Admin login**: http://localhost:3000/admin/login
- **Admin dashboard**: http://localhost:3000/admin

## Admin Access

After seeding, log in at `/admin/login` with:
- **Email**: the value of `ADMIN_BOOTSTRAP_EMAIL` (default: `admin@solvopus.com`)
- **Password**: the value of `ADMIN_BOOTSTRAP_PASSWORD`

**Change the admin password immediately after first login in a production deployment.**

## Project Structure

```
src/
├── app/
│   ├── (marketing)/          # Public website (with Header/Footer/FloatingCTA)
│   │   ├── page.tsx          # Home
│   │   ├── services/         # Services list + [slug] detail
│   │   ├── solutions/        # Solutions list + [slug] detail
│   │   ├── industries/       # Industries list + [slug] detail
│   │   ├── work/             # Case studies list + [slug] detail
│   │   ├── insights/         # Blog list + [slug] detail
│   │   ├── about/            # About page
│   │   ├── technology/       # Technology page
│   │   ├── how-we-work/      # Process page
│   │   ├── contact/          # Contact form page
│   │   ├── start-a-project/  # Multi-step project request form
│   │   ├── privacy/          # Privacy policy
│   │   ├── terms/            # Terms & conditions
│   │   └── cookies/          # Cookie policy
│   ├── admin/
│   │   ├── login/            # Admin login page (standalone)
│   │   └── (dashboard)/      # Admin dashboard (with AdminShell)
│   │       ├── page.tsx      # Dashboard with metrics
│   │       ├── leads/        # Enquiries list + [id] detail
│   │       └── contacts/     # Contact submissions
│   ├── api/
│   │   ├── leads/            # POST: submit project request
│   │   ├── contact/          # POST: submit contact form
│   │   ├── uploads/          # POST: file upload
│   │   └── admin/
│   │       ├── login/        # POST: admin login
│   │       ├── logout/       # POST: admin logout
│   │       ├── me/           # GET: current session
│   │       ├── leads/        # GET: list leads (auth)
│   │       ├── leads/[id]/   # GET/PATCH: lead detail (auth)
│   │       ├── leads/[id]/notes/  # POST: add note (auth)
│   │       ├── metrics/      # GET: dashboard metrics (auth)
│   │       ├── export/       # GET: CSV export (auth)
│   │       └── files/[id]/   # GET: file download (auth)
│   ├── layout.tsx            # Root layout (fonts, metadata, analytics)
│   ├── sitemap.ts            # Dynamic sitemap
│   └── robots.ts             # Robots.txt
├── components/
│   ├── admin/AdminShell.tsx  # Admin layout shell with sidebar
│   ├── Header.tsx            # Sticky header with mobile nav
│   ├── Footer.tsx            # Footer
│   ├── ProjectRequestForm.tsx # 7-step multi-step form
│   ├── ContactForm.tsx       # Contact form
│   └── ...                   # Other UI components
├── lib/
│   ├── prisma.ts             # Prisma client singleton
│   ├── config.ts             # Environment configuration
│   ├── content.ts            # Centralized site content (services, industries, etc.)
│   ├── auth.ts               # Session management (bcrypt + signed cookies)
│   ├── validation.ts         # Zod schemas
│   ├── rate-limit.ts         # IP-based rate limiting
│   ├── email.ts              # Email provider abstraction
│   ├── storage.ts            # File storage (local/S3)
│   ├── analytics.ts          # Analytics abstraction
│   ├── reference.ts          # Reference number generation
│   ├── budget.ts             # Budget-to-value estimation
│   └── markdown.ts           # Markdown rendering
└── types/
    └── aws-sdk-client-s3.d.ts # Ambient types for optional S3 SDK
```

## npm Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run seed` | Seed database (admin + content + demo leads) |
| `npm run db:migrate` | Run Prisma migrations |
| `npm run db:reset` | Reset database (destructive!) |
| `npm run db:studio` | Open Prisma Studio |

## Configuration

### Email

Set `EMAIL_PROVIDER` to one of:

- **`console`** (default) — logs emails to stdout (development)
- **`smtp`** — uses Nodemailer with SMTP. Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`
- **`sendgrid`** — uses SendGrid API. Set `SENDGRID_API_KEY` and `SMTP_FROM`

### Analytics

Set `ANALYTICS_PROVIDER` to one of: `none`, `ga4`, `gtm`, `meta`, `plausible`, `posthog`, `custom`.

Provider-specific variables:
- **GA4**: `GA4_MEASUREMENT_ID` (e.g. `G-XXXXXXXXXX`)
- **GTM**: `GTM_CONTAINER_ID` (e.g. `GTM-XXXXXXX`)
- **Meta**: `META_PIXEL_ID`
- **Plausible**: `PLAUSIBLE_DOMAIN`, `PLAUSIBLE_SRC` (optional for custom endpoint)
- **PostHog**: `POSTHOG_API_HOST`, `POSTHOG_API_KEY`

### File Storage

Set `STORAGE_PROVIDER` to:
- **`local`** (default) — stores files in `uploads/` directory
- **`s3`** — stores files in AWS S3. Requires `@aws-sdk/client-s3` (`npm install @aws-sdk/client-s3`) and `S3_BUCKET`, `S3_REGION`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`. Optional: `S3_ENDPOINT` (for S3-compatible services), `S3_FORCE_PATH_STYLE`.

## Deployment

### Vercel

1. Push the repository to GitHub/GitLab/Bitbucket
2. Import the project in Vercel
3. Add all environment variables in the Vercel dashboard
4. Use a managed PostgreSQL provider (Supabase, Neon, Railway, etc.)
5. Set `DATABASE_URL` to the provider's connection string
6. Deploy

After deployment:
1. Run `npx prisma migrate deploy` to apply migrations
2. Run `npm run seed` to create the admin user and content
3. Change the admin password

### Docker

```dockerfile
FROM node:18-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM node:18-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npx prisma generate
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/prisma ./prisma
EXPOSE 3000
CMD ["npm", "start"]
```

### Self-hosted (PM2)

```bash
npm run build
pm2 start npm --name solvopus -- start
pm2 save
pm2 startup
```

## Security

- **Password hashing**: bcryptjs with 12 rounds
- **Session cookies**: signed with `AUTH_SECRET`, HTTP-only, SameSite=Lax, Secure in production
- **Rate limiting**: IP-based limits on all public API endpoints (5 leads/15min, 10 contacts/15min, 10 admin login attempts/15min)
- **Input validation**: Zod schemas on all API routes
- **File upload validation**: type allowlist, size limit, filename sanitization
- **Admin routes**: all `/api/admin/*` and `/admin/*` routes require authentication
- **File access**: uploaded files are only accessible via authenticated admin download endpoints
- **SQL injection**: Prisma parameterized queries
- **XSS**: React automatic escaping + input sanitization
- **CSRF**: SameSite cookies + custom headers

## License

Proprietary. © Solvopus Technologies.
