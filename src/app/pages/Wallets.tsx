import { useState, useEffect, useCallback } from 'react';
import {
  Wallet,
  Plus,
  Copy,
  Check,
  Trash2,
  Eye,
  EyeOff,
  AlertTriangle,
  Loader2,
  X,
  KeyRound,
  Clock,
  Shield,
} from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import Badge from '../components/Badge';
import EmptyState from '../components/EmptyState';
import { getWallets, createWallet, deleteWallet, type WalletData } from '../../lib/api';

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function truncateAddress(addr: string, startChars = 6, endChars = 4): string {
  if (addr.length <= startChars + endChars + 3) return addr;
  return `${addr.slice(0, startChars)}...${addr.slice(-endChars)}`;
}

export default function Wallets() {
  const [wallets, setWallets] = useState<WalletData[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [chain, setChain] = useState<'solana' | 'tempo'>('solana');
  const [label, setLabel] = useState('');
  const [creating, setCreating] = useState(false);
  const [newPrivateKey, setNewPrivateKey] = useState('');
  const [newAddress, setNewAddress] = useState('');
  const [newChain, setNewChain] = useState<'solana' | 'tempo'>('solana');
  const [showKey, setShowKey] = useState(false);
  const [keySaved, setKeySaved] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);

  const loadWallets = useCallback(async () => {
    try {
      const data = await getWallets();
      setWallets(data);
    } catch (err: unknown) {
      console.error('Failed to load wallets:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadWallets(); }, [loadWallets]);

  const handleCopy = async (text: string, id: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const openCreateModal = () => {
    setChain('solana');
    setLabel('');
    setError('');
    setShowCreateModal(true);
  };

  const handleCreate = async () => {
    setCreating(true);
    setError('');
    try {
      const result = await createWallet(chain, label || undefined);
      if (!result.privateKey) {
        setError('Wallet created but private key was not returned. Contact support.');
        return;
      }
      setNewPrivateKey(result.privateKey);
      setNewAddress(result.wallet.address);
      setNewChain(chain);
      setShowCreateModal(false);
      setShowKeyModal(true);
      setLabel('');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to create wallet');
    } finally {
      setCreating(false);
    }
  };

  const handleKeyModalClose = async () => {
    if (!keySaved) return;
    setShowKeyModal(false);
    setNewPrivateKey('');
    setNewAddress('');
    setKeySaved(false);
    setShowKey(false);
    await loadWallets();
  };

  const handleDelete = async (id: number) => {
    if (deleteConfirm !== id) {
      setDeleteConfirm(id);
      setTimeout(() => setDeleteConfirm(null), 3000);
      return;
    }
    try {
      await deleteWallet(id);
      setDeleteConfirm(null);
      await loadWallets();
    } catch (err: unknown) {
      console.error('Failed to delete wallet:', err);
    }
  };

  const solanaCount = wallets.filter(w => w.chain === 'solana').length;
  const tempoCount = wallets.filter(w => w.chain === 'tempo').length;

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">Wallets</h1>
          <p className="mt-1 text-sm text-gray-500">Generate and manage blockchain wallets for your AI agents</p>
        </div>
        <Button
          variant="primary"
          icon={<Plus className="h-4 w-4" />}
          onClick={openCreateModal}
        >
          Generate Wallet
        </Button>
      </div>

      {wallets.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <Card>
            <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Total Wallets</p>
            <p className="text-xl font-semibold text-gray-900">{wallets.length}</p>
          </Card>
          <Card>
            <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Solana</p>
            <div className="flex items-center gap-2">
              <p className="text-xl font-semibold text-gray-900">{solanaCount}</p>
              {solanaCount > 0 && <Badge label="SOL" variant="verified" />}
            </div>
          </Card>
          <Card className="col-span-2 sm:col-span-1">
            <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Tempo</p>
            <div className="flex items-center gap-2">
              <p className="text-xl font-semibold text-gray-900">{tempoCount}</p>
              {tempoCount > 0 && <Badge label="EVM" variant="active" />}
            </div>
          </Card>
        </div>
      )}

      {loading ? (
        <Card>
          <div className="flex items-center justify-center py-16">
            <Loader2 className="h-6 w-6 text-gray-400 animate-spin" />
          </div>
        </Card>
      ) : wallets.length === 0 ? (
        <Card>
          <EmptyState
            icon={<Wallet className="h-7 w-7" />}
            title="No wallets yet"
            description="Generate a Solana or Tempo wallet to start managing on-chain spending for your AI agents. Private keys are encrypted and stored securely."
            actionLabel="Generate Wallet"
            onAction={openCreateModal}
          />
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {wallets.map((w) => (
            <Card key={w.id} className="group">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0 flex-1">
                  <div className={`shrink-0 rounded-xl p-2.5 ${
                    w.chain === 'solana'
                      ? 'bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200/60'
                      : 'bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200/60'
                  }`}>
                    <Wallet className={`h-5 w-5 ${w.chain === 'solana' ? 'text-blue-600' : 'text-emerald-600'}`} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-semibold text-gray-900 truncate">{w.label}</span>
                      <Badge
                        label={w.chain === 'solana' ? 'Solana' : 'Tempo'}
                        variant={w.chain === 'solana' ? 'verified' : 'active'}
                      />
                    </div>
                    <div className="flex items-center gap-1.5 mt-1.5">
                      <span className="text-xs font-mono text-gray-500 sm:hidden">{truncateAddress(w.address, 8, 6)}</span>
                      <span className="text-xs font-mono text-gray-500 hidden sm:inline">{truncateAddress(w.address, 12, 8)}</span>
                      <button
                        onClick={() => handleCopy(w.address, `addr-${w.id}`)}
                        className="shrink-0 rounded-md p-0.5 text-gray-300 hover:text-gray-600 transition-colors"
                        title="Copy address"
                      >
                        {copied === `addr-${w.id}` ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                      </button>
                    </div>
                    <div className="flex items-center gap-1 mt-2 text-gray-400">
                      <Clock className="h-3 w-3" />
                      <span className="text-[11px]">{formatDate(w.created_at)}</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => handleDelete(w.id)}
                  className={`shrink-0 rounded-lg p-2 transition-all ${
                    deleteConfirm === w.id
                      ? 'bg-red-100 text-red-600 border border-red-200'
                      : 'text-gray-300 hover:text-red-500 hover:bg-red-50 sm:opacity-0 sm:group-hover:opacity-100'
                  }`}
                  title={deleteConfirm === w.id ? 'Click again to confirm' : 'Delete wallet'}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {showCreateModal && (
        <>
          <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm transition-opacity" onClick={() => setShowCreateModal(false)} />
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
            <div className="w-full sm:max-w-md bg-white rounded-t-2xl sm:rounded-2xl border border-gray-200 shadow-xl max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-gray-200 sticky top-0 bg-white rounded-t-2xl z-10">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-[#FF5550]/10 p-2">
                    <KeyRound className="h-5 w-5 text-[#FF5550]" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">Generate Wallet</h2>
                    <p className="text-xs text-gray-500">Create a new blockchain wallet</p>
                  </div>
                </div>
                <button onClick={() => setShowCreateModal(false)} className="rounded-lg p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="px-5 sm:px-6 py-5 space-y-5">
                {error && (
                  <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-600">{error}</div>
                )}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2.5">Select Chain</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setChain('solana')}
                      className={`relative rounded-xl border-2 px-4 py-4 text-left transition-all ${
                        chain === 'solana'
                          ? 'border-blue-400 bg-blue-50/50 shadow-sm'
                          : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div className={`rounded-lg p-1.5 ${chain === 'solana' ? 'bg-blue-100' : 'bg-gray-100'}`}>
                          <Wallet className={`h-4 w-4 ${chain === 'solana' ? 'text-blue-600' : 'text-gray-400'}`} />
                        </div>
                        <div>
                          <p className={`text-sm font-semibold ${chain === 'solana' ? 'text-blue-900' : 'text-gray-700'}`}>Solana</p>
                          <p className="text-[11px] text-gray-500">Ed25519 keypair</p>
                        </div>
                      </div>
                      {chain === 'solana' && (
                        <div className="absolute top-2.5 right-2.5">
                          <Check className="h-4 w-4 text-blue-500" />
                        </div>
                      )}
                    </button>
                    <button
                      onClick={() => setChain('tempo')}
                      className={`relative rounded-xl border-2 px-4 py-4 text-left transition-all ${
                        chain === 'tempo'
                          ? 'border-emerald-400 bg-emerald-50/50 shadow-sm'
                          : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div className={`rounded-lg p-1.5 ${chain === 'tempo' ? 'bg-emerald-100' : 'bg-gray-100'}`}>
                          <Wallet className={`h-4 w-4 ${chain === 'tempo' ? 'text-emerald-600' : 'text-gray-400'}`} />
                        </div>
                        <div>
                          <p className={`text-sm font-semibold ${chain === 'tempo' ? 'text-emerald-900' : 'text-gray-700'}`}>Tempo</p>
                          <p className="text-[11px] text-gray-500">EVM secp256k1</p>
                        </div>
                      </div>
                      {chain === 'tempo' && (
                        <div className="absolute top-2.5 right-2.5">
                          <Check className="h-4 w-4 text-emerald-500" />
                        </div>
                      )}
                    </button>
                  </div>
                </div>
                <Input
                  label="Wallet Label (optional)"
                  placeholder={chain === 'solana' ? 'e.g. Agent Payment Wallet' : 'e.g. Tempo Agent Wallet'}
                  value={label}
                  onChange={(e) => setLabel(e.target.value)}
                />
                <div className={`rounded-xl border px-4 py-3.5 ${
                  chain === 'solana'
                    ? 'border-blue-200 bg-blue-50/70'
                    : 'border-emerald-200 bg-emerald-50/70'
                }`}>
                  <div className="flex items-start gap-2.5">
                    <Shield className={`h-4 w-4 mt-0.5 shrink-0 ${chain === 'solana' ? 'text-blue-600' : 'text-emerald-600'}`} />
                    <div>
                      <p className={`text-xs font-medium ${chain === 'solana' ? 'text-blue-800' : 'text-emerald-800'}`}>
                        Secure Keypair Generation
                      </p>
                      <p className={`text-[11px] mt-0.5 leading-relaxed ${chain === 'solana' ? 'text-blue-600' : 'text-emerald-600'}`}>
                        {chain === 'solana'
                          ? 'A new Ed25519 keypair will be generated. The private key (bs58) will be shown once for you to save. You can import it into Phantom or any Solana wallet.'
                          : 'A new secp256k1 keypair will be generated. The private key (hex) will be shown once for you to save. You can import it into MetaMask or any EVM wallet.'
                        }
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex gap-3 px-5 sm:px-6 py-4 border-t border-gray-200 sticky bottom-0 bg-white rounded-b-2xl">
                <Button variant="secondary" className="flex-1" onClick={() => setShowCreateModal(false)}>
                  Cancel
                </Button>
                <Button
                  variant="primary"
                  className="flex-1"
                  onClick={handleCreate}
                  disabled={creating}
                >
                  {creating ? (
                    <span className="flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span className="hidden sm:inline">Generating...</span>
                    </span>
                  ) : (
                    'Generate Wallet'
                  )}
                </Button>
              </div>
            </div>
          </div>
        </>
      )}

      {showKeyModal && (
        <>
          <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm" />
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
            <div className="w-full sm:max-w-lg bg-white rounded-t-2xl sm:rounded-2xl border border-gray-200 shadow-2xl max-h-[95vh] overflow-y-auto">
              <div className="flex items-center gap-3 px-5 sm:px-6 py-4 border-b border-gray-200 sticky top-0 bg-white rounded-t-2xl z-10">
                <div className="rounded-xl bg-amber-50 border border-amber-200 p-2.5">
                  <AlertTriangle className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">Save Your Private Key</h2>
                  <p className="text-xs text-gray-500">This will only be shown once — save it now</p>
                </div>
              </div>
              <div className="px-5 sm:px-6 py-5 space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {newChain === 'solana' ? 'Solana Address' : 'Tempo Address (EVM)'}
                    </label>
                    <Badge
                      label={newChain === 'solana' ? 'Solana' : 'Tempo'}
                      variant={newChain === 'solana' ? 'verified' : 'active'}
                    />
                  </div>
                  <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-3 sm:px-4 py-3">
                    <span className="text-[11px] sm:text-xs font-mono text-gray-700 break-all flex-1 leading-relaxed">{newAddress}</span>
                    <button
                      onClick={() => handleCopy(newAddress, 'new-addr')}
                      className="shrink-0 rounded-lg p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-200/50 transition-colors"
                      title="Copy address"
                    >
                      {copied === 'new-addr' ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
                    Private Key ({newChain === 'solana' ? 'bs58' : 'hex'})
                  </label>
                  <div className="rounded-xl border border-amber-200 bg-amber-50/80 overflow-hidden">
                    <div className="flex items-center justify-between px-3 sm:px-4 py-2.5 border-b border-amber-200/60 bg-amber-100/40">
                      <button
                        onClick={() => setShowKey(!showKey)}
                        className="flex items-center gap-1.5 text-xs text-amber-800 hover:text-amber-900 font-medium transition-colors"
                      >
                        {showKey ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                        {showKey ? 'Hide Key' : 'Reveal Key'}
                      </button>
                      <button
                        onClick={() => handleCopy(newPrivateKey, 'new-key')}
                        className="flex items-center gap-1.5 text-xs text-amber-800 hover:text-amber-900 font-medium rounded-lg px-2.5 py-1 hover:bg-amber-200/50 transition-all"
                      >
                        {copied === 'new-key' ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                        {copied === 'new-key' ? 'Copied!' : 'Copy Key'}
                      </button>
                    </div>
                    <div className="px-3 sm:px-4 py-3">
                      {showKey ? (
                        <p className="text-[11px] sm:text-xs font-mono text-amber-900 break-all leading-relaxed select-all">{newPrivateKey}</p>
                      ) : (
                        <p className="text-[11px] sm:text-xs font-mono text-amber-400 tracking-[0.15em]">{'*'.repeat(48)}...</p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-red-200 bg-red-50/80 px-4 py-3.5">
                  <div className="flex items-start gap-2.5">
                    <Shield className="h-4 w-4 text-red-500 mt-0.5 shrink-0" />
                    <p className="text-xs text-red-700 leading-relaxed">
                      {newChain === 'solana'
                        ? 'This private key grants full control of this wallet. Never share it. You can import it into Phantom or any Solana-compatible wallet. GateForge stores an encrypted copy for agent transaction signing.'
                        : 'This private key grants full control of this wallet. Never share it. You can import it into MetaMask or any EVM-compatible wallet. GateForge stores an encrypted copy for agent transaction signing.'
                      }
                    </p>
                  </div>
                </div>

                <label className="flex items-center gap-3 cursor-pointer rounded-xl border border-gray-200 px-4 py-3.5 hover:bg-gray-50 transition-colors active:bg-gray-100">
                  <input
                    type="checkbox"
                    checked={keySaved}
                    onChange={(e) => setKeySaved(e.target.checked)}
                    className="h-4.5 w-4.5 rounded border-gray-300 text-[#FF5550] focus:ring-[#FF5550]/20"
                  />
                  <span className="text-sm text-gray-700 select-none">I have saved my private key securely</span>
                </label>
              </div>
              <div className="px-5 sm:px-6 py-4 border-t border-gray-200 sticky bottom-0 bg-white rounded-b-2xl">
                <Button
                  variant="primary"
                  fullWidth
                  onClick={handleKeyModalClose}
                  disabled={!keySaved}
                >
                  Done — Close & Continue
                </Button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
