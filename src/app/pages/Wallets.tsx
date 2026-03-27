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
} from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import Badge from '../components/Badge';
import EmptyState from '../components/EmptyState';
import { getWallets, createWallet, deleteWallet, type WalletData } from '../../lib/api';

export default function Wallets() {
  const [wallets, setWallets] = useState<WalletData[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [chain, setChain] = useState<'solana' | 'tempo'>('solana');
  const [label, setLabel] = useState('');
  const [tempoAddress, setTempoAddress] = useState('');
  const [creating, setCreating] = useState(false);
  const [newPrivateKey, setNewPrivateKey] = useState('');
  const [newAddress, setNewAddress] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [keySaved, setKeySaved] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [error, setError] = useState('');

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

  const handleCreate = async () => {
    setCreating(true);
    setError('');
    try {
      if (chain === 'solana') {
        const result = await createWallet('solana', label || undefined);
        setNewPrivateKey(result.privateKey || '');
        setNewAddress(result.wallet.address);
        setShowCreateModal(false);
        setShowKeyModal(true);
      } else {
        if (!tempoAddress.trim()) { setError('Address is required for Tempo wallets'); setCreating(false); return; }
        await createWallet('tempo', label || undefined, tempoAddress.trim());
        setShowCreateModal(false);
        await loadWallets();
      }
      setLabel('');
      setTempoAddress('');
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
    try {
      await deleteWallet(id);
      await loadWallets();
    } catch (err: unknown) {
      console.error('Failed to delete wallet:', err);
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">Wallets</h1>
          <p className="mt-1 text-sm text-gray-500">Manage blockchain wallets for your agents</p>
        </div>
        <Button
          variant="primary"
          icon={<Plus className="h-4 w-4" />}
          onClick={() => setShowCreateModal(true)}
        >
          <span className="hidden sm:inline">Add Wallet</span>
          <span className="sm:hidden">Add</span>
        </Button>
      </div>

      {loading ? (
        <Card>
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-5 w-5 text-gray-400 animate-spin" />
          </div>
        </Card>
      ) : wallets.length === 0 ? (
        <Card>
          <EmptyState
            icon={<Wallet className="h-7 w-7" />}
            title="No wallets added"
            description="Create a Solana wallet or connect a Tempo wallet to start managing agent spending on-chain."
            actionLabel="Add Wallet"
            onAction={() => setShowCreateModal(true)}
          />
        </Card>
      ) : (
        <div className="space-y-3">
          {wallets.map((w) => (
            <Card key={w.id}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`rounded-xl p-2.5 ${w.chain === 'solana' ? 'bg-blue-50 border border-blue-200' : 'bg-emerald-50 border border-emerald-200'}`}>
                    <Wallet className={`h-5 w-5 ${w.chain === 'solana' ? 'text-blue-600' : 'text-emerald-600'}`} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-gray-900">{w.label}</span>
                      <Badge label={w.chain === 'solana' ? 'Solana' : 'Tempo'} variant={w.chain === 'solana' ? 'verified' : 'active'} />
                    </div>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="text-xs font-mono text-gray-400 truncate max-w-[240px]">{w.address}</span>
                      <button
                        onClick={() => handleCopy(w.address, `addr-${w.id}`)}
                        className="text-gray-300 hover:text-gray-500 transition-colors"
                      >
                        {copied === `addr-${w.id}` ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                      </button>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => handleDelete(w.id)}
                  className="rounded-lg p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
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
          <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm" onClick={() => setShowCreateModal(false)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-white rounded-2xl border border-gray-200 shadow-xl">
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Add Wallet</h2>
                <button onClick={() => setShowCreateModal(false)} className="rounded-lg p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="px-6 py-5 space-y-4">
                {error && (
                  <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-2 text-sm text-red-600">{error}</div>
                )}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Chain</label>
                  <div className="flex gap-2">
                    {(['solana', 'tempo'] as const).map((c) => (
                      <button
                        key={c}
                        onClick={() => setChain(c)}
                        className={`flex-1 rounded-xl border px-4 py-3 text-sm font-medium transition-colors ${
                          chain === c
                            ? 'border-[#FF5550]/30 bg-[#FF5550]/5 text-[#FF5550]'
                            : 'border-gray-200 bg-white text-gray-500 hover:bg-gray-50'
                        }`}
                      >
                        {c === 'solana' ? 'Solana' : 'Tempo'}
                      </button>
                    ))}
                  </div>
                </div>
                <Input
                  label="Label (optional)"
                  placeholder={chain === 'solana' ? 'e.g. Agent Trading Wallet' : 'e.g. My Tempo Wallet'}
                  value={label}
                  onChange={(e) => setLabel(e.target.value)}
                />
                {chain === 'solana' ? (
                  <div className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3">
                    <p className="text-xs text-blue-700">A new Solana keypair will be generated. You will be shown the private key once. Save it securely for Phantom wallet import.</p>
                  </div>
                ) : (
                  <Input
                    label="Wallet Address"
                    placeholder="0x..."
                    value={tempoAddress}
                    onChange={(e) => setTempoAddress(e.target.value)}
                  />
                )}
              </div>
              <div className="flex gap-3 px-6 py-4 border-t border-gray-200">
                <Button variant="secondary" className="flex-1" onClick={() => setShowCreateModal(false)}>
                  Cancel
                </Button>
                <Button
                  variant="primary"
                  className="flex-1"
                  onClick={handleCreate}
                  disabled={creating || (chain === 'tempo' && !tempoAddress.trim())}
                >
                  {creating ? <Loader2 className="h-4 w-4 animate-spin" /> : chain === 'solana' ? 'Generate Wallet' : 'Add Wallet'}
                </Button>
              </div>
            </div>
          </div>
        </>
      )}

      {showKeyModal && (
        <>
          <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm" />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="w-full max-w-lg bg-white rounded-2xl border border-gray-200 shadow-xl">
              <div className="flex items-center gap-3 px-6 py-4 border-b border-gray-200">
                <div className="rounded-lg bg-amber-50 border border-amber-200 p-2">
                  <AlertTriangle className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">Save Your Private Key</h2>
                  <p className="text-xs text-gray-500">This key will only be shown once</p>
                </div>
              </div>
              <div className="px-6 py-5 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Public Address</label>
                  <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
                    <span className="text-xs font-mono text-gray-600 truncate flex-1">{newAddress}</span>
                    <button onClick={() => handleCopy(newAddress, 'new-addr')} className="text-gray-400 hover:text-gray-600">
                      {copied === 'new-addr' ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Private Key (bs58)</label>
                  <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
                    <div className="flex items-center gap-2 mb-2">
                      <button
                        onClick={() => setShowKey(!showKey)}
                        className="flex items-center gap-1.5 text-xs text-amber-700 hover:text-amber-800 font-medium"
                      >
                        {showKey ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                        {showKey ? 'Hide' : 'Reveal'}
                      </button>
                      <button
                        onClick={() => handleCopy(newPrivateKey, 'new-key')}
                        className="flex items-center gap-1.5 text-xs text-amber-700 hover:text-amber-800 font-medium"
                      >
                        {copied === 'new-key' ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                        {copied === 'new-key' ? 'Copied!' : 'Copy'}
                      </button>
                    </div>
                    {showKey ? (
                      <p className="text-xs font-mono text-amber-900 break-all leading-relaxed">{newPrivateKey}</p>
                    ) : (
                      <p className="text-xs font-mono text-amber-400 tracking-widest">{'*'.repeat(44)}...</p>
                    )}
                  </div>
                </div>
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3">
                  <p className="text-xs text-red-700 leading-relaxed">
                    This private key grants full control of this wallet. Never share it. You can import it into Phantom or any Solana wallet. GateForge stores an encrypted copy on the server for agent transaction signing.
                  </p>
                </div>
                <label className="flex items-center gap-3 cursor-pointer rounded-xl border border-gray-200 px-4 py-3 hover:bg-gray-50 transition-colors">
                  <input
                    type="checkbox"
                    checked={keySaved}
                    onChange={(e) => setKeySaved(e.target.checked)}
                    className="h-4 w-4 rounded border-gray-300 text-[#FF5550] focus:ring-[#FF5550]/20"
                  />
                  <span className="text-sm text-gray-700">I have saved my private key securely</span>
                </label>
              </div>
              <div className="px-6 py-4 border-t border-gray-200">
                <Button
                  variant="primary"
                  fullWidth
                  onClick={handleKeyModalClose}
                  disabled={!keySaved}
                >
                  Done
                </Button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
