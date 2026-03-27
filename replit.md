# Project Overview

GateForge: Spending guardrails for autonomous AI agents built on the Machine Payments Protocol. Landing page + web application (playground) for managing agent budgets, audit trails, auto-stop enforcement, and fee sponsorship across Tempo and Solana chains.

## Architecture

- **Frontend**: React 19, TypeScript, Vite 6
- **Backend**: Express.js server (serves Vite in dev, static files in prod)
- **Database**: PostgreSQL (Replit built-in)
- **Routing**: React Router DOM v7 (client-side SPA)
- **Styling**: Tailwind CSS v4 (via @tailwindcss/vite plugin), tailwind-merge
- **EVM Wallet**: wagmi v2 + viem (Tempo chain via MetaMask/injected/Coinbase connectors)
- **State Management**: @tanstack/react-query (wagmi dependency)
- **Animation**: Framer Motion (motion)
- **Icons**: Lucide React
- **Font**: Chakra Petch (Google Fonts)
- **Theme**: Unified light theme across landing page and playground. White (#FFFFFF) backgrounds, gray-50 surfaces, gray-200 borders, #FF5550 primary accent, gray-900 text.
- **Auth**: Session-based via localStorage UUID (no email/password). All API endpoints enforce user isolation by session_id via X-Session-Id header.
- **Encryption**: AES-256-CBC for private key storage (server-side, using SESSION_SECRET as key derivation input)

## Project Structure

### Server (`server/`)
- `server/index.ts` - Express server with Vite middleware (dev) or static serving (prod)
  - **Auth**: `GET /api/me` - Get/create user, `PATCH /api/settings` - Update user settings
  - **Wallets**: `POST /api/wallets` (Solana keypair gen or Tempo address), `GET /api/wallets`, `DELETE /api/wallets/:id`
  - **Agents**: `POST /api/agents`, `GET /api/agents` (with budget/spent joins), `PATCH /api/agents/:id`, `DELETE /api/agents/:id`
  - **Budgets**: `POST /api/budgets`, `GET /api/budgets` (with agent name/spent joins), `PATCH /api/budgets/:id`, `DELETE /api/budgets/:id`
  - **Transactions**: `POST /api/transactions`, `GET /api/transactions` (with filters: chain, status, agent_id, date range, search)
  - **Dashboard**: `GET /api/dashboard` - Aggregated stats + recent transactions
  - **Network**: `GET /api/network-status` - Live Tempo/Solana RPC health check
  - **Solana**: `GET /api/solana/balance/:address` (via Helius RPC), `GET /api/solana/transactions/:address` (via Helius API)
  - **Tempo**: `GET /api/tempo/balance/:address` (via Tempo RPC)
  - **Data**: `DELETE /api/user/data` - Clear all user data
  - **Search**: `GET /api/search?q=` - Search via SerpApi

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
- `src/app/Sidebar.tsx` - Collapsible sidebar navigation (desktop only)
- `src/app/TopBar.tsx` - Top header bar with live chain status badges, Tempo wallet connect button (compact mode with address display/dropdown when connected)
- `src/app/BottomNav.tsx` - Bottom navigation bar (mobile only)
- `src/app/MobileNav.tsx` - Slide-out mobile navigation drawer
- `src/app/pages/` - App pages (all wired to real backend data):
  - `Dashboard.tsx` (`/app`) - Live stat cards, quick actions, recent transaction list, live network status
  - `Agents.tsx` (`/app/agents`) - Agent CRUD with search, table with budget/spent data, delete
  - `Transactions.tsx` (`/app/transactions`) - Full audit trail with filters (chain, status, agent, date range/presets, search), CSV export
  - `Budgets.tsx` (`/app/budgets`) - Budget CRUD with linked agent dropdown, progress bars, auto-stop indicators
  - `Wallets.tsx` (`/app/wallets`) - Solana wallet generation (keypair + bs58 private key reveal), Tempo wallet connection via wagmi (MetaMask/Coinbase/injected), chain-switch prompt, live balance display
  - `Settings.tsx` (`/app/settings`) - Persisted settings: default chain, auto-stop, fee sponsorship, notifications, danger zone (clear all data with confirmation)
- `src/app/components/` - Reusable UI components (light theme):
  - `Card.tsx`, `Button.tsx`, `Badge.tsx`, `StatCard.tsx`, `EmptyState.tsx`, `Input.tsx`, `Toggle.tsx`, `TempoWalletConnect.tsx`

### Shared Libraries (`src/lib/`)
- `src/lib/api.ts` - Full typed API client (User, Wallet, Agent, Budget, Transaction, Dashboard, NetworkStatus)
- `src/lib/session.ts` - Browser session ID management (localStorage UUID)
- `src/lib/wagmi.ts` - Custom Tempo chain definition (chainId: 4217, RPC: rpc.tempo.xyz) + wagmi config with injected/Coinbase connectors
- `src/lib/WagmiProvider.tsx` - WagmiProvider + QueryClientProvider wrapper
- `src/lib/solana.ts` - Solana wallet generation (legacy, server-side now primary)
- `src/lib/relayers.ts` - Relayer node data

### Assets
- `src/assets/logo.png` - GateForge logo
- `public/favicon.png`, `public/og-image.png`, `public/tempo-logo.png`, `public/solana-logo.png`

### Production Build & Deployment
- `npm run build` -> Vite builds frontend to `dist/`, esbuild bundles server to `dist/index.cjs`
- Deployment runs `node ./dist/index.cjs`
- `public/robots.txt`, `public/sitemap.xml`

## Database Schema

### users
- `id` SERIAL PRIMARY KEY
- `session_id` VARCHAR(64) UNIQUE NOT NULL
- `default_chain` VARCHAR(16) DEFAULT 'tempo'
- `auto_stop` BOOLEAN DEFAULT true
- `fee_sponsorship` BOOLEAN DEFAULT true
- `budget_alerts`, `tx_notifications`, `email_notifications` BOOLEAN
- `created_at` TIMESTAMP

### wallets
- `id` SERIAL PRIMARY KEY
- `user_id` INTEGER REFERENCES users(id) ON DELETE CASCADE
- `chain` VARCHAR(16) (solana/tempo)
- `address` VARCHAR(128)
- `encrypted_private_key` TEXT (AES-256-CBC, Solana only)
- `label` VARCHAR(64)
- `created_at` TIMESTAMP

### agents
- `id` SERIAL PRIMARY KEY
- `user_id` INTEGER REFERENCES users(id) ON DELETE CASCADE
- `name`, `description`, `chain`, `wallet_address`, `status`
- `created_at` TIMESTAMP

### budgets
- `id` SERIAL PRIMARY KEY
- `user_id` INTEGER REFERENCES users(id) ON DELETE CASCADE
- `agent_id` INTEGER REFERENCES agents(id) ON DELETE SET NULL
- `name`, `amount` DECIMAL(20,6), `chain`, `auto_stop` BOOLEAN
- `created_at` TIMESTAMP

### transactions
- `id` SERIAL PRIMARY KEY
- `user_id` INTEGER REFERENCES users(id) ON DELETE CASCADE
- `agent_id` INTEGER REFERENCES agents(id) ON DELETE SET NULL
- `chain`, `amount` DECIMAL(20,6), `tx_hash`, `status`, `memo`, `from_address`, `to_address`
- `created_at` TIMESTAMP

## Environment Variables

- `DATABASE_URL` - PostgreSQL connection string (auto-set by Replit)
- `SESSION_SECRET` - Used for AES key derivation (private key encryption)
- `HELIUS_API_KEY` - Helius API key for Solana RPC + transaction history
- `SERP_API_KEY` - Search API key (server-side only)

## Development

- Run: `npm run dev` (starts Express + Vite on port 5000)
- Build: `npm run build`
- Lint: `npm run lint`
