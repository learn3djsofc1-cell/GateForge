import { useState } from 'react';
import {
  Bot,
  Plus,
  Search,
  X,
} from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import EmptyState from '../components/EmptyState';

export default function Agents() {
  const [showModal, setShowModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [agentName, setAgentName] = useState('');
  const [agentChain, setAgentChain] = useState('tempo');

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
          onClick={() => setShowModal(true)}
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
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={5} className="p-0">
                  <EmptyState
                    icon={<Bot className="h-7 w-7" />}
                    title="No agents registered"
                    description="Add your first AI agent to start managing spending guardrails and budgets."
                    actionLabel="Add Agent"
                    onAction={() => setShowModal(true)}
                  />
                </td>
              </tr>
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
                <h2 className="text-lg font-semibold text-gray-900">Add Agent</h2>
                <button onClick={() => setShowModal(false)} className="rounded-lg p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="px-6 py-5 space-y-4">
                <Input
                  label="Agent Name"
                  placeholder="e.g. Trading Bot Alpha"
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
                        className={`flex-1 rounded-xl border px-4 py-3 text-sm font-medium transition-colors capitalize ${
                          agentChain === chain
                            ? 'border-[#FF5550]/30 bg-[#FF5550]/5 text-[#FF5550]'
                            : 'border-gray-200 bg-white text-gray-500 hover:bg-gray-50'
                        }`}
                      >
                        {chain === 'tempo' ? 'Tempo' : 'Solana'}
                      </button>
                    ))}
                  </div>
                </div>
                <Input
                  label="Agent ID (optional)"
                  placeholder="Auto-generated if left empty"
                />
                <Input
                  label="Description (optional)"
                  placeholder="What does this agent do?"
                />
              </div>
              <div className="flex gap-3 px-6 py-4 border-t border-gray-200">
                <Button variant="secondary" className="flex-1" onClick={() => setShowModal(false)}>
                  Cancel
                </Button>
                <Button variant="primary" className="flex-1" disabled>
                  Add Agent
                </Button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
