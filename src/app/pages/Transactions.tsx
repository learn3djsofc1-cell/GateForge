import { useState, useEffect, useCallback } from 'react';
import {
  ArrowLeftRight,
  Search,
  Filter,
  Download,
  ChevronDown,
  Loader2,
  ExternalLink,
} from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import Badge from '../components/Badge';
import EmptyState from '../components/EmptyState';
import ChainLogo from '../components/ChainLogo';
import { getTransactions, getAgents, type Transaction, type Agent } from '../../lib/api';

type FilterChain = 'all' | 'tempo' | 'solana';
type FilterStatus = 'all' | 'completed' | 'pending' | 'failed';
type DatePreset = 'all' | 'today' | '7d' | '30d' | '90d' | 'custom';

function getDateRange(preset: DatePreset, from: string, to: string): { from_date?: string; to_date?: string } {
  if (preset === 'all') return {};
  if (preset === 'custom') return { from_date: from || undefined, to_date: to || undefined };
  const now = new Date();
  const start = new Date();
  if (preset === 'today') start.setHours(0, 0, 0, 0);
  else if (preset === '7d') start.setDate(now.getDate() - 7);
  else if (preset === '30d') start.setDate(now.getDate() - 30);
  else if (preset === '90d') start.setDate(now.getDate() - 90);
  return { from_date: start.toISOString().split('T')[0] };
}

export default function Transactions() {
  const [searchQuery, setSearchQuery] = useState('');
  const [chainFilter, setChainFilter] = useState<FilterChain>('all');
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('all');
  const [agentFilter, setAgentFilter] = useState<string>('all');
  const [datePreset, setDatePreset] = useState<DatePreset>('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(true);

  const loadTransactions = useCallback(async () => {
    setLoading(true);
    try {
      const dateRange = getDateRange(datePreset, dateFrom, dateTo);
      const data = await getTransactions({
        chain: chainFilter,
        status: statusFilter,
        agent_id: agentFilter,
        search: searchQuery || undefined,
        ...dateRange,
      });
      setTransactions(data);
    } catch (err: unknown) {
      console.error('Failed to load transactions:', err);
    } finally {
      setLoading(false);
    }
  }, [chainFilter, statusFilter, agentFilter, datePreset, dateFrom, dateTo, searchQuery]);

  useEffect(() => {
    getAgents().then(setAgents).catch(() => {});
  }, []);

  useEffect(() => { loadTransactions(); }, [loadTransactions]);

  const totalVolume = transactions.reduce((s, t) => s + Number(t.amount), 0);
  const completed = transactions.filter(t => t.status === 'completed').length;
  const pending = transactions.filter(t => t.status === 'pending').length;
  const failed = transactions.filter(t => t.status === 'failed').length;

  const handleExport = () => {
    if (transactions.length === 0) return;
    const headers = ['Date', 'Agent', 'Amount', 'Chain', 'TX Hash', 'Status', 'Memo'];
    const rows = transactions.map(t => [
      new Date(t.created_at).toISOString(),
      t.agent_name,
      Number(t.amount).toFixed(6),
      t.chain,
      t.tx_hash || '',
      t.status,
      t.memo || '',
    ]);
    const csv = [headers, ...rows].map(r => r.map(c => `"${c}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gateforge-transactions-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">Transactions</h1>
          <p className="mt-1 text-sm text-gray-500">Audit trail of all agent payments</p>
        </div>
        <Button
          variant="secondary"
          icon={<Download className="h-4 w-4" />}
          onClick={handleExport}
          disabled={transactions.length === 0}
        >
          <span className="hidden sm:inline">Export</span>
        </Button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card>
          <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Total Volume</p>
          <p className="text-xl font-semibold text-gray-900">${totalVolume.toFixed(2)}</p>
        </Card>
        <Card>
          <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Completed</p>
          <p className="text-xl font-semibold text-gray-900">{completed}</p>
        </Card>
        <Card>
          <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Pending</p>
          <p className="text-xl font-semibold text-gray-900">{pending}</p>
        </Card>
        <Card>
          <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Failed</p>
          <p className="text-xl font-semibold text-gray-900">{failed}</p>
        </Card>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <Input
            icon={<Search className="h-4 w-4" />}
            placeholder="Search by agent, tx hash, or amount..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button
          variant="secondary"
          icon={<Filter className="h-4 w-4" />}
          onClick={() => setShowFilters(!showFilters)}
        >
          Filters
          <ChevronDown className={`h-3 w-3 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
        </Button>
      </div>

      {showFilters && (
        <Card className="p-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Agent</label>
              <select
                value={agentFilter}
                onChange={(e) => setAgentFilter(e.target.value)}
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#FF5550]/20 focus:border-[#FF5550]/40"
              >
                <option value="all">All Agents</option>
                {agents.map(a => (
                  <option key={a.id} value={a.id}>{a.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Chain</label>
              <div className="flex gap-2">
                {(['all', 'tempo', 'solana'] as FilterChain[]).map((c) => (
                  <button
                    key={c}
                    onClick={() => setChainFilter(c)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors capitalize ${
                      chainFilter === c
                        ? 'border-[#FF5550]/30 bg-[#FF5550]/5 text-[#FF5550]'
                        : 'border-gray-200 text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    <span className="flex items-center gap-1.5">
                      {c !== 'all' && <ChainLogo chain={c} size={14} />}
                      {c === 'all' ? 'All Chains' : c === 'tempo' ? 'Tempo' : 'Solana'}
                    </span>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Date Range</label>
              <div className="flex gap-2 flex-wrap">
                {([
                  ['all', 'All Time'],
                  ['today', 'Today'],
                  ['7d', '7 Days'],
                  ['30d', '30 Days'],
                  ['90d', '90 Days'],
                  ['custom', 'Custom'],
                ] as [DatePreset, string][]).map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setDatePreset(key)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                      datePreset === key
                        ? 'border-[#FF5550]/30 bg-[#FF5550]/5 text-[#FF5550]'
                        : 'border-gray-200 text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              {datePreset === 'custom' && (
                <div className="flex gap-2 mt-2">
                  <div className="flex-1">
                    <input
                      type="date"
                      value={dateFrom}
                      onChange={(e) => setDateFrom(e.target.value)}
                      className="w-full rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#FF5550]/20 focus:border-[#FF5550]/40"
                    />
                  </div>
                  <span className="text-gray-400 text-xs self-center">to</span>
                  <div className="flex-1">
                    <input
                      type="date"
                      value={dateTo}
                      onChange={(e) => setDateTo(e.target.value)}
                      className="w-full rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#FF5550]/20 focus:border-[#FF5550]/40"
                    />
                  </div>
                </div>
              )}
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Status</label>
              <div className="flex gap-2 flex-wrap">
                {(['all', 'completed', 'pending', 'failed'] as FilterStatus[]).map((s) => (
                  <button
                    key={s}
                    onClick={() => setStatusFilter(s)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors capitalize ${
                      statusFilter === s
                        ? 'border-[#FF5550]/30 bg-[#FF5550]/5 text-[#FF5550]'
                        : 'border-gray-200 text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    {s === 'all' ? 'All' : s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Card>
      )}

      <Card className="p-0 sm:p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="px-4 sm:px-6 py-3.5 text-left text-[11px] font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-4 sm:px-6 py-3.5 text-left text-[11px] font-medium text-gray-500 uppercase tracking-wider">Agent</th>
                <th className="hidden sm:table-cell px-6 py-3.5 text-left text-[11px] font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="hidden md:table-cell px-6 py-3.5 text-left text-[11px] font-medium text-gray-500 uppercase tracking-wider">Chain</th>
                <th className="hidden lg:table-cell px-6 py-3.5 text-left text-[11px] font-medium text-gray-500 uppercase tracking-wider">Tx Hash</th>
                <th className="px-4 sm:px-6 py-3.5 text-left text-[11px] font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center">
                    <Loader2 className="h-5 w-5 text-gray-400 animate-spin mx-auto" />
                  </td>
                </tr>
              ) : transactions.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-0">
                    <EmptyState
                      icon={<ArrowLeftRight className="h-7 w-7" />}
                      title="No transactions yet"
                      description="When your agents make payments, every transaction will be recorded here with full details and an immutable audit trail."
                    />
                  </td>
                </tr>
              ) : (
                transactions.map((tx) => (
                  <tr key={tx.id} className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50/50 transition-colors">
                    <td className="px-4 sm:px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-sm text-gray-900">{new Date(tx.created_at).toLocaleDateString()}</span>
                        <span className="text-xs text-gray-400">{new Date(tx.created_at).toLocaleTimeString()}</span>
                      </div>
                    </td>
                    <td className="px-4 sm:px-6 py-4">
                      <span className="text-sm font-medium text-gray-900">{tx.agent_name}</span>
                    </td>
                    <td className="hidden sm:table-cell px-6 py-4">
                      <span className="text-sm font-semibold text-gray-900">${Number(tx.amount).toFixed(2)}</span>
                    </td>
                    <td className="hidden md:table-cell px-6 py-4">
                      <span className="flex items-center gap-1.5">
                        <ChainLogo chain={tx.chain} size={16} />
                        <Badge label={tx.chain === 'tempo' ? 'Tempo' : 'Solana'} variant={tx.chain === 'tempo' ? 'active' : 'verified'} />
                      </span>
                    </td>
                    <td className="hidden lg:table-cell px-6 py-4">
                      {tx.tx_hash ? (
                        <a
                          href={tx.chain === 'solana' ? `https://solscan.io/tx/${tx.tx_hash}` : `https://explorer.tempo.xyz/tx/${tx.tx_hash}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-mono text-blue-600 hover:text-blue-700"
                        >
                          {tx.tx_hash.slice(0, 8)}...{tx.tx_hash.slice(-6)}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ) : (
                        <span className="text-xs text-gray-400">-</span>
                      )}
                    </td>
                    <td className="px-4 sm:px-6 py-4">
                      <Badge
                        label={tx.status}
                        variant={tx.status === 'completed' ? 'active' : tx.status === 'failed' ? 'error' : 'warning'}
                        dot
                      />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
