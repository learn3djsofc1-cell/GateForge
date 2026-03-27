import { useState, useEffect, useCallback } from 'react';
import {
  Bot,
  Plus,
  Search,
  X,
  Trash2,
  Pencil,
  Loader2,
} from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import Badge from '../components/Badge';
import EmptyState from '../components/EmptyState';
import ChainLogo from '../components/ChainLogo';
import { getAgents, createAgent, updateAgent, deleteAgent, type Agent, type UpdateAgentPayload } from '../../lib/api';

export default function Agents() {
  const [showModal, setShowModal] = useState(false);
  const [editingAgent, setEditingAgent] = useState<Agent | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [agentName, setAgentName] = useState('');
  const [agentDescription, setAgentDescription] = useState('');
  const [agentChain, setAgentChain] = useState('tempo');
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const loadAgents = useCallback(async () => {
    try {
      const data = await getAgents();
      setAgents(data);
    } catch (err: unknown) {
      console.error('Failed to load agents:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadAgents(); }, [loadAgents]);

  const openCreate = () => {
    setEditingAgent(null);
    setAgentName('');
    setAgentDescription('');
    setAgentChain('tempo');
    setError('');
    setShowModal(true);
  };

  const openEdit = (agent: Agent) => {
    setEditingAgent(agent);
    setAgentName(agent.name);
    setAgentDescription(agent.description || '');
    setAgentChain(agent.chain);
    setError('');
    setShowModal(true);
  };

  const handleSave = async () => {
    if (!agentName.trim()) { setError('Agent name is required'); return; }
    setSaving(true);
    setError('');
    try {
      if (editingAgent) {
        const payload: UpdateAgentPayload = {
          name: agentName.trim(),
          description: agentDescription.trim() || null,
          chain: agentChain,
        };
        await updateAgent(editingAgent.id, payload);
      } else {
        await createAgent({ name: agentName.trim(), description: agentDescription.trim() || undefined, chain: agentChain });
      }
      setShowModal(false);
      setEditingAgent(null);
      await loadAgents();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to save agent');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteAgent(id);
      await loadAgents();
    } catch (err: unknown) {
      console.error('Failed to delete agent:', err);
    }
  };

  const handleToggleStatus = async (agent: Agent) => {
    try {
      await updateAgent(agent.id, { status: agent.status === 'active' ? 'paused' : 'active' });
      await loadAgents();
    } catch (err: unknown) {
      console.error('Failed to update status:', err);
    }
  };

  const filtered = agents.filter(a =>
    a.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">Agents</h1>
          <p className="mt-1 text-sm text-gray-500">Manage your registered AI agents</p>
        </div>
        <Button
          variant="primary"
          icon={<Plus className="h-4 w-4" />}
          onClick={openCreate}
        >
          <span className="hidden sm:inline">Add Agent</span>
          <span className="sm:hidden">Add</span>
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <Input
            icon={<Search className="h-4 w-4" />}
            placeholder="Search agents by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="px-4 sm:px-6 py-3.5 text-left text-[11px] font-medium text-gray-500 uppercase tracking-wider">Agent Name</th>
                <th className="px-4 sm:px-6 py-3.5 text-left text-[11px] font-medium text-gray-500 uppercase tracking-wider">Chain</th>
                <th className="hidden sm:table-cell px-6 py-3.5 text-left text-[11px] font-medium text-gray-500 uppercase tracking-wider">Budget</th>
                <th className="hidden md:table-cell px-6 py-3.5 text-left text-[11px] font-medium text-gray-500 uppercase tracking-wider">Spent</th>
                <th className="px-4 sm:px-6 py-3.5 text-left text-[11px] font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-4 sm:px-6 py-3.5 text-right text-[11px] font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center">
                    <Loader2 className="h-5 w-5 text-gray-400 animate-spin mx-auto" />
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-0">
                    <EmptyState
                      icon={<Bot className="h-7 w-7" />}
                      title={searchQuery ? 'No matching agents' : 'No agents registered'}
                      description={searchQuery ? 'Try a different search term.' : 'Add your first AI agent to start managing spending guardrails and budgets.'}
                      actionLabel={searchQuery ? undefined : 'Add Agent'}
                      onAction={searchQuery ? undefined : openCreate}
                    />
                  </td>
                </tr>
              ) : (
                filtered.map((agent) => (
                  <tr key={agent.id} className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50/50 transition-colors">
                    <td className="px-4 sm:px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-gray-900">{agent.name}</span>
                        {agent.description && <span className="text-xs text-gray-400 mt-0.5 truncate max-w-[200px]">{agent.description}</span>}
                      </div>
                    </td>
                    <td className="px-4 sm:px-6 py-4">
                      <span className="flex items-center gap-1.5">
                        <ChainLogo chain={agent.chain} size={16} />
                        <Badge label={agent.chain === 'tempo' ? 'Tempo' : 'Solana'} variant={agent.chain === 'tempo' ? 'active' : 'verified'} />
                      </span>
                    </td>
                    <td className="hidden sm:table-cell px-6 py-4">
                      <span className="text-sm text-gray-600">{agent.budget_name || 'None'}</span>
                      {agent.budget_amount > 0 && <span className="text-xs text-gray-400 ml-1">(${Number(agent.budget_amount).toFixed(2)})</span>}
                    </td>
                    <td className="hidden md:table-cell px-6 py-4">
                      <span className="text-sm font-medium text-gray-900">${Number(agent.total_spent).toFixed(2)}</span>
                    </td>
                    <td className="px-4 sm:px-6 py-4">
                      <button onClick={() => handleToggleStatus(agent)}>
                        <Badge
                          label={agent.status}
                          variant={agent.status === 'active' ? 'active' : agent.status === 'paused' ? 'warning' : 'inactive'}
                          dot
                          className="cursor-pointer hover:opacity-80"
                        />
                      </button>
                    </td>
                    <td className="px-4 sm:px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => openEdit(agent)}
                          className="rounded-lg p-1.5 text-gray-400 hover:text-blue-500 hover:bg-blue-50 transition-colors"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(agent.id)}
                          className="rounded-lg p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {showModal && (
        <>
          <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm" onClick={() => setShowModal(false)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-white rounded-2xl border border-gray-200 shadow-xl">
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">{editingAgent ? 'Edit Agent' : 'Add Agent'}</h2>
                <button onClick={() => setShowModal(false)} className="rounded-lg p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="px-6 py-5 space-y-4">
                {error && (
                  <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-2 text-sm text-red-600">{error}</div>
                )}
                <Input
                  label="Agent Name"
                  placeholder="e.g. GPT Spending Agent"
                  value={agentName}
                  onChange={(e) => setAgentName(e.target.value)}
                />
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Chain</label>
                  <div className="flex gap-2">
                    {['tempo', 'solana'].map((chain) => (
                      <button
                        key={chain}
                        onClick={() => setAgentChain(chain)}
                        className={`flex-1 rounded-xl border px-4 py-3 text-sm font-medium transition-colors ${
                          agentChain === chain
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
                <Input
                  label="Description (optional)"
                  placeholder="What does this agent do?"
                  value={agentDescription}
                  onChange={(e) => setAgentDescription(e.target.value)}
                />
              </div>
              <div className="flex gap-3 px-6 py-4 border-t border-gray-200">
                <Button variant="secondary" className="flex-1" onClick={() => setShowModal(false)}>
                  Cancel
                </Button>
                <Button variant="primary" className="flex-1" onClick={handleSave} disabled={saving || !agentName.trim()}>
                  {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : editingAgent ? 'Save Changes' : 'Add Agent'}
                </Button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
