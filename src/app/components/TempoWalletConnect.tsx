import { useState, useEffect } from 'react';
import { useAccount, useConnect, useDisconnect, useSwitchChain, useBalance } from 'wagmi';
import { Wallet, LogOut, AlertTriangle, Loader2, Copy, Check, ChevronDown } from 'lucide-react';
import { tempo } from '../../lib/wagmi';

interface TempoWalletConnectProps {
  onConnected?: (address: string) => void;
  onDisconnected?: () => void;
  compact?: boolean;
}

export default function TempoWalletConnect({ onConnected, onDisconnected, compact = false }: TempoWalletConnectProps) {
  const { address, isConnected, chain } = useAccount();
  const { connect, connectors, isPending } = useConnect();
  const { disconnect } = useDisconnect();
  const { switchChain } = useSwitchChain();
  const { data: balanceData } = useBalance({ address, chainId: tempo.id });

  const [showConnectors, setShowConnectors] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const [prevAddress, setPrevAddress] = useState<string | undefined>(undefined);

  const isWrongChain = isConnected && chain?.id !== tempo.id;

  useEffect(() => {
    if (isConnected && address && address !== prevAddress) {
      setPrevAddress(address);
      onConnected?.(address);
    }
    if (!isConnected && prevAddress) {
      setPrevAddress(undefined);
      onDisconnected?.();
    }
  }, [isConnected, address, prevAddress, onConnected, onDisconnected]);

  const handleCopy = async () => {
    if (!address) return;
    await navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const truncatedAddress = address ? `${address.slice(0, 6)}...${address.slice(-4)}` : '';

  if (isWrongChain) {
    return (
      <button
        onClick={() => switchChain({ chainId: tempo.id })}
        className="flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-sm font-medium text-amber-700 hover:bg-amber-100 transition-colors"
      >
        <AlertTriangle className="h-4 w-4" />
        Switch to Tempo
      </button>
    );
  }

  if (isConnected && address) {
    if (compact) {
      return (
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="flex items-center gap-1.5 rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1.5 hover:bg-emerald-100 transition-colors"
          >
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span className="text-[11px] font-medium text-gray-700 font-mono">{truncatedAddress}</span>
            <ChevronDown className="h-3 w-3 text-gray-400" />
          </button>
          {showMenu && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowMenu(false)} />
              <div className="absolute right-0 top-full mt-1.5 z-50 w-56 rounded-xl border border-gray-200 bg-white shadow-lg">
                <div className="px-3 py-2.5 border-b border-gray-100">
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider">Connected to Tempo</p>
                  <p className="text-xs font-mono text-gray-600 mt-0.5">{truncatedAddress}</p>
                  {balanceData && (
                    <p className="text-xs text-gray-500 mt-0.5">{parseFloat(balanceData.formatted).toFixed(4)} {balanceData.symbol}</p>
                  )}
                </div>
                <div className="p-1">
                  <button
                    onClick={() => { handleCopy(); }}
                    className="w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs text-gray-600 hover:bg-gray-50 transition-colors"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? 'Copied!' : 'Copy Address'}
                  </button>
                  <button
                    onClick={() => { disconnect(); setShowMenu(false); }}
                    className="w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Disconnect
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      );
    }

    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-emerald-100 border border-emerald-200 p-2">
              <Wallet className="h-4 w-4 text-emerald-600" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">Tempo Wallet Connected</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-xs font-mono text-gray-500">{truncatedAddress}</span>
                <button onClick={handleCopy} className="text-gray-400 hover:text-gray-600">
                  {copied ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                </button>
              </div>
            </div>
          </div>
          <button
            onClick={() => disconnect()}
            className="rounded-lg p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
        {balanceData && (
          <div className="mt-2 rounded-lg bg-white/60 border border-emerald-100 px-3 py-2">
            <p className="text-[10px] text-gray-400 uppercase tracking-wider">Balance</p>
            <p className="text-sm font-semibold text-gray-900">{parseFloat(balanceData.formatted).toFixed(4)} {balanceData.symbol}</p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative">
      <button
        onClick={() => setShowConnectors(!showConnectors)}
        disabled={isPending}
        className={compact
          ? 'flex items-center gap-1.5 rounded-lg bg-gray-50 border border-gray-200 px-2.5 py-1.5 hover:bg-gray-100 transition-colors'
          : 'w-full flex items-center justify-center gap-2 rounded-xl border border-[#FF5550]/30 bg-[#FF5550]/5 px-4 py-3 text-sm font-medium text-[#FF5550] hover:bg-[#FF5550]/10 transition-colors'
        }
      >
        {isPending ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <>
            <Wallet className={compact ? 'h-3.5 w-3.5 text-gray-400' : 'h-4 w-4'} />
            <span className={compact ? 'text-[11px] font-medium text-gray-500' : ''}>{compact ? 'Connect' : 'Connect Tempo Wallet'}</span>
          </>
        )}
      </button>

      {showConnectors && !isPending && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setShowConnectors(false)} />
          <div className={`absolute z-50 ${compact ? 'right-0 top-full mt-1.5' : 'left-0 right-0 top-full mt-2'} rounded-xl border border-gray-200 bg-white shadow-lg`}>
            <div className="p-1.5">
              {connectors.map((connector) => (
                <button
                  key={connector.uid}
                  onClick={() => {
                    connect({ connector, chainId: tempo.id });
                    setShowConnectors(false);
                  }}
                  className="w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <div className="h-8 w-8 rounded-lg bg-gray-100 border border-gray-200 flex items-center justify-center">
                    <Wallet className="h-4 w-4 text-gray-500" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-medium text-gray-900">{connector.name}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
