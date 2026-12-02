# Threatory

Threatory is a deterministic web security and privacy analysis platform that provides transparent, evidence-backed security assessments in one unified application. Built for everyday web users, developers, students, and website operators, Threatory replaces opaque verdicts and noisy dumps with explainable findings, non-colour-only outcomes, actionable recommendations, and explicit scan limitations.

---

## Table of Contents

- [1. Project Overview](#1-project-overview)
- [2. Screenshots](#2-screenshots)
- [3. Features](#3-features)
- [4. Technology Stack](#4-technology-stack)
- [5. Prerequisites](#5-prerequisites)
- [6. Repository Structure](#6-repository-structure)
- [7. Installation](#7-installation)
- [8. Local MongoDB Setup](#8-local-mongodb-setup)
- [9. Environment Configuration](#9-environment-configuration)
- [10. Running Locally & Testing](#10-running-locally--testing)
- [11. API Routes](#11-api-routes)
- [12. Analyzer Limitations & Safety Invariants](#12-analyzer-limitations--safety-invariants)
- [13. Report Ownership and Retention](#13-report-ownership-and-retention)
- [14. Deployment Architecture](#14-deployment-architecture)
- [15. Troubleshooting](#15-troubleshooting)

---

## 1. Project Overview

Digital exposure across everyday browsing and open-source publishing generally falls into three categories:

1. **Phishing Links:** Lookalike URLs, IP hosts, deceptive subdomains, open redirects, and known feed matches.
2. **Pre-Push Privacy & Secret Leaks:** Reused developer handles, personal contact details, API keys, tokens, or payment numbers inside public `README.md` files, docs, or snippets.
3. **Insecure Website Configuration:** Missing HTTPS enforcement, weak security headers, unsafe cookie flags, or missing SPF/DMARC/CAA email authentication records.

Threatory provides three deterministic, rule-based analyzers in one account-scoped workspace. Every assessment produces a structured report with:

- Uppercase rule codes (e.g. `URL_IP_HOST`, `PRIV_EMAIL_FOUND`, `SITE_HSTS`).
- Masked, concrete evidence without storing sensitive values verbatim.
- Plain-language explanations and concrete remediation steps.
- Explicit disclosures of what could not be checked (`not_assessed`, never defaulting to `pass`).
- Authenticated user ownership and automatic MongoDB TTL expiration.

---

## 2. Screenshots

### Landing & Dual-Theme Platform Dashboard

Threatory pairs a dark-first public showcase with an interactive **Dark / Light** workspace theme powered by unified translucent glass panels across every route.

|                      Public Showcase (`/`)                      |
| :-------------------------------------------------------------: |
| ![Threatory Landing Page](.github/screenshots/landing-dark.png) |

|              Dashboard — Dark Theme (`/dashboard`)              |              Dashboard — Light Theme (`/dashboard`)               |
| :-------------------------------------------------------------: | :---------------------------------------------------------------: |
| ![Dashboard Dark Theme](.github/screenshots/dashboard-dark.png) | ![Dashboard Light Theme](.github/screenshots/dashboard-light.png) |

### Security & Privacy Analyzers

|               URL Analyzer (`/url-analyzer`)               |               Privacy Exposure Analyzer (`/privacy-analyzer`)               |
| :--------------------------------------------------------: | :-------------------------------------------------------------------------: |
| ![URL Analyzer](.github/screenshots/url-analyzer-dark.png) | ![Privacy Exposure Analyzer](.github/screenshots/privacy-analyzer-dark.png) |

|               Website Security Auditor (`/website-auditor`)                |               Help and Limits (`/help`)                |
| :------------------------------------------------------------------------: | :----------------------------------------------------: |
| ![Website Security Auditor](.github/screenshots/website-auditor-light.png) | ![Help and Limits](.github/screenshots/help-light.png) |

### Saved Scan History & Interactive Reports

|                 Scan History (`/history`)                  |          Saved URL Report (`/reports/:scanId`)           |
| :--------------------------------------------------------: | :------------------------------------------------------: |
| ![Scan History](.github/screenshots/scan-history-dark.png) | ![Saved URL Report](.github/screenshots/report-dark.png) |

---

## 3. Features

- **Custom Landing & Authentication Pages (`/`, `/signin`, `/signup`):** Dark-locked landing showcase and dedicated auth experience backed by Argon2id password hashing and 14-day `HttpOnly`, `SameSite=Lax` session cookies (`sid`).
- **Unified Dual-Theme UI (`Dark` / `Light`):** Persisted client theme switching (`threatory-theme`) with an inline `<head>` initializer (`themeInit`) to prevent flash-of-unstyled-content, uniform `87%`-opaque `backdrop-filter: blur(16px)` panels (`.thr-surface` / `.url-panel`) over theme-aware backdrops across every route, and responsive collapsible navigation in `AppShell`.
- **URL Analyzer (`/url-analyzer`):** Inspects links purely as text strings to catch IP hosts, Tranco Top 10k typosquatting lookalikes, homoglyphs, spoofed brand subdomains, URL shorteners, suspicious parameters, and threat feed matches. Includes one-click golden sample inputs (`U1`–`U3`), a `0–100` segmented score gauge, and never connects to target URLs.
- **Privacy Exposure Analyzer (`/privacy-analyzer`):** Pre-push checker for GitHub and linked developer handles (`GitHub`, `X / Twitter`, `Reddit`, up to 10 entries) alongside pasted `README.md`, setup documentation, or code snippets (up to 10,000 characters). Flags handle correlation, GitHub profile URL mismatches, emails, phone numbers, API tokens/secrets, and Luhn-valid card numbers with explicit consent (`consent: true`) and strict zero-raw-storage masking.
- **Website Security Auditor (`/website-auditor`):** Non-invasively audits user-authorized domains across Connection & TLS, HTTP security headers, cookie flags, and DNS records (SPF, DMARC, CAA) within a 25-second budget, guarded by DNS-pinned RFC-compliant SSRF protection and a 3-hop redirect ceiling.
- **Platform Dashboard (`/dashboard`):** Atomic MongoDB `$facet` metrics rendered cleanly in equal-height frosted cards — summary counters, Risk Level donut chart, Scans by module breakdown, quick-launch scan links, New Scan modal, Recent scans list, WAAPI entrance choreography (respecting `prefers-reduced-motion`), and a guided empty state on first use.
- **Scan History (`/history`):** Full-viewport table featuring URL-synchronized module/status tabs with live counts, client-side target search and risk-level filtering, pagination (`8` rows per page in UI, up to `50` per API request), and non-clickable plain-text targets.
- **Saved Reports & Export (`/reports/:scanId`):** Sticky split layout with score visualization, collapsible passed-check groups (`Show N more passed checks`), partial-scan warning banners (`PartialBanner`), explicit limitations (`LimitationsPanel`), Copy ID / Markdown / JSON actions, print-optimized `@media print` styling, and confirmation-gated deletion.
- **Help and Limits (`/help`):** Single-screen reference comparing each analyzer's `DOES` / `DOES NOT` scope, non-colour-only outcome badges, input limits, and 7-day / 30-day data retention timelines.

---

## 4. Technology Stack

### Frontend

- **Framework:** [Next.js](https://nextjs.org/) 15 (App Router, `next.config.ts` `beforeFiles` & `/api/*` proxy rewrites)
- **UI & Components:** React 19, [Tailwind CSS](https://tailwindcss.com/) v3, [Radix UI Dialog](https://www.radix-ui.com/), [Lucide React](https://lucide.dev/) icons, custom Threatory primitives (`Card`, `Alert`, `Sheet`)
- **State & Data Fetching:** [TanStack Query](https://tanstack.com/query) v5
- **Form Management & Validation:** React Hook Form + `@hookform/resolvers` + Zod v3
- **Data Visualization:** [Recharts](https://recharts.org/) v3 (paired with accessible screen-reader data tables)

### Backend

- **Runtime & Framework:** Node.js 22 LTS, [Express](https://expressjs.com/) 4 (strict TypeScript)
- **Database & ODM:** MongoDB 7.0, [Mongoose](https://mongoosejs.com/) 8
- **Authentication & Security:** `@node-rs/argon2`, `cookie-parser`, Helmet 8, CORS, `express-rate-limit`, Pino & `pino-http` logging with sensitive-field redaction
- **Analysis Engines:** `tldts`, `fastest-levenshtein`, `validator`, `libphonenumber-js`, `ipaddr.js`, `undici` v8, `p-limit`, `set-cookie-parser`, `node-cron`, Zod v3

### Shared Contracts (`@threatory/contracts`)

- Monorepo workspace sharing Zod schemas (`Report`, `Finding`, `HistoryPage`, `DashboardSummary`, `ApiSuccess`, `ApiError`), TypeScript types, and contract fixtures across frontend and backend.

### Testing & Tooling

- **Unit & Integration:** [Vitest](https://vitest.dev/), Supertest, React Testing Library, `mongodb-memory-server`
- **Accessibility:** `vitest-axe` (automated WCAG 2.1 AA audits across dark and light themes)
- **End-to-End:** [Playwright](https://playwright.dev/) (6 spec files, 34 browser journeys covering auth, analyzers, isolation, and UI state)
- **Code Quality & Security:** ESLint 9 (`typescript-eslint`), Prettier, Gitleaks

---

## 5. Prerequisites

- **Node.js:** Node.js 22 LTS (`.nvmrc`)
- **npm:** npm >= 10
- **Git:** Version control
- **Docker & Docker Compose:** Optional for local MongoDB container (or a local `mongod` binary)

---

## 6. Repository Structure

```
Threatory/
├── packages/contracts/          # Shared Zod schemas, TypeScript types, and contract fixtures
│   ├── src/                     # Report, Finding, HistoryPage, DashboardSummary, API envelopes
│   └── fixtures/                # Verified sample report payloads & golden-inputs.json
├── backend/                     # Express 4 TypeScript API service
│   ├── src/
│   │   ├── config/              # Zod environment schema, Mongoose connection
│   │   ├── middleware/          # Helmet, CORS, Rate Limit, Auth Session, Pino Logger, Errors
│   │   ├── models/              # User, Session, Scan, and Feed Mongoose models with TTL indexes
│   │   ├── modules/
│   │   │   ├── url/             # URL normaliser, 16 detection rules, scoring engine
│   │   │   ├── privacy/         # Sensitive value masking, 9 exposure rules, consent guard
│   │   │   ├── website/         # SSRF guard, TLS/header/cookie/DNS checkers
│   │   │   └── feeds/           # Phishing & malware feed synchronizer
│   │   ├── repositories/        # Scan queries, owner scoping, atomic $facet dashboard summary
│   │   ├── routes/              # Auth, Health, Scans, and Dashboard API routers
│   │   └── server.ts            # API server entrypoint with graceful shutdown
│   ├── data/                    # Tranco Top 10k domains & URL shortener reference data
│   ├── tests/                   # 24 Vitest suites (272 tests)
│   └── Dockerfile               # Backend production Dockerfile
├── frontend/                    # Next.js 15 App Router web application
│   ├── public/                  # Static landing/signin/signup HTML & theme backdrop images
│   ├── src/
│   │   ├── app/                 # Routes (/dashboard, /url-analyzer, /privacy-analyzer, /website-auditor, /history, /reports/[scanId], /help)
│   │   ├── components/          # AppShell, shared report views, theme toggle, UI primitives
│   │   ├── features/            # Auth, Dashboard, History, Landing, Privacy, URL, Website modules
│   │   ├── hooks/               # Report query & API health hooks
│   │   └── lib/                 # Typed API client, theme persistence, utilities
│   └── tests/                   # 20 Vitest suites (145 tests, 0 axe violations)
├── e2e/                         # Playwright E2E test project (6 spec files, 34 tests)
├── .github/
│   ├── screenshots/             # Documentation UI screenshots
│   └── workflows/               # GitHub Actions CI verification workflow
├── docker-compose.yml           # Local MongoDB 7.0 container setup
├── Dockerfile                   # Root multi-stage Docker build for Render deployment
├── render.yaml                  # Render Infrastructure-as-Code Blueprint
├── playwright.config.ts         # Root Playwright configuration (backend :4001 + frontend :3000)
└── package.json                 # npm workspaces manifest
```

---

## 7. Installation

Clone the repository and install all workspace dependencies:

```bash
git clone https://github.com/upendra-devhub/Threatory.git
cd Threatory
npm ci
```

The root `postinstall` script builds `@threatory/contracts` into `packages/contracts/dist` automatically so `backend` and `frontend` can import shared types and schemas immediately.

---

## 8. Local MongoDB Setup

Threatory requires MongoDB for user accounts, sessions, report persistence, and dashboard aggregations.

### Option A: Docker Compose (Recommended)

```bash
docker compose up -d
```

Starts a MongoDB 7.0 container on `127.0.0.1:27017` backed by a persistent `mongodb_data` volume.

To stop the container:

```bash
docker compose down
```

### Option B: Local MongoDB Binary

Ensure `mongod` is running locally on `127.0.0.1:27017`.

---

## 9. Environment Configuration

Configuration is isolated between backend and frontend environments.

### Backend (`backend/.env`)

Copy `backend/.env.example` to `backend/.env`:

```ini
PORT=4000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/threatory
FRONTEND_ORIGIN=http://localhost:3000
COOKIE_SECRET=replace_with_a_secure_cookie_secret_at_least_32_chars
FEEDS_SYNC_ENABLED=false
TRUST_PROXY=false

# Development only (STRICTLY PROHIBITED when NODE_ENV=production):
DEV_OWNER_ID=dev-owner-local-test
```

### Frontend (`frontend/.env.local`)

Copy `frontend/.env.example` to `frontend/.env.local`:

```ini
# Backend API origin used by Next.js rewrites (/api/:path* -> API_ORIGIN/api/:path*)
API_ORIGIN=http://localhost:4000
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

> **Security Invariant:** `.env` and `.env.*` files are excluded in `.gitignore` and never committed. Production secrets are supplied through deployment platform secret managers.

---

## 10. Running Locally & Testing

### Start Backend Service (Port 4000)

```bash
npm run build -w backend
npm start -w backend
```

### Start Frontend Application (Port 3000)

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

### Verification & Utility Commands

```bash
# Full CI verification pipeline (contracts build, lint, typecheck, all unit tests, and production builds)
npm run verify

# End-to-end Playwright suite (starts isolated test backend on :4001 and Next dev on :3000)
npx playwright test

# Workspace lint, typecheck, formatting, and unit tests
npm run lint
npm run typecheck
npm test
npm run format:check

# Backend data utilities
npm run seed -w backend          # Seed fixture scans into local MongoDB
npm run feeds:sync -w backend    # Sync configured phishing/malware threat feeds
npm run data:tranco -w backend   # Refresh Tranco Top 10k domain list
```

---

## 11. API Routes

All API endpoints return uniform JSON envelopes:

- **Success:** `{ success: true, data: T }`
- **Error:** `{ success: false, error: { code: string, message: string, fields?: Array<{ path, message }> } }`

### Authentication Endpoints

| Endpoint            | Method   | Purpose                                        | Request Body                          |
| ------------------- | -------- | ---------------------------------------------- | ------------------------------------- |
| `/api/auth/signup`  | `POST`   | Register a new account and set session cookie  | `{ email: string, password: string }` |
| `/api/auth/signin`  | `POST`   | Sign in with email and password                | `{ email: string, password: string }` |
| `/api/auth/signout` | `POST`   | Revoke session and clear `sid` cookie          | None                                  |
| `/api/auth/me`      | `GET`    | Return current authenticated user              | None (requires session)               |
| `/api/auth/me`      | `DELETE` | Delete account, active sessions, and all scans | None (requires session)               |

### Analyzer, History & Dashboard Endpoints

| Endpoint                 | Method   | Purpose                                         | Request Body / Query                                                                                             |
| ------------------------ | -------- | ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `/api/health`            | `GET`    | Service health probe                            | None (`{ status: "ok", timestamp }`)                                                                             |
| `/api/scans/url`         | `POST`   | Inspect URL structure offline                   | `{ url: string }` (1–2048 chars, requires auth)                                                                  |
| `/api/scans/privacy`     | `POST`   | Analyze submitted handles & README/snippet text | `{ profiles: Array<{ platform, username, url? }>, displayName?, submittedText?, consent: true }` (requires auth) |
| `/api/scans/website`     | `POST`   | Audit authorized public website config          | `{ url: string, authorised: true }` (requires auth)                                                              |
| `/api/scans`             | `GET`    | Paginated owner scan history                    | Query: `module`, `status`, `from`, `to`, `page`, `limit` (max 50, requires auth)                                 |
| `/api/scans/:scanId`     | `GET`    | Retrieve single saved report                    | Path: `scanId` UUID (requires auth)                                                                              |
| `/api/scans/:scanId`     | `DELETE` | Permanently delete saved report                 | Path: `scanId` UUID (requires auth)                                                                              |
| `/api/dashboard/summary` | `GET`    | Atomic `$facet` summary counts & recent items   | None (requires auth)                                                                                             |

---

## 12. Analyzer Limitations & Safety Invariants

1. **URL Analyzer:**
   - Evaluates submitted strings strictly offline.
   - Makes **zero outbound requests**: no DNS resolution, no HTTP requests, and no script execution.
   - Numerical scores (`0–100`) reflect matched rule weights rather than threat probabilities.
   - Submitted targets are always rendered as plain text, never clickable anchors.
2. **Privacy Exposure Analyzer:**
   - Analyzes only explicitly submitted handles and pasted text/READMEs.
   - Requires explicit consent (`consent: true`).
   - Never crawls GitHub repositories, fetches social profiles, or queries breach databases.
   - Strict zero-raw-storage policy: raw text, unmasked secrets, tokens, emails, phone numbers, and card numbers are never stored or echoed back verbatim.
3. **Website Security Auditor:**
   - Requires explicit authorization (`authorised: true`).
   - Enforces DNS-pinned RFC-compliant SSRF blocking against private IPs, loopbacks, link-local metadata (`169.254.169.254`), and nonstandard ports (`422 TARGET_BLOCKED`).
   - Sends only non-intrusive requests within a 25-second budget without saving raw bodies or cookie values.
   - Timed-out or unreachable checks are recorded as `not_assessed`, never `pass`.

---

## 13. Report Ownership and Retention

- **Authenticated User Ownership:** Reports belong strictly to authenticated accounts. Passwords are hashed with Argon2id and sessions use cryptographically random tokens stored as SHA-256 hashes behind a 14-day `HttpOnly`, `SameSite=Lax` `sid` cookie.
- **Owner Scoping:** All queries, aggregations, and deletions filter by authenticated `ownerId`. Accessing another user's report returns `404 NOT_FOUND` to avoid ID enumeration.
- **Automated Retention (MongoDB TTL Indexes):**
  - **User sessions:** Expire after **14 days**.
  - **Privacy reports:** Expire after **7 days** (`createdAt + 7d`).
  - **URL & Website reports:** Expire after **30 days** (`createdAt + 30d`).
- **Deletion:** Users can delete individual scans from any report page or history row, or cascade-delete their entire account via `DELETE /api/auth/me`.

---

## 14. Deployment Architecture

```
[ Browser ]
     │  HTTPS (First-party /api requests & cookies)
     ▼
[ Next.js Frontend (Vercel / Netlify) ]
     │  Server-side rewrite (/api/:path* -> API_ORIGIN/api/:path*)
     ▼
[ Express Backend (Render / Docker Host) ]  <── Non-root `node` user, Port 4000 / 10000
     │  TLS (Mongoose)
     ▼
[ MongoDB Atlas ]  <── TTL Indexes, Encrypted at Rest
```

- **Root & Backend Dockerfiles:** `Dockerfile` (root) and `backend/Dockerfile` run multi-stage `node:22-alpine` builds from the monorepo context, compile `@threatory/contracts` and `backend`, prune dev dependencies, execute as user `node`, and expose a `/api/health` check.
- **Infrastructure Blueprint:** `render.yaml` defines one-click Render Docker deployment.
- **Frontend Proxy:** `frontend/next.config.ts` rewrites `/api/:path*` to `API_ORIGIN` so browser sessions remain first-party.

---

## 15. Troubleshooting

| Symptom                                      | Cause                                | Resolution                                                                                                                       |
| -------------------------------------------- | ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| `Failed to connect to MongoDB`               | MongoDB is stopped or URI is invalid | Run `docker compose up -d` or check `MONGODB_URI` in `backend/.env`.                                                             |
| `DEV_OWNER_ID must not be set in production` | Production startup guard triggered   | Unset `DEV_OWNER_ID` when `NODE_ENV=production`.                                                                                 |
| `CORS error on API requests`                 | Origin mismatch between apps         | Set `FRONTEND_ORIGIN` (no trailing slash needed, stripped automatically) to match the frontend origin.                           |
| `429 RATE_LIMITED`                           | Rate limit threshold exceeded        | Wait 60 seconds before retrying, or set `DISABLE_RATE_LIMIT=true` in test environments.                                          |
| `Request payload exceeds 20 kb limit`        | Input size exceeds API cap           | Keep pasted README/snippet text <= 10,000 characters and handles array <= 10 entries.                                            |
| `Report not found (404)`                     | Report expired or wrong account      | Privacy reports expire after 7 days and URL/Website reports after 30 days, or check that you are signed into the owning account. |

---

## License

ISC License. Built for defensive security analysis, privacy auditing, and educational evaluation.
