import { useState, useEffect, useCallback } from 'react';
import {
  Wallet,
  Plus,
  ShieldCheck,
  X,
  Trash2,
  Pencil,
  Loader2,
} from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import Toggle from '../components/Toggle';
import Badge from '../components/Badge';
import EmptyState from '../components/EmptyState';
import ChainLogo from '../components/ChainLogo';
import { getBudgets, createBudget, updateBudget, deleteBudget, getAgents, type Budget, type Agent, type UpdateBudgetPayload } from '../../lib/api';

export default function Budgets() {
  const [showModal, setShowModal] = useState(false);
  const [editingBudget, setEditingBudget] = useState<Budget | null>(null);
  const [budgetName, setBudgetName] = useState('');
  const [budgetAmount, setBudgetAmount] = useState('');
  const [autoStop, setAutoStop] = useState(true);
  const [budgetChain, setBudgetChain] = useState('tempo');
  const [selectedAgent, setSelectedAgent] = useState<string>('');
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const loadData = useCallback(async () => {
    try {
      const [b, a] = await Promise.all([getBudgets(), getAgents()]);
      setBudgets(b);
      setAgents(a);
    } catch (err: unknown) {
      console.error('Failed to load data:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const totalAllocated = budgets.reduce((sum, b) => sum + Number(b.amount), 0);
  const totalSpent = budgets.reduce((sum, b) => sum + Number(b.spent), 0);
  const remaining = totalAllocated - totalSpent;
  const hasAutoStop = budgets.some(b => b.auto_stop);

  const openCreate = () => {
    setEditingBudget(null);
    setBudgetName('');
    setBudgetAmount('');
    setAutoStop(true);
    setBudgetChain('tempo');
    setSelectedAgent('');
    setError('');
    setShowModal(true);
  };

  const openEdit = (budget: Budget) => {
    setEditingBudget(budget);
    setBudgetName(budget.name);
    setBudgetAmount(String(budget.amount));
    setAutoStop(budget.auto_stop);
    setBudgetChain(budget.chain);
    setSelectedAgent(budget.agent_id ? String(budget.agent_id) : '');
    setError('');
    setShowModal(true);
  };

  const handleSave = async () => {
    if (!budgetName.trim()) { setError('Budget name is required'); return; }
    if (!budgetAmount || parseFloat(budgetAmount) <= 0) { setError('Valid amount is required'); return; }
    setSaving(true);
    setError('');
    try {
      if (editingBudget) {
        const payload: UpdateBudgetPayload = {
          name: budgetName.trim(),
          amount: parseFloat(budgetAmount),
          chain: budgetChain,
          agent_id: selectedAgent ? parseInt(selectedAgent) : null,
          auto_stop: autoStop,
        };
        await updateBudget(editingBudget.id, payload);
      } else {
        await createBudget({
          name: budgetName.trim(),
          amount: parseFloat(budgetAmount),
          chain: budgetChain,
          agent_id: selectedAgent ? parseInt(selectedAgent) : undefined,
          auto_stop: autoStop,
        });
      }
      setShowModal(false);
      setEditingBudget(null);
      await loadData();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to save budget');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteBudget(id);
      await loadData();
    } catch (err: unknown) {
      console.error('Failed to delete budget:', err);
    }
  };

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
          onClick={openCreate}
        >
          <span className="hidden sm:inline">Create Budget</span>
          <span className="sm:hidden">Create</span>
        </Button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card>
          <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Total Allocated</p>
          <p className="text-xl font-semibold text-gray-900">${totalAllocated.toFixed(2)}</p>
        </Card>
        <Card>
          <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Total Spent</p>
          <p className="text-xl font-semibold text-gray-900">${totalSpent.toFixed(2)}</p>
        </Card>
        <Card>
          <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Remaining</p>
          <p className="text-xl font-semibold text-gray-900">${remaining.toFixed(2)}</p>
        </Card>
        <Card>
          <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Auto-Stop</p>
          <div className="flex items-center gap-1.5 mt-1">
            <ShieldCheck className={`h-4 w-4 ${hasAutoStop || budgets.length === 0 ? 'text-emerald-500' : 'text-gray-400'}`} />
            <span className="text-sm font-medium text-gray-900">{hasAutoStop || budgets.length === 0 ? 'Enabled' : 'Disabled'}</span>
          </div>
        </Card>
      </div>

      {loading ? (
        <Card>
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-5 w-5 text-gray-400 animate-spin" />
          </div>
        </Card>
      ) : budgets.length === 0 ? (
        <Card>
          <EmptyState
            icon={<Wallet className="h-7 w-7" />}
            title="No budgets created"
            description="Create spending limits for your AI agents. Budgets enforce per-agent caps with automatic stop controls when limits are reached."
            actionLabel="Create Budget"
            onAction={openCreate}
          />
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {budgets.map((budget) => {
            const spent = Number(budget.spent);
            const amount = Number(budget.amount);
            const pct = amount > 0 ? Math.min((spent / amount) * 100, 100) : 0;
            return (
              <Card key={budget.id}>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">{budget.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="flex items-center gap-1.5">
                        <ChainLogo chain={budget.chain} size={16} />
                        <Badge label={budget.chain === 'tempo' ? 'Tempo' : 'Solana'} variant={budget.chain === 'tempo' ? 'active' : 'verified'} />
                      </span>
                      {budget.agent_name && <span className="text-xs text-gray-400">{budget.agent_name}</span>}
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => openEdit(budget)}
                      className="rounded-lg p-1.5 text-gray-400 hover:text-blue-500 hover:bg-blue-50 transition-colors"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(budget.id)}
                      className="rounded-lg p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <div className="mb-2">
                  <div className="flex justify-between text-xs text-gray-500 mb-1.5">
                    <span>${spent.toFixed(2)} spent</span>
                    <span>${amount.toFixed(2)} limit</span>
                  </div>
                  <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${pct >= 90 ? 'bg-red-500' : pct >= 70 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
                <div className="flex items-center gap-1.5 mt-2">
                  <ShieldCheck className={`h-3.5 w-3.5 ${budget.auto_stop ? 'text-emerald-500' : 'text-gray-300'}`} />
                  <span className="text-xs text-gray-400">{budget.auto_stop ? 'Auto-stop enabled' : 'Auto-stop off'}</span>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {showModal && (
        <>
          <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm" onClick={() => setShowModal(false)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-white rounded-2xl border border-gray-200 shadow-xl">
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">{editingBudget ? 'Edit Budget' : 'Create Budget'}</h2>
                <button onClick={() => setShowModal(false)} className="rounded-lg p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="px-6 py-5 space-y-4">
                {error && (
                  <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-2 text-sm text-red-600">{error}</div>
                )}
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
                        <span className="flex items-center justify-center gap-2">
                          <ChainLogo chain={chain} size={16} />
                          {chain === 'tempo' ? 'Tempo' : 'Solana'}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Linked Agent</label>
                  <select
                    value={selectedAgent}
                    onChange={(e) => setSelectedAgent(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none focus:border-[#FF5550]/40 focus:ring-1 focus:ring-[#FF5550]/20 transition-all"
                  >
                    <option value="">No agent linked</option>
                    {agents.map(a => (
                      <option key={a.id} value={a.id}>{a.name} ({a.chain})</option>
                    ))}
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
                <Button variant="primary" className="flex-1" onClick={handleSave} disabled={saving || !budgetName.trim() || !budgetAmount}>
                  {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : editingBudget ? 'Save Changes' : 'Create Budget'}
                </Button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
