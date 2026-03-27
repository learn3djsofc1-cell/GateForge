import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Menu, X, ExternalLink, ChevronRight } from 'lucide-react';

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'per-agent-budgets', label: 'Per-Agent Budgets' },
  { id: 'auto-stop', label: 'Auto-Stop' },
  { id: 'audit-trail', label: 'Audit Trail' },
  { id: 'fee-sponsorship', label: 'Fee Sponsorship' },
  { id: 'payment-flow', label: 'Payment Flow' },
  { id: 'getting-started', label: 'Getting Started' },
  { id: 'api-reference', label: 'API Reference' },
];

function useActiveSection() {
  const [active, setActive] = useState('overview');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: '-80px 0px -60% 0px', threshold: 0.1 }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return active;
}

function SidebarNav({ active, onSelect }: { active: string; onSelect?: () => void }) {
  return (
    <nav className="space-y-1">
      {sections.map(({ id, label }) => (
        <a
          key={id}
          href={`#${id}`}
          onClick={onSelect}
          className={`block px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
            active === id
              ? 'bg-gray-100 text-gray-900 font-medium'
              : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
          }`}
        >
          {label}
        </a>
      ))}
    </nav>
  );
}

function CodeBlock({ children }: { children: string }) {
  return (
    <pre className="bg-gray-50 border border-gray-200 rounded-xl p-4 overflow-x-auto text-sm font-mono text-gray-800 leading-relaxed">
      <code>{children}</code>
    </pre>
  );
}

function EndpointBlock({
  method,
  path,
  description,
  body,
  response,
}: {
  method: string;
  path: string;
  description: string;
  body?: string;
  response: string;
}) {
  const methodColor =
    method === 'GET'
      ? 'bg-emerald-50 text-emerald-600 border-emerald-200'
      : method === 'POST'
        ? 'bg-blue-50 text-blue-600 border-blue-200'
        : method === 'DELETE'
          ? 'bg-red-50 text-red-600 border-red-200'
          : 'bg-amber-50 text-amber-600 border-amber-200';

  return (
    <div className="rounded-xl border border-gray-200 overflow-hidden">
      <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 border-b border-gray-200">
        <span className={`px-2.5 py-0.5 rounded-md text-xs font-bold border ${methodColor}`}>
          {method}
        </span>
        <code className="text-sm font-mono text-gray-700">{path}</code>
      </div>
      <div className="p-4 space-y-3">
        <p className="text-sm text-gray-600">{description}</p>
        {body && (
          <div>
            <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Request Body</p>
            <CodeBlock>{body}</CodeBlock>
          </div>
        )}
        <div>
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Response</p>
          <CodeBlock>{response}</CodeBlock>
        </div>
      </div>
    </div>
  );
}

export default function Documentation() {
  const activeSection = useActiveSection();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <div className="bg-white min-h-screen relative">
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[800px] bg-[radial-gradient(ellipse_at_center,rgba(255,85,80,0.04)_0%,transparent_70%)]" />
      </div>
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back to Home</span>
            </Link>
            <div className="h-5 w-px bg-gray-200 hidden sm:block" />
            <h1 className="text-sm font-semibold text-gray-900 tracking-tight">Documentation</h1>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/app"
              className="hidden sm:flex items-center gap-1.5 px-4 py-2 bg-[#FF5550] text-white rounded-full text-xs font-medium hover:bg-[#FF5550]/80 transition-colors"
            >
              Open Playground
              <ExternalLink className="w-3 h-3" />
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 lg:hidden" onClick={closeMobileMenu}>
          <div className="absolute inset-0 bg-white/60 backdrop-blur-sm" />
          <div
            className="absolute top-16 left-0 right-0 bg-white border-b border-gray-200 p-4 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <SidebarNav active={activeSection} onSelect={closeMobileMenu} />
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 lg:py-12 relative z-10">
        <div className="lg:grid lg:grid-cols-[220px_1fr] lg:gap-12 xl:grid-cols-[240px_1fr]">
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <p className="text-[11px] font-medium text-gray-400 uppercase tracking-wider mb-4 px-3">
                On This Page
              </p>
              <SidebarNav active={activeSection} />
            </div>
          </aside>

          <main className="min-w-0 max-w-3xl">
            <div className="space-y-16">
              <section id="overview">
                <div className="mb-8">
                  <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Introduction</p>
                  <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 tracking-tight mb-4">Overview</h2>
                  <div className="h-px bg-gray-200" />
                </div>

                <div className="prose-doc space-y-4">
                  <p className="text-gray-600 leading-relaxed">
                    GateForge is a payment control layer designed for autonomous AI agents operating on blockchain-based payment rails. It provides developers with the tools to define explicit spending boundaries, enforce automatic budget limits, sponsor gas fees, and maintain a complete ledger of every payment their agents execute.
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    Built on top of the Machine Payments Protocol (MPP), GateForge acts as middleware between your agents and on-chain settlement. Instead of giving agents direct wallet access, requests flow through GateForge where budgets are checked, transactions are co-signed with fee sponsorship, and every action is written to an immutable audit trail. The platform currently supports Tempo and Solana as payment rails, with both chains governed from a single unified interface.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
                    {[
                      { title: 'Budget Control', desc: 'Set per-agent spending caps with automatic enforcement.' },
                      { title: 'Fee Sponsorship', desc: 'Co-sign transactions so agents never hold gas tokens.' },
                      { title: 'Audit Trail', desc: 'Complete payment log: agent, amount, chain, timestamp.' },
                    ].map(({ title, desc }) => (
                      <div
                        key={title}
                        className="rounded-xl border border-gray-200 bg-gray-50 p-4"
                      >
                        <h4 className="text-sm font-medium text-gray-900 mb-1">{title}</h4>
                        <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section id="architecture">
                <div className="mb-8">
                  <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">System Design</p>
                  <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 tracking-tight mb-4">Architecture</h2>
                  <div className="h-px bg-gray-200" />
                </div>

                <div className="space-y-6">
                  <p className="text-gray-600 leading-relaxed">
                    GateForge follows a middleware architecture where all payment requests from AI agents are intercepted, validated against budget constraints, and co-signed before reaching the blockchain. The system is intentionally stateless at the execution layer. Budget state and audit logs are persisted in PostgreSQL, while transaction settlement happens on-chain.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900 mt-8">Control Plane</h3>
                  <p className="text-gray-600 leading-relaxed">
                    The control plane is a React-based dashboard built with TypeScript and Vite. It provides interfaces for creating agent budgets, monitoring real-time spending across agents, and querying the audit trail. Styling is handled by Tailwind CSS v4, and animations use Framer Motion for smooth scroll-triggered transitions. The dashboard communicates with the backend via RESTful API endpoints.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900 mt-8">Settlement Layer</h3>
                  <p className="text-gray-600 leading-relaxed">
                    The backend is an Express.js server that exposes API endpoints for budget management, agent registration, and audit queries. It acts as the MPP facilitator: receiving payment challenges (HTTP 402), checking agent budgets, co-signing transactions as fee payer, and broadcasting to the target chain. Data is persisted in PostgreSQL.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900 mt-8">Technology Stack</h3>
                  <div className="rounded-xl border border-gray-200 overflow-hidden">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-gray-50 border-b border-gray-200">
                          <th className="text-left px-4 py-3 font-medium text-gray-500">Layer</th>
                          <th className="text-left px-4 py-3 font-medium text-gray-500">Technology</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {[
                          ['Frontend', 'React 19, TypeScript, Vite 6'],
                          ['Styling', 'Tailwind CSS v4, Framer Motion'],
                          ['Backend', 'Express.js, Node.js'],
                          ['Database', 'PostgreSQL'],
                          ['Payment Rails', 'Tempo, Solana (@solana/web3.js)'],
                          ['Protocol', 'Machine Payments Protocol (MPP)'],
                          ['Routing', 'React Router DOM v7'],
                          ['Font', 'Chakra Petch (Google Fonts)'],
                        ].map(([layer, tech]) => (
                          <tr key={layer}>
                            <td className="px-4 py-2.5 text-gray-600 font-medium">{layer}</td>
                            <td className="px-4 py-2.5 text-gray-500">{tech}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>

              <section id="per-agent-budgets">
                <div className="mb-8">
                  <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Core Feature</p>
                  <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 tracking-tight mb-4">Per-Agent Budgets</h2>
                  <div className="h-px bg-gray-200" />
                </div>

                <div className="space-y-6">
                  <p className="text-gray-600 leading-relaxed">
                    Every agent registered with GateForge is assigned an explicit spending budget. This budget defines the maximum amount the agent is authorized to spend within a given session or time window. When the agent makes a payment request, GateForge checks the remaining budget before approving the transaction.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900">Budget Allocation</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Budgets are denominated in stablecoins (e.g., USDC) and can be set at the agent level or session level. Developers define the initial allocation through the API or dashboard. Once a budget is assigned, every outgoing payment is deducted from the remaining balance in real time.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900 mt-6">Budget Lifecycle</h3>
                  <div className="flex flex-wrap items-center gap-2 mt-3">
                    {['Allocate', 'Monitor', 'Enforce', 'Report'].map((step, i) => (
                      <div key={step} className="flex items-center gap-2">
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-gray-100 border border-gray-200 text-xs font-medium text-gray-500">
                          {i + 1}
                        </span>
                        <span className="text-sm text-gray-600">{step}</span>
                        {i < 3 && <ChevronRight className="w-3 h-3 text-gray-300" />}
                      </div>
                    ))}
                  </div>
                  <p className="text-gray-500 text-sm mt-3 leading-relaxed">
                    Developers allocate a budget, monitor spending through the dashboard or API, enforce limits automatically at each transaction, and receive summary reports when sessions close.
                  </p>
                </div>
              </section>

              <section id="auto-stop">
                <div className="mb-8">
                  <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Core Feature</p>
                  <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 tracking-tight mb-4">Auto-Stop</h2>
                  <div className="h-px bg-gray-200" />
                </div>

                <div className="space-y-6">
                  <p className="text-gray-600 leading-relaxed">
                    Auto-stop is the enforcement mechanism that halts an agent when its assigned budget is fully consumed. Rather than allowing an agent to continue making payment requests after the budget is exhausted, GateForge immediately rejects subsequent transactions and flags the agent as stopped.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900">How It Works</h3>
                  <p className="text-gray-600 leading-relaxed">
                    When an agent's remaining budget drops to zero, any new payment request receives an immediate rejection. The agent's status transitions to "stopped" and an event is logged to the audit trail. Developers can configure notification webhooks to be alerted when an agent is auto-stopped.
                  </p>

                  <div className="rounded-xl border border-gray-200 bg-gray-50 p-5 space-y-3">
                    {[
                      ['Instant Enforcement', 'Budget checks happen synchronously before every transaction co-sign. There is no delay between budget exhaustion and agent halt.'],
                      ['Graceful Shutdown', 'In-flight transactions that were already co-signed will settle normally. Only new requests are blocked.'],
                      ['Resumable', 'Developers can top up an agent\'s budget via the API or dashboard to resume operations without creating a new session.'],
                    ].map(([title, desc]) => (
                      <div key={title}>
                        <h4 className="text-sm font-medium text-gray-900">{title}</h4>
                        <p className="text-xs text-gray-500 leading-relaxed mt-0.5">{desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section id="audit-trail">
                <div className="mb-8">
                  <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Core Feature</p>
                  <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 tracking-tight mb-4">Audit Trail</h2>
                  <div className="h-px bg-gray-200" />
                </div>

                <div className="space-y-6">
                  <p className="text-gray-600 leading-relaxed">
                    Every payment that flows through GateForge is recorded in a structured audit log. The trail captures the full context of each transaction: which agent initiated it, the payment amount, the target chain, the transaction hash, and the timestamp. This provides developers with complete accountability over their agents' financial activity.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900">What's Logged</h3>
                  <div className="rounded-xl border border-gray-200 overflow-hidden">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-gray-50 border-b border-gray-200">
                          <th className="text-left px-4 py-3 font-medium text-gray-500">Field</th>
                          <th className="text-left px-4 py-3 font-medium text-gray-500">Description</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {[
                          ['agent_id', 'Unique identifier for the agent that initiated the payment'],
                          ['amount', 'Payment amount in the settlement currency (e.g., USDC)'],
                          ['chain', 'The blockchain used for settlement (Tempo or Solana)'],
                          ['tx_hash', 'On-chain transaction hash for verification'],
                          ['timestamp', 'ISO 8601 timestamp of when the payment was processed'],
                          ['status', 'Transaction outcome: approved, rejected, or auto-stopped'],
                        ].map(([field, desc]) => (
                          <tr key={field}>
                            <td className="px-4 py-2.5 text-gray-600 font-mono text-xs">{field}</td>
                            <td className="px-4 py-2.5 text-gray-500">{desc}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>

              <section id="fee-sponsorship">
                <div className="mb-8">
                  <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Core Feature</p>
                  <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 tracking-tight mb-4">Fee Sponsorship</h2>
                  <div className="h-px bg-gray-200" />
                </div>

                <div className="space-y-6">
                  <p className="text-gray-600 leading-relaxed">
                    Fee sponsorship eliminates the need for agents to hold native gas tokens. GateForge co-signs each transaction as the fee payer, covering blockchain transaction fees on behalf of the agent. This means agents only need stablecoins in their wallets, dramatically simplifying wallet management and reducing operational overhead.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900">How Co-Signing Works</h3>
                  <p className="text-gray-600 leading-relaxed">
                    When an agent's payment request passes the budget check, GateForge constructs the transaction and co-signs it using the facilitator's keypair. The facilitator account covers the gas fee while the payment amount is deducted from the agent's stablecoin balance. The agent never interacts with native tokens directly.
                  </p>

                  <CodeBlock>{`// GateForge facilitator co-signs the transaction
// Agent wallet: holds only USDC
// Facilitator wallet: covers SOL gas fees

agent_payment: 0.001 USDC → recipient
gas_fee: 0.000005 SOL → paid by facilitator
audit_log: { agent: "agent-42", amount: "0.001", chain: "solana" }`}</CodeBlock>
                </div>
              </section>

              <section id="payment-flow">
                <div className="mb-8">
                  <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Protocol</p>
                  <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 tracking-tight mb-4">Payment Flow</h2>
                  <div className="h-px bg-gray-200" />
                </div>

                <div className="space-y-6">
                  <p className="text-gray-600 leading-relaxed">
                    GateForge implements the Machine Payments Protocol (MPP) flow for agent-to-service payments. Every transaction follows a five-step sequence that ensures budget compliance, fee coverage, and audit completeness.
                  </p>

                  <div className="space-y-6 mt-6">
                    {[
                      { step: '1', title: 'Agent Request', desc: 'The AI agent sends a request to an MPP-gated endpoint. The agent carries a budget allocation and API key issued by GateForge.', code: 'POST /api/weather → { city: "Tokyo" }' },
                      { step: '2', title: '402 Payment Required', desc: 'The API responds with a payment challenge, specifying cost, accepted currency, and settlement chain.', code: '402 ← WWW-Authenticate: Tempo amount=1000, currency=USDC' },
                      { step: '3', title: 'Budget Check & Co-Sign', desc: 'GateForge validates the agent\'s remaining budget. If approved, it co-signs the transaction as fee payer and broadcasts it. The payment is logged to the audit trail.', code: '✓ Budget: $4.20 remaining → co-sign → broadcast → log' },
                      { step: '4', title: 'Retry with Proof', desc: 'The agent retries the original request with verified payment credentials attached.', code: 'POST /api/weather + Authorization: Tempo credential=0xabc...' },
                      { step: '5', title: 'Response Delivered', desc: 'The server verifies the on-chain payment and serves the resource. The full transaction is visible in the GateForge audit trail.', code: '200 ← { weather: "Sunny, 24°C in Tokyo" }' },
                    ].map((item) => (
                      <div key={item.step} className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-[#FF5550]/10 border border-[#FF5550]/20 flex items-center justify-center shrink-0 mt-1">
                          <span className="text-xs font-bold text-[#FF5550]">{item.step}</span>
                        </div>
                        <div className="flex-1">
                          <h4 className="text-base font-medium text-gray-900 mb-1">{item.title}</h4>
                          <p className="text-sm text-gray-500 leading-relaxed mb-2">{item.desc}</p>
                          <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 font-mono text-xs text-[#FF5550]/80">
                            {item.code}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section id="getting-started">
                <div className="mb-8">
                  <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Quick Start</p>
                  <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 tracking-tight mb-4">Getting Started</h2>
                  <div className="h-px bg-gray-200" />
                </div>

                <div className="space-y-6">
                  <p className="text-gray-600 leading-relaxed">
                    Get up and running with GateForge in three steps. This guide covers basic server-side integration using the MPP SDK to gate an endpoint behind a micropayment with budget controls.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900">Step 1: Install the SDK</h3>
                  <CodeBlock>{`npm install mppx`}</CodeBlock>

                  <h3 className="text-lg font-semibold text-gray-900 mt-6">Step 2: Configure the Facilitator</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Point the SDK's fee payer to the GateForge facilitator endpoint. This enables budget checks and fee sponsorship for all gated requests.
                  </p>
                  <CodeBlock>{`import { Mppx, tempo } from 'mppx/express'

const mppx = Mppx.create({
  secretKey: process.env.MPP_SECRET_KEY,
  methods: [tempo({
    currency: '0x20c...8b50',
    recipient: '0xYourAddress',
    feePayer: 'https://facilitator.gateforge.xyz',
  })],
})`}</CodeBlock>

                  <h3 className="text-lg font-semibold text-gray-900 mt-6">Step 3: Gate an Endpoint</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Use the <code className="px-1.5 py-0.5 bg-gray-100 rounded text-sm font-mono text-gray-800">mppx.charge()</code> middleware to require payment for any API endpoint. The facilitator handles budget validation and fee sponsorship automatically.
                  </p>
                  <CodeBlock>{`app.post('/api/weather',
  mppx.charge({ amount: '0.001' }),
  async (req, res) => {
    // Payment verified - serve the request
    res.json({ weather: 'Sunny, 24°C' })
  }
)`}</CodeBlock>
                </div>
              </section>

              <section id="api-reference">
                <div className="mb-8">
                  <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Reference</p>
                  <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 tracking-tight mb-4">API Reference</h2>
                  <div className="h-px bg-gray-200" />
                </div>

                <div className="space-y-8">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Agent Budget Endpoints</h3>
                    <div className="space-y-4">
                      <EndpointBlock
                        method="POST"
                        path="/api/wallet"
                        description="Register a new agent wallet with an initial budget allocation."
                        body={`{
  "sessionId": "uuid-v4-string",
  "publicKey": "SolanaBase58Address"
}`}
                        response={`{
  "wallet": {
    "id": 1,
    "public_key": "7xKX...",
    "created_at": "2026-03-27T00:00:00Z"
  }
}`}
                      />
                      <EndpointBlock
                        method="GET"
                        path="/api/wallet/:sessionId"
                        description="Retrieve agent wallet details and current budget status."
                        response={`{
  "wallet": {
    "id": 1,
    "public_key": "7xKX...",
    "created_at": "2026-03-27T00:00:00Z"
  }
}`}
                      />
                      <EndpointBlock
                        method="DELETE"
                        path="/api/wallet/:sessionId"
                        description="Deregister an agent wallet and close its budget."
                        response={`{ "success": true }`}
                      />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Session Endpoints</h3>
                    <div className="space-y-4">
                      <EndpointBlock
                        method="POST"
                        path="/api/sessions"
                        description="Create a new agent session with target endpoint and spending configuration."
                        body={`{
  "browserSessionId": "uuid-v4-string",
  "targetUrl": "https://api.example.com",
  "targetTitle": "Weather API",
  "fingerprintRandomization": true,
  "ipCloaking": true,
  "relayer": "auto"
}`}
                        response={`{
  "session": {
    "id": "uuid-v4",
    "browser_session_id": "...",
    "target_url": "https://api.example.com",
    "status": "active",
    "started_at": "2026-03-27T00:00:00Z"
  }
}`}
                      />
                      <EndpointBlock
                        method="GET"
                        path="/api/sessions?browserSessionId=uuid"
                        description="List all sessions for a given agent, ordered by most recent."
                        response={`{
  "sessions": [
    {
      "id": "uuid-v4",
      "status": "active",
      "target_url": "https://api.example.com",
      "started_at": "2026-03-27T00:00:00Z"
    }
  ]
}`}
                      />
                      <EndpointBlock
                        method="PATCH"
                        path="/api/sessions/:id"
                        description="Update session status (active, ended, or error)."
                        body={`{ "status": "ended" }`}
                        response={`{
  "session": {
    "id": "uuid-v4",
    "status": "ended",
    "ended_at": "2026-03-27T01:00:00Z"
  }
}`}
                      />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Audit Trail Endpoints</h3>
                    <div className="space-y-4">
                      <EndpointBlock
                        method="GET"
                        path="/api/audit/:agentId"
                        description="Query the complete audit trail for an agent. Returns every payment event with amount, chain, timestamp, and session reference."
                        response={`{
  "entries": [
    {
      "id": "evt-001",
      "agentId": "agent-abc",
      "action": "payment",
      "amount": "0.05",
      "chain": "solana",
      "recipient": "7xKX...",
      "sessionId": "uuid-v4",
      "timestamp": "2026-03-27T00:12:34Z",
      "status": "settled"
    }
  ],
  "total": 1,
  "page": 1
}`}
                      />
                      <EndpointBlock
                        method="GET"
                        path="/api/audit/:agentId/summary"
                        description="Retrieve aggregated spending summary for an agent: total spent, remaining budget, transaction count, and per-chain breakdown."
                        response={`{
  "agentId": "agent-abc",
  "totalSpent": "1.25",
  "remainingBudget": "8.75",
  "transactionCount": 42,
  "chains": {
    "solana": { "spent": "0.80", "txCount": 30 },
    "tempo": { "spent": "0.45", "txCount": 12 }
  },
  "lastActivity": "2026-03-27T01:00:00Z"
}`}
                      />
                      <EndpointBlock
                        method="GET"
                        path="/api/audit/:agentId/export"
                        description="Export the full audit trail as a downloadable CSV or JSON file for compliance and reporting."
                        response={`{
  "downloadUrl": "https://gateforge.xyz/exports/agent-abc-audit.csv",
  "format": "csv",
  "generatedAt": "2026-03-27T01:05:00Z",
  "entryCount": 42
}`}
                      />
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
