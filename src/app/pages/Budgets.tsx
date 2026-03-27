import { useState } from 'react';
import {
  Wallet,
  Plus,
  ShieldCheck,
  X,
} from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import Toggle from '../components/Toggle';
import EmptyState from '../components/EmptyState';

export default function Budgets() {
  const [showModal, setShowModal] = useState(false);
  const [budgetName, setBudgetName] = useState('');
  const [budgetAmount, setBudgetAmount] = useState('');
  const [autoStop, setAutoStop] = useState(true);
  const [budgetChain, setBudgetChain] = useState('tempo');

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">Budgets</h1>
          <p className="mt-1 text-sm text-gray-500">Manage per-agent spending limits</p>
        </div>
        <Button
          variant="primary"
          icon={<Plus className="h-4 w-4" />}
          onClick={() => setShowModal(true)}
        >
          <span className="hidden sm:inline">Create Budget</span>
          <span className="sm:hidden">Create</span>
        </Button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card>
          <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Total Allocated</p>
          <p className="text-xl font-semibold text-gray-900">$0.00</p>
        </Card>
        <Card>
          <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Total Spent</p>
          <p className="text-xl font-semibold text-gray-900">$0.00</p>
        </Card>
        <Card>
          <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Remaining</p>
          <p className="text-xl font-semibold text-gray-900">$0.00</p>
        </Card>
        <Card>
          <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Auto-Stop</p>
          <div className="flex items-center gap-1.5 mt-1">
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
            <span className="text-sm font-medium text-gray-900">Enabled</span>
          </div>
        </Card>
      </div>

      <Card>
        <EmptyState
          icon={<Wallet className="h-7 w-7" />}
          title="No budgets created"
          description="Create spending limits for your AI agents. Budgets enforce per-agent caps with automatic stop controls when limits are reached."
          actionLabel="Create Budget"
          onAction={() => setShowModal(true)}
        />
      </Card>

      {showModal && (
        <>
          <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm" onClick={() => setShowModal(false)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-white rounded-2xl border border-gray-200 shadow-xl">
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Create Budget</h2>
                <button onClick={() => setShowModal(false)} className="rounded-lg p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="px-6 py-5 space-y-4">
                <Input
                  label="Budget Name"
                  placeholder="e.g. Trading Bot Monthly"
                  value={budgetName}
                  onChange={(e) => setBudgetName(e.target.value)}
                />
                <Input
                  label="Amount (USDC)"
                  placeholder="0.00"
                  type="number"
                  value={budgetAmount}
                  onChange={(e) => setBudgetAmount(e.target.value)}
                />
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Chain</label>
                  <div className="flex gap-2">
                    {['tempo', 'solana'].map((chain) => (
                      <button
                        key={chain}
                        onClick={() => setBudgetChain(chain)}
                        className={`flex-1 rounded-xl border px-4 py-3 text-sm font-medium transition-colors ${
                          budgetChain === chain
                            ? 'border-[#FF5550]/30 bg-[#FF5550]/5 text-[#FF5550]'
                            : 'border-gray-200 bg-white text-gray-500 hover:bg-gray-50'
                        }`}
                      >
                        {chain === 'tempo' ? 'Tempo' : 'Solana'}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Linked Agent</label>
                  <select className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-400 outline-none focus:border-[#FF5550]/40 focus:ring-1 focus:ring-[#FF5550]/20 transition-all">
                    <option>No agents available</option>
                  </select>
                </div>
                <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                  <Toggle
                    checked={autoStop}
                    onChange={setAutoStop}
                    label="Auto-Stop Enforcement"
                    description="Automatically reject transactions when budget is exhausted"
                  />
                </div>
              </div>
              <div className="flex gap-3 px-6 py-4 border-t border-gray-200">
                <Button variant="secondary" className="flex-1" onClick={() => setShowModal(false)}>
                  Cancel
                </Button>
                <Button variant="primary" className="flex-1" disabled>
                  Create Budget
                </Button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
