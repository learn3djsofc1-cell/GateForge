import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bot,
  Wallet,
  ArrowLeftRight,
  ArrowRight,
  Clock,
  Zap,
  Plus,
  Loader2,
} from 'lucide-react';
import StatCard from '../components/StatCard';
import Card from '../components/Card';
import Button from '../components/Button';
import Badge from '../components/Badge';
import EmptyState from '../components/EmptyState';
import ChainLogo from '../components/ChainLogo';
import { getDashboard, getNetworkStatus, type DashboardData, type NetworkStatus } from '../../lib/api';

export default function Dashboard() {
  const navigate = useNavigate();
  const [data, setData] = useState<DashboardData | null>(null);
  const [network, setNetwork] = useState<NetworkStatus | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getDashboard().catch(() => null),
      getNetworkStatus().catch(() => null),
    ]).then(([dashData, netData]) => {
      if (dashData) setData(dashData);
      if (netData) setNetwork(netData);
      setLoading(false);
    });
  }, []);

  const stats = data?.stats;
  const recentTx = data?.recent_transactions || [];

  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">Overview of your AI agent spending activity</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <StatCard
          label="Total Agents"
          value={loading ? '...' : String(stats?.total_agents ?? 0)}
          icon={<Bot className="h-5 w-5" />}
          trend={stats?.total_agents ? `${stats.total_agents} registered` : 'No agents registered'}
          accentColor="#FF5550"
        />
        <StatCard
          label="Active Budgets"
          value={loading ? '...' : String(stats?.active_budgets ?? 0)}
          icon={<Wallet className="h-5 w-5" />}
          trend={stats?.active_budgets ? `${stats.active_budgets} configured` : 'No budgets created'}
          accentColor="#3b82f6"
        />
        <StatCard
          label="Total Spent"
          value={loading ? '...' : `$${(stats?.total_spent ?? 0).toFixed(2)}`}
          icon={<ArrowLeftRight className="h-5 w-5" />}
          trend={stats?.total_spent ? 'Across all agents' : 'No transactions yet'}
          accentColor="#10b981"
        />
        <StatCard
          label="Transactions"
          value={loading ? '...' : String(stats?.total_transactions ?? 0)}
          icon={<Clock className="h-5 w-5" />}
          trend={stats?.total_transactions ? 'Total recorded' : 'No activity recorded'}
          accentColor="#f59e0b"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        <Card hover onClick={() => navigate('/app/agents')}>
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-[#FF5550]/10 border border-[#FF5550]/15 p-3">
              <Plus className="h-5 w-5 text-[#FF5550]" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-medium text-gray-900">Add Agent</h3>
              <p className="text-xs text-gray-500 mt-0.5">Register a new AI agent</p>
            </div>
            <ArrowRight className="h-4 w-4 text-gray-400 shrink-0" />
          </div>
        </Card>

        <Card hover onClick={() => navigate('/app/budgets')}>
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-blue-500/10 border border-blue-500/15 p-3">
              <Wallet className="h-5 w-5 text-blue-500" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-medium text-gray-900">Create Budget</h3>
              <p className="text-xs text-gray-500 mt-0.5">Set spending limits</p>
            </div>
            <ArrowRight className="h-4 w-4 text-gray-400 shrink-0" />
          </div>
        </Card>

        <Card hover onClick={() => navigate('/app/transactions')}>
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/15 p-3">
              <ArrowLeftRight className="h-5 w-5 text-emerald-500" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-medium text-gray-900">View Transactions</h3>
              <p className="text-xs text-gray-500 mt-0.5">Audit trail & ledger</p>
            </div>
            <ArrowRight className="h-4 w-4 text-gray-400 shrink-0" />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-gray-400" />
              <h3 className="text-sm font-medium text-gray-900">Recent Activity</h3>
            </div>
            <Button variant="ghost" className="text-xs px-3 py-1.5" onClick={() => navigate('/app/transactions')}>
              View All
            </Button>
          </div>
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-5 w-5 text-gray-400 animate-spin" />
            </div>
          ) : recentTx.length === 0 ? (
            <EmptyState
              icon={<Clock className="h-6 w-6" />}
              title="No recent activity"
              description="Transaction history will appear here once your agents start making payments."
            />
          ) : (
            <div className="space-y-2">
              {recentTx.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between rounded-xl bg-gray-50 border border-gray-200 px-4 py-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex flex-col min-w-0">
                      <span className="text-sm font-medium text-gray-900 truncate">{tx.agent_name}</span>
                      <span className="text-xs text-gray-400">{new Date(tx.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1.5">
                      <ChainLogo chain={tx.chain} size={16} />
                      <Badge label={tx.chain} variant={tx.chain === 'tempo' ? 'active' : 'verified'} />
                    </span>
                    <span className="text-sm font-semibold text-gray-900">${Number(tx.amount).toFixed(2)}</span>
                    <Badge
                      label={tx.status}
                      variant={tx.status === 'completed' ? 'active' : tx.status === 'failed' ? 'error' : 'warning'}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-gray-400" />
              <h3 className="text-sm font-medium text-gray-900">Network Status</h3>
            </div>
            {network && (
              <Badge
                label={network.tempo && network.solana ? 'Operational' : 'Degraded'}
                variant={network.tempo && network.solana ? 'active' : 'warning'}
                dot
              />
            )}
          </div>
          <div className="space-y-2.5">
            <div className="flex items-center justify-between rounded-xl bg-gray-50 border border-gray-200 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <ChainLogo chain="tempo" size={18} />
                <span className="text-sm text-gray-600">Tempo Network</span>
              </div>
              <Badge label={network?.tempo !== false ? 'Connected' : 'Down'} variant={network?.tempo !== false ? 'active' : 'error'} />
            </div>
            <div className="flex items-center justify-between rounded-xl bg-gray-50 border border-gray-200 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <ChainLogo chain="solana" size={18} />
                <span className="text-sm text-gray-600">Solana Network</span>
              </div>
              <Badge label={network?.solana !== false ? 'Connected' : 'Down'} variant={network?.solana !== false ? 'active' : 'error'} />
            </div>
            <div className="flex items-center justify-between rounded-xl bg-gray-50 border border-gray-200 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="h-2 w-2 rounded-full bg-emerald-500" />
                <span className="text-sm text-gray-600">Fee Sponsorship</span>
              </div>
              <Badge label="Active" variant="active" />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
