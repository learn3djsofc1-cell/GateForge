import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Bot,
  ArrowLeftRight,
  Wallet,
  KeyRound,
  Settings,
  X,
} from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import logoSrc from '../assets/logo.png';

const navItems = [
  { to: '/app', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/app/agents', icon: Bot, label: 'Agents' },
  { to: '/app/transactions', icon: ArrowLeftRight, label: 'Transactions' },
  { to: '/app/budgets', icon: Wallet, label: 'Budgets' },
  { to: '/app/wallets', icon: KeyRound, label: 'Wallets' },
  { to: '/app/settings', icon: Settings, label: 'Settings' },
];

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
}

export default function MobileNav({ open, onClose }: MobileNavProps) {
  if (!open) return null;

  return (
    <>
      <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm lg:hidden" onClick={onClose} />
      <div className="fixed inset-y-0 left-0 z-50 w-[280px] bg-white border-r border-gray-200 lg:hidden flex flex-col">
        <div className="flex items-center justify-between h-16 border-b border-gray-200 px-4">
          <div className="flex items-center gap-2.5">
            <img src={logoSrc} alt="GateForge" className="h-7 w-7 object-contain rounded-sm" />
            <span className="text-gray-900 font-bold tracking-widest text-xs uppercase">GateForge</span>
          </div>
          <button onClick={onClose} className="rounded-lg p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map(({ to, icon: Icon, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                twMerge(
                  'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200',
                  isActive
                    ? 'bg-[#FF5550]/10 text-[#FF5550] border border-[#FF5550]/15'
                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50 border border-transparent'
                )
              }
            >
              <Icon className="h-[18px] w-[18px] shrink-0" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </>
  );
}
