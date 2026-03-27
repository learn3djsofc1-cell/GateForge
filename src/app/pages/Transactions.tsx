import { useState } from 'react';
import {
  ArrowLeftRight,
  Search,
  Filter,
  Download,
  ChevronDown,
  Calendar,
} from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import Badge from '../components/Badge';
import EmptyState from '../components/EmptyState';

type FilterChain = 'all' | 'tempo' | 'solana';
type FilterStatus = 'all' | 'completed' | 'pending' | 'failed';
type FilterAgent = 'all';
type DatePreset = 'all' | 'today' | '7d' | '30d' | '90d' | 'custom';

export default function Transactions() {
  const [searchQuery, setSearchQuery] = useState('');
  const [chainFilter, setChainFilter] = useState<FilterChain>('all');
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('all');
  const [agentFilter, setAgentFilter] = useState<FilterAgent>('all');
  const [datePreset, setDatePreset] = useState<DatePreset>('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [showFilters, setShowFilters] = useState(false);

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
          disabled
        >
          <span className="hidden sm:inline">Export</span>
        </Button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card>
          <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Total Volume</p>
          <p className="text-xl font-semibold text-gray-900">$0.00</p>
        </Card>
        <Card>
          <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Completed</p>
          <p className="text-xl font-semibold text-gray-900">0</p>
        </Card>
        <Card>
          <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Pending</p>
          <p className="text-xl font-semibold text-gray-900">0</p>
        </Card>
        <Card>
          <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Failed</p>
          <p className="text-xl font-semibold text-gray-900">0</p>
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
                onChange={(e) => setAgentFilter(e.target.value as FilterAgent)}
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#FF5550]/20 focus:border-[#FF5550]/40"
              >
                <option value="all">All Agents</option>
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
                    {c === 'all' ? 'All Chains' : c}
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
                      placeholder="From"
                    />
                  </div>
                  <span className="text-gray-400 text-xs self-center">to</span>
                  <div className="flex-1">
                    <input
                      type="date"
                      value={dateTo}
                      onChange={(e) => setDateTo(e.target.value)}
                      className="w-full rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#FF5550]/20 focus:border-[#FF5550]/40"
                      placeholder="To"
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
              <tr>
                <td colSpan={6} className="p-0">
                  <EmptyState
                    icon={<ArrowLeftRight className="h-7 w-7" />}
                    title="No transactions yet"
                    description="When your agents make payments, every transaction will be recorded here with full details and an immutable audit trail."
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
