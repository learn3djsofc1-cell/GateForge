# Project Overview

GateForge: Spending guardrails for autonomous AI agents built on the Machine Payments Protocol. Landing page + web application (playground) for managing agent budgets, audit trails, auto-stop enforcement, and fee sponsorship across Tempo and Solana chains.

## Architecture

- **Frontend**: React 19, TypeScript, Vite 6
- **Backend**: Express.js server (serves Vite in dev, static files in prod)
- **Database**: PostgreSQL (Replit built-in)
- **Routing**: React Router DOM v7 (client-side SPA)
- **Styling**: Tailwind CSS v4 (via @tailwindcss/vite plugin), tailwind-merge
- **Animation**: Framer Motion (motion)
- **Icons**: Lucide React
- **Font**: Chakra Petch (Google Fonts)
- **Theme**: Unified light theme across landing page and playground. White (#FFFFFF) backgrounds, gray-50 surfaces, gray-200 borders, #FF5550 primary accent, gray-900 text.
- **Chain Logos**: `public/tempo-logo.png`, `public/solana-logo.png`

## Project Structure

### Server (`server/`)
- `server/index.ts` - Express server with Vite middleware (dev) or static serving (prod)
  - `POST /api/wallet` - Create wallet record
  - `GET /api/wallet/:sessionId` - Fetch wallet by session ID
  - `DELETE /api/wallet/:sessionId` - Delete wallet record
  - `GET /api/search?q=` - Search via SerpApi
  - `POST /api/sessions` - Create session
  - `GET /api/sessions?browserSessionId=` - List sessions
  - `GET /api/sessions/:id` - Fetch session
  - `PATCH /api/sessions/:id` - Update session status

### Landing Page (`/`)
- `src/App.tsx` - Root component with route definitions
- `src/main.tsx` - Entry point with BrowserRouter
- `src/components/` - Landing page sections
  - `Hero.tsx`, `Navbar.tsx`, `Footer.tsx`
  - `PrecisionSection.tsx` - Per-Agent Budgets feature
  - `CytopathologySection.tsx` - Auto-Stop & Audit Trail features
  - `ComparisonSection.tsx` - Without/With GateForge comparison
  - `InfrastructureSection.tsx` - Architecture SVG diagram
  - `UseCasesSection.tsx` - Use cases
  - `HowItWorksSection.tsx` - 5-step MPP payment flow
  - `FAQSection.tsx` - FAQ accordion
  - `CTASection.tsx` - Call-to-action
  - `SupportedChainsSection.tsx` - Tempo + Solana chain support
  - `CaseStudySection.tsx` - Problem statement section

### Documentation (`/docs`)
- `src/pages/Documentation.tsx` - Technical documentation

### Playground (`/app`)
- `src/app/AppLayout.tsx` - Layout shell with sidebar (desktop) + bottom nav (mobile) + top bar
- `src/app/Sidebar.tsx` - Collapsible sidebar navigation (desktop only, hidden on mobile)
- `src/app/TopBar.tsx` - Top header bar with chain status indicators (Tempo/Solana)
- `src/app/BottomNav.tsx` - Bottom navigation bar (mobile only, hidden on desktop)
- `src/app/MobileNav.tsx` - Slide-out mobile navigation drawer
- `src/app/pages/` - App pages:
  - `Dashboard.tsx` (`/app`) - Overview with stat cards (0 values), quick actions, empty recent activity, network status
  - `Agents.tsx` (`/app/agents`) - Agent list with search, empty state, Add Agent modal
  - `Transactions.tsx` (`/app/transactions`) - Audit trail table with filters (chain, status), search, export button
  - `Budgets.tsx` (`/app/budgets`) - Budget management with stats, empty state, Create Budget modal
  - `Settings.tsx` (`/app/settings`) - Default chain, guardrails (auto-stop, fee sponsorship), API proxy (coming soon), notifications, danger zone
- `src/app/components/` - Reusable UI components (light theme):
  - `Card.tsx` - Rounded card with optional glow/hover effects
  - `Button.tsx` - Primary/secondary/danger/ghost variants
  - `Badge.tsx` - Active/inactive/verified/warning/error status badges
  - `StatCard.tsx` - Metric display card with icon and trend
  - `EmptyState.tsx` - Empty state placeholder with CTA
  - `Input.tsx` - Styled text input with optional icon/label
  - `Toggle.tsx` - Switch component for boolean settings

### Shared Libraries (`src/lib/`)
- `src/lib/solana.ts` - Solana wallet generation
- `src/lib/api.ts` - API client
- `src/lib/session.ts` - Browser session ID management
- `src/lib/relayers.ts` - Relayer node data

### Assets
- `src/assets/logo.png` - GateForge logo
- `public/favicon.png` - Favicon
- `public/og-image.png` - Open Graph image

### Production Build & Deployment
- `npm run build` -> Vite builds frontend to `dist/`, esbuild bundles server to `dist/index.cjs`
- Deployment runs `node ./dist/index.cjs`
- `public/robots.txt`, `public/sitemap.xml`

### SEO (index.html)
- Canonical URL: https://gateforge.xyz/
- Open Graph + Twitter Card meta tags
- JSON-LD structured data
- Twitter handle: @GateForge_xyz

## Database Schema

### wallets
- `id` SERIAL PRIMARY KEY
- `session_id` VARCHAR(64) UNIQUE NOT NULL
- `public_key` VARCHAR(64) NOT NULL
- `created_at` TIMESTAMP DEFAULT NOW()

### stealth_sessions
- `id` VARCHAR(36) PRIMARY KEY
- `browser_session_id` VARCHAR(64) NOT NULL
- `target_url` TEXT NOT NULL
- `target_title` TEXT
- `status` VARCHAR(16) NOT NULL DEFAULT 'active'
- `fingerprint_randomization` BOOLEAN NOT NULL DEFAULT true
- `ip_cloaking` BOOLEAN NOT NULL DEFAULT true
- `relayer` VARCHAR(64) DEFAULT 'auto'
- `started_at` TIMESTAMP DEFAULT NOW()
- `ended_at` TIMESTAMP

## Development

- Run: `npm run dev` (starts Express + Vite on port 5000)
- Build: `npm run build`
- Lint: `npm run lint`

## Environment Variables

- `DATABASE_URL` - PostgreSQL connection string (auto-set by Replit)
- `SERP_API_KEY` - Search API key (server-side only)
