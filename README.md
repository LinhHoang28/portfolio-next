# portfolio-next

Bilingual engineering portfolio (`/vi`, `/en`) and interactive signal-processing lab of Hoang Linh Dang (Đặng Hoàng Linh), built with Next.js 16, React 19, TypeScript, and Tailwind CSS v4.

- **Live:** https://linhhoang28.vercel.app
- **Repository:** https://github.com/LinhHoang28/portfolio-next

## Stack

- **Framework:** Next.js 16.5 (App Router, Turbopack, `typedRoutes`, `proxy.ts`)
- **UI & Compiler:** React 19.3, React Compiler (`babel-plugin-react-compiler`), `<ViewTransition>`
- **Styling & Primitives:** Tailwind CSS v4 (`@tailwindcss/turbopack`), shadcn/ui (Radix / `radix-nova` via `radix-ui`), `next-themes`, Lucide icons
- **Typography & Math:** Self-hosted `Be Vietnam Pro` and `JetBrains Mono` (`next/font/local`), KaTeX
- **Validation & Email:** Zod v4, Resend
- **Tooling:** TypeScript 5 (`strict`, zero `any`), ESLint 10 (`eslint-config-next`), `tsx`

## Route Map

```text
Incoming Request
  │
  ▼
proxy.ts
  ├─ Missing /vi or /en prefix ──▶ 307 Redirect to /{NEXT_LOCALE | Accept-Language | vi}/...
  ├─ Invalid /projects/[slug] or disabled feature route ──▶ Rewrite to /{lang}/__not-found (HTTP 404)
  └─ Valid /{lang}/... ──▶ app/[lang]/layout.tsx (await params, ThemeProvider, SiteHeader, SiteFooter)
                              │
                              ├─ /{lang}                       ──▶ page.tsx (Hero + Featured Projects + GitHub Activity)
                              ├─ /{lang}/about                 ──▶ about/page.tsx (Bio, Experience, Awards, Timeline, Skills)
                              ├─ /{lang}/projects              ──▶ projects/page.tsx (Category-filterable portfolio grid)
                              ├─ /{lang}/projects/[slug]       ──▶ Soft nav via <Link> ──▶ @modal/(.)projects/[slug]/page.tsx
                              │                                └─ Direct load / refresh ──▶ projects/[slug]/page.tsx (SSR HTML, dynamicParams = false)
                              ├─ /{lang}/cv                    ──▶ cv/page.tsx (Print-ready A4 resume + optional PDF download)
                              ├─ /{lang}/lab                   ──▶ lab/page.tsx (KaTeX formulas + Signal Sandbox)
                              ├─ /{lang}/contact               ──▶ contact/page.tsx (Direct channels + validated contact form)
                              ├─ /{lang}/opengraph-image       ──▶ opengraph-image.tsx (Dynamic PNG social card)
                              ├─ /{lang}/projects/[slug]/opengraph-image ──▶ Project OG PNG
                              └─ Unmatched paths               ──▶ [...catchAll]/page.tsx ──▶ notFound() (HTTP 404)

Top-level Metadata & API Endpoints (bypassed by proxy.ts):
  ├─ POST /api/contact     ──▶ app/api/contact/route.ts
  ├─ /sitemap.xml          ──▶ app/sitemap.ts
  ├─ /robots.txt           ──▶ app/robots.ts
  ├─ /manifest.webmanifest ──▶ app/manifest.ts
  └─ /icon.png, /apple-icon.png
```

## Server vs. Client Component Architecture

Every `layout.tsx` and `page.tsx` in the repository is a **Server Component** (zero `'use client'` directives at route entry points), and `'use client'` is isolated to the smallest interactive leaf components:

- **Why keep layouts and pages on the Server:**
  - Data loading (`content/**`, `i18n/get-dictionary.ts`, `fs.existsSync` checks for optional CV PDFs/covers), SEO metadata (`generateMetadata`, JSON-LD structured data), KaTeX LaTeX rendering (`katex.renderToString`), and static SVG schematics (`ProjectSchematic`) execute only on the server, avoiding unnecessary dictionary/data serialization and keeping client JavaScript small.
  - All `layout.tsx`, `page.tsx`, `generateMetadata`, and `opengraph-image.tsx` entry points `await params` directly so server HTML (`View Source`) contains full semantic content rather than client loading shells.
- **How interactive client boundaries are split (`'use client'` leaves):**
  - **Projects Filtering (`app/[lang]/projects/page.tsx` → `ProjectsBrowser`):** Project cards (`ProjectGridCard`, `ProjectCover`, `ProjectSchematic`) are rendered as Server Components and passed into `'use client'` `ProjectsBrowser` as pre-rendered `ReactNode` slots (`items`). `ProjectsBrowser` only handles `useSearchParams`, `useRouter`, and `useTransition` for URL-synced category filters inside `<Suspense>`.
  - **Footer (`SiteFooter` → `FooterCopyEmailButton`):** Navigation links, bio, copyright, and GitHub/LinkedIn/Facebook anchor links stay on the Server in `SiteFooter`; only the clipboard copy email button (`useState` + timeout cleanup) lives in `'use client'` `components/footer-connect-icons.tsx`.
  - **Header & Navigation (`SiteHeader` → `HeaderNav`, `MobileNav`, `CommandPalette`, `ScrollProgressBar`):** `SiteHeader` builds the localized search index (`buildSearchIndex`) on the Server, while active-link detection (`usePathname`), mobile drawer focus trapping, scroll progress tracking, and the `Cmd/Ctrl + K` dialog (`next/dynamic` with `{ ssr: false }`) run in isolated client leaves.
  - **Simulations, Forms & Theme (`PhysicsCanvas`, `SignalSandboxDynamic`, `ContactForm`, `ProjectModal`, `ThemeProvider`, `ThemeToggle`, `LanguageSwitcher`, `CopyEmailButton`, `PrintResumeButton`, `BackToTopButton`):** Isolated solely because they require `<canvas>` / `requestAnimationFrame` loops, React reducer/form state, browser APIs (`window.print`, `window.scrollTo`, `navigator.clipboard`), Radix Dialog routing (`router.back()`), or `next-themes` hydration-safe context (`suppressHydrationWarning` on `<html>`).

## Routes & Data Flow

- **Locale routing (`proxy.ts`, `i18n/`):** Requests without a `/vi` or `/en` prefix are redirected in `proxy.ts` based on the `NEXT_LOCALE` cookie and `Accept-Language` header, defaulting to `vi`. Both locales are statically generated via `generateStaticParams`.
- **Home (`/[lang]`):** Interactive Canvas physics demo (`PhysicsCanvas`), featured projects, and GitHub repositories fetched with standard Next.js Data Cache revalidation (`fetch(..., { next: { revalidate: 3600, tags } })` in `lib/github.ts`) inside a `<Suspense>` boundary.
- **Projects (`/[lang]/projects`, `/[lang]/projects/[slug]`):** Category-filterable case studies (`?c=` / `?tag=`) with `@modal` intercepting routes (`(.)projects/[slug]`) so project cards open in a Radix modal on soft navigation and render full SSR HTML on direct hits or refreshes (`export const dynamicParams = false` + `proxy.ts` `404` enforcement for invalid slugs).
- **About & CV (`/[lang]/about`, `/[lang]/cv`):** Academic background, skills, unified timeline, and a print-ready A4 CV (`buildCv`) with optional static PDF downloads served from `public/cv/`.
- **Signal Lab (`/[lang]/lab`):** Client-side Canvas sandbox (`ssr: false` via `SignalSandboxDynamic`) demonstrating Nyquist sampling and exponential moving average (EMA) filtering, paired with server-rendered KaTeX formulas.
- **Contact (`/[lang]/contact`):** Client-validated form submitting JSON to `POST /api/contact` (`app/api/contact/route.ts`) with honeypot filtering and Resend delivery (`app/actions/contact.ts` and `lib/contact.ts` also provide Server Action Zod validation, `after()` background scheduling, and webhook/Resend helpers).

## Project Structure

```text
├── app/
│   ├── [lang]/             # Localized App Router routes, @modal intercepting routes, OG images
│   ├── actions/            # Server Actions (contact form submission)
│   ├── api/contact/        # POST /api/contact route handler (Resend)
│   ├── fonts/              # Local .ttf font weights (Be Vietnam Pro, JetBrains Mono)
│   ├── globals.css         # Theme palette tokens and Tailwind v4 @theme config
│   └── manifest.ts / robots.ts / sitemap.ts
├── components/             # UI primitives (shadcn/ui Radix), header, footer, command palette, canvas
├── content/                # Typed profile, CV builder, feature flags, and project case studies
├── hooks/                  # Client hooks (keyboard hotkeys)
├── i18n/                   # Locale config, VI/EN JSON dictionaries, lookup helpers
├── lib/                    # GitHub fetch revalidation, search index, SEO metadata, site config
├── public/                 # Static icons, portrait, project images, optional cv/*.pdf
├── scripts/                # i18n/content checks and Playwright CV PDF export
├── AGENTS.md               # Repository rules for AI coding agents (App Router enforcement)
├── AI_LOG.md               # Engineering log of AI-assisted changes and audits
├── next.config.ts          # Next.js flags, image formats, and security/cache headers
└── proxy.ts                # Locale detection, redirect, and invalid slug 404 proxy
```

## Getting Started

Requires **Node.js 24** (matching CI).

```bash
git clone https://github.com/LinhHoang28/portfolio-next.git
cd portfolio-next
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000` (redirects to `/vi` or `/en`).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Serve production build locally |
| `npm run lint` | Run ESLint |
| `npm run i18n:check` | Verify key parity between `vi.json` and `en.json` |
| `npm run content:check` | Report `null` fields and `TODO(...)` markers (`STRICT_CONTENT=1` exits non-zero on issues) |
| `npm run cv:pdf` | Export `public/cv/LinhHoang_CV_{EN,VI}.pdf` via Playwright against a running server (`BASE_URL`, default `http://localhost:3000`) |
| `npx next typegen && npx tsc --noEmit` | Generate Next.js route types and run TypeScript typecheck |

## Environment Variables

Copy `.env.example` to `.env.local` for local development:

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | No | Canonical base URL for metadata, sitemaps, OG images, and CV links (falls back to `VERCEL_PROJECT_PRODUCTION_URL`, then `https://linhhoang28.vercel.app`) |
| `GITHUB_TOKEN` | No | GitHub PAT to increase API rate limits when fetching public repositories |
| `RESEND_API_KEY` | For contact form | Resend API key used by `POST /api/contact` and `lib/contact.ts` |
| `CONTACT_TO_EMAIL` | For contact form | Recipient email address (`CONTACT_TO` is also accepted) |
| `CONTACT_FROM` | No | Sender address for Resend (defaults to `onboarding@resend.dev`; `CONTACT_FROM_EMAIL` is also accepted) |
| `CONTACT_WEBHOOK_URL` | No | Optional Discord/Slack/custom webhook URL used by `lib/contact.ts` |

## Content Model & Feature Flags

Portfolio data is authored in typed TypeScript modules under `content/`:

- **Visibility rules (`content/types.ts`, `content/projects/index.ts`):**
  - `null` marks missing data — hidden in the UI and flagged by `npm run content:check`.
  - `undefined` omits optional fields cleanly without warnings.
  - Strings containing `TODO(...)` remain visible in development, while projects with `TODO(...)` in `title`, `tagline`, or `bullets` are filtered out when `NODE_ENV === 'production'`.
- **Feature flags (`content/site.ts`):**
  - `contact`, `lab`, and `github` are enabled (`true`); setting a route flag to `false` returns `404` and omits links from navigation, the command palette, and `sitemap.xml`.
  - `pointCloud`, `notes`, `testimonials`, and `analytics` are currently `false` pending real content.

## CI

GitHub Actions (`.github/workflows/ci.yml`) runs on every push and pull request to `main` and `master` on Node 24:

1. `npm run i18n:check`
2. `npm run content:check`
3. `npm run lint`
4. `npx next typegen && npx tsc --noEmit`
5. `npm run build`
