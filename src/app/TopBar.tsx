import { Link } from 'react-router-dom';
import { Menu, Wallet } from 'lucide-react';
import logoSrc from '../assets/logo.png';
import Badge from './components/Badge';

interface TopBarProps {
  onMenuToggle?: () => void;
}

export default function TopBar({ onMenuToggle }: TopBarProps) {
  return (
    <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-gray-200 bg-white/80 backdrop-blur-xl px-4 lg:px-6">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuToggle}
          className="lg:hidden rounded-lg p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors"
        >
          <Menu className="h-5 w-5" />
        </button>
        <Link to="/" className="flex items-center gap-2.5 lg:hidden">
          <img src={logoSrc} alt="GateForge" className="h-6 w-6 object-contain rounded-sm" />
          <span className="text-gray-900 font-bold tracking-widest text-xs uppercase">GateForge</span>
        </Link>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <Badge label="Tempo" variant="active" dot />
        <Badge label="Solana" variant="verified" dot />
        <div className="hidden sm:flex items-center gap-1.5 rounded-lg bg-gray-50 border border-gray-200 px-2.5 py-1.5">
          <Wallet className="h-3.5 w-3.5 text-gray-400" />
          <span className="text-[11px] text-gray-500 font-medium">No wallet connected</span>
        </div>
      </div>
    </header>
  );
}
