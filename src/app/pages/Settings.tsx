import { useState } from 'react';
import {
  Settings as SettingsIcon,
  Shield,
  Zap,
  Bell,
  Trash2,
} from 'lucide-react';
import Card from '../components/Card';
import Toggle from '../components/Toggle';
import Button from '../components/Button';

export default function Settings() {
  const [defaultChain, setDefaultChain] = useState<'tempo' | 'solana'>('tempo');
  const [feeSponsorship, setFeeSponsorship] = useState(true);
  const [autoStop, setAutoStop] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(false);
  const [budgetAlerts, setBudgetAlerts] = useState(true);
  const [txNotifications, setTxNotifications] = useState(true);

  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">Settings</h1>
        <p className="mt-1 text-sm text-gray-500">Configure your GateForge preferences</p>
      </div>

      <div className="space-y-4 sm:space-y-6">
        <Card>
          <div className="flex items-center gap-3 mb-5">
            <div className="rounded-lg bg-gray-100 border border-gray-200 p-2">
              <SettingsIcon className="h-4 w-4 text-gray-500" />
            </div>
            <div>
              <h2 className="text-sm font-medium text-gray-900">General</h2>
              <p className="text-xs text-gray-500">Default network and chain preferences</p>
            </div>
          </div>
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Default Chain</label>
              <div className="flex gap-2">
                {(['tempo', 'solana'] as const).map((chain) => (
                  <button
                    key={chain}
                    onClick={() => setDefaultChain(chain)}
                    className={`flex-1 rounded-xl border px-4 py-3 text-sm font-medium transition-colors ${
                      defaultChain === chain
                        ? 'border-[#FF5550]/30 bg-[#FF5550]/5 text-[#FF5550]'
                        : 'border-gray-200 bg-white text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    {chain === 'tempo' ? 'Tempo' : 'Solana'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3 mb-5">
            <div className="rounded-lg bg-[#FF5550]/10 border border-[#FF5550]/15 p-2">
              <Shield className="h-4 w-4 text-[#FF5550]" />
            </div>
            <div>
              <h2 className="text-sm font-medium text-gray-900">Guardrails</h2>
              <p className="text-xs text-gray-500">Spending controls and enforcement settings</p>
            </div>
          </div>
          <div className="space-y-5">
            <Toggle
              checked={autoStop}
              onChange={setAutoStop}
              label="Auto-Stop Enforcement"
              description="Automatically reject transactions when an agent's budget is exhausted"
            />
            <div className="border-t border-gray-200" />
            <Toggle
              checked={feeSponsorship}
              onChange={setFeeSponsorship}
              label="Fee Sponsorship (Co-Signing)"
              description="GateForge co-signs transactions as fee payer, covering blockchain gas costs"
            />
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3 mb-5">
            <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-2">
              <Zap className="h-4 w-4 text-emerald-600" />
            </div>
            <div>
              <h2 className="text-sm font-medium text-gray-900">API Proxy</h2>
              <p className="text-xs text-gray-500">Route AI model calls through GateForge</p>
            </div>
          </div>
          <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">Coming Soon</span>
            </div>
            <p className="text-xs text-gray-500 mt-1">Route OpenAI, Anthropic, and other AI model calls through GateForge to meter and bill them against agent budgets.</p>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3 mb-5">
            <div className="rounded-lg bg-blue-50 border border-blue-200 p-2">
              <Bell className="h-4 w-4 text-blue-600" />
            </div>
            <div>
              <h2 className="text-sm font-medium text-gray-900">Notifications</h2>
              <p className="text-xs text-gray-500">Alert preferences for agent activity</p>
            </div>
          </div>
          <div className="space-y-5">
            <Toggle
              checked={budgetAlerts}
              onChange={setBudgetAlerts}
              label="Budget Threshold Alerts"
              description="Get notified when an agent reaches 80% or 100% of its budget"
            />
            <div className="border-t border-gray-200" />
            <Toggle
              checked={txNotifications}
              onChange={setTxNotifications}
              label="Transaction Notifications"
              description="Receive alerts for each agent transaction"
            />
            <div className="border-t border-gray-200" />
            <Toggle
              checked={emailNotifications}
              onChange={setEmailNotifications}
              label="Email Notifications"
              description="Send notification summaries via email"
            />
          </div>
        </Card>

        <Card className="border-red-200">
          <div className="flex items-center gap-3 mb-5">
            <div className="rounded-lg bg-red-50 border border-red-200 p-2">
              <Trash2 className="h-4 w-4 text-red-500" />
            </div>
            <div>
              <h2 className="text-sm font-medium text-red-600">Danger Zone</h2>
              <p className="text-xs text-gray-500">Irreversible actions</p>
            </div>
          </div>
          <p className="text-sm text-gray-500 mb-4">
            This will permanently delete all agents, budgets, transaction history, and stored preferences. This action cannot be undone.
          </p>
          <Button variant="danger" icon={<Trash2 className="h-4 w-4" />}>
            Clear All Data
          </Button>
        </Card>
      </div>
    </div>
  );
}
