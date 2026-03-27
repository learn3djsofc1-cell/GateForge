# Project Overview

GateForge: Spending guardrails for autonomous AI agents built on the Machine Payments Protocol. Landing page + web application for managing agent budgets, launching sessions, managing Solana wallets (Phantom-compatible), and monitoring relay nodes.

## Architecture

- **Frontend**: React 19, TypeScript, Vite 6
- **Backend**: Express.js server (serves Vite in dev, static files in prod)
- **Database**: PostgreSQL (Replit built-in)
- **Blockchain**: Solana via @solana/web3.js + bs58 (client-side Ed25519 keypair generation, Phantom-compatible)
- **Routing**: React Router DOM v7 (client-side SPA)
- **Styling**: Tailwind CSS v4 (via @tailwindcss/vite plugin), tailwind-merge
- **Animation**: Framer Motion (motion)
- **Icons**: Lucide React
- **Font**: Chakra Petch (Google Fonts)
- **Theme**: Landing page + docs use white (#FFFFFF) background with dark text (gray-900), gray-50 surfaces, gray-200 borders, #FF5550 primary accent. App dashboard (/app) retains dark theme.
- **Chain Logos**: `public/tempo-logo.png` (dark/black version for light backgrounds, combomark-bright), `public/solana-logo.png` (transparent backgrounds)
- **Stats**: Hero shows Active Agents=10, Settlements=1,000, Volume=$500. CaseStudy/Cytopathology sections use FluctuatingCounter tickers for Settlements (1,000-5,000) and Volume ($500-$2,500)

## Project Structure

### Server (`server/`)
- `server/index.ts` - Express server with Vite middleware (dev) or static serving (prod)
  - `POST /api/wallet` - Create wallet record (stores public key only)
  - `GET /api/wallet/:sessionId` - Fetch wallet by session ID
  - `DELETE /api/wallet/:sessionId` - Delete wallet record
  - `GET /api/search?q=` - Search dApps/protocols via server-side search API
  - `POST /api/sessions` - Create session
  - `GET /api/sessions?browserSessionId=` - List sessions for browser session
  - `GET /api/sessions/:id` - Fetch single session by ID
  - `PATCH /api/sessions/:id` - Update session status (active/ended/error)

### Landing Page (`/`)
- `src/App.tsx` - Root component with route definitions
- `src/main.tsx` - Entry point with BrowserRouter
- `src/components/` - Landing page sections
  - `Hero.tsx`, `Navbar.tsx`, `Footer.tsx`
  - `PrecisionSection.tsx` - Per-Agent Budgets feature
  - `CytopathologySection.tsx` - Auto-Stop & Audit Trail features
  - `ComparisonSection.tsx` - Without/With GateForge comparison
  - `InfrastructureSection.tsx` - Architecture SVG diagram
  - `UseCasesSection.tsx` - Use cases (DeFi Agents, AI Assistants, etc.)
  - `HowItWorksSection.tsx` - 5-step MPP payment flow
  - `FAQSection.tsx` - FAQ accordion
  - `CTASection.tsx` - Call-to-action
  - `SupportedChainsSection.tsx` - Tempo + Solana chain support
  - `CaseStudySection.tsx` - Problem statement section

### Documentation (`/docs`)
- `src/pages/Documentation.tsx` - Technical documentation with sticky sidebar TOC covering overview, architecture, per-agent budgets, auto-stop, audit trail, fee sponsorship, payment flow (MPP), and API reference

### Web App (`/app`)
- `src/app/AppLayout.tsx` - Layout shell with top bar + bottom nav
- `src/app/BottomNav.tsx` - Bottom navigation bar (both mobile and desktop)
- `src/app/TopBar.tsx` - Top header bar with status indicators
- `src/app/pages/` - App pages:
  - `Dashboard.tsx` (`/app`) - Overview with live stats, quick actions, recent activity, network status
  - `LaunchSession.tsx` (`/app/launch`) - Search/paste dApp URL, configure privacy, launch session
  - `ActiveSession.tsx` (`/app/session/:id`) - Session control panel
  - `Wallet.tsx` (`/app/wallet`) - Solana wallet creation and management (Phantom-importable)
  - `Relayers.tsx` (`/app/relayers`) - Relay node discovery
  - `Sessions.tsx` (`/app/sessions`) - Session history with active/past sections
  - `Settings.tsx` (`/app/settings`) - App preferences and privacy settings
- `src/app/components/` - Reusable UI components:
  - `Card.tsx`, `Button.tsx`, `Badge.tsx`, `EmptyState.tsx`
  - `Toggle.tsx`, `Input.tsx`, `StatCard.tsx`

### Shared Libraries (`src/lib/`)
- `src/lib/solana.ts` - Solana wallet generation via @solana/web3.js
- `src/lib/api.ts` - API client for wallet CRUD + session CRUD + search
- `src/lib/session.ts` - Browser session ID management (localStorage)
- `src/lib/relayers.ts` - Mock relayer node data (8 nodes across global regions)

### Assets
- `src/assets/logo.png` - GateForge logo (imported in components)
- `public/favicon.png` - Favicon
- `public/og-image.png` - Open Graph social sharing image

### Production Build & Deployment
- `npm run build` -> Vite builds frontend to `dist/`, then esbuild bundles `server/index.ts` to `dist/index.cjs`
- Deployment runs `node ./dist/index.cjs` which serves the built frontend + API endpoints
- `public/robots.txt` - Search engine crawl directives
- `public/sitemap.xml` - XML sitemap for https://gateforge.xyz

### SEO (index.html)
- Canonical URL: https://gateforge.xyz/
- Open Graph + Twitter Card meta tags with OG image
- JSON-LD structured data (WebApplication + Organization schemas)
- PWA meta tags (theme-color, apple-mobile-web-app)
- Twitter handle: @GateForge_xyz

## Database Schema

### wallets
- `id` SERIAL PRIMARY KEY
- `session_id` VARCHAR(64) UNIQUE NOT NULL (browser session identifier)
- `public_key` VARCHAR(64) NOT NULL (Solana wallet address, Base58)
- `created_at` TIMESTAMP DEFAULT NOW()

Note: Private keys are generated client-side and never stored server-side.

### stealth_sessions
- `id` VARCHAR(36) PRIMARY KEY (UUID generated server-side)
- `browser_session_id` VARCHAR(64) NOT NULL (links to browser session)
- `target_url` TEXT NOT NULL (target dApp URL)
- `target_title` TEXT (display title for the target)
- `status` VARCHAR(16) NOT NULL DEFAULT 'active' (active/ended/error)
- `fingerprint_randomization` BOOLEAN NOT NULL DEFAULT true
- `ip_cloaking` BOOLEAN NOT NULL DEFAULT true
- `relayer` VARCHAR(64) DEFAULT 'auto'
- `started_at` TIMESTAMP DEFAULT NOW()
- `ended_at` TIMESTAMP (set when session is ended)

## Development

- Run: `npm run dev` (starts Express + Vite on port 5000)
- Build: `npm run build` (Vite build to `dist/`)
- Lint: `npm run lint`

## Environment Variables

- `DATABASE_URL` - PostgreSQL connection string (auto-set by Replit)
- `SERP_API_KEY` - Search API key for dApp discovery (server-side only, never exposed to client)

## Deployment

Backend server deployment. Build command: `npm run build`, run command: `npm run start`.
