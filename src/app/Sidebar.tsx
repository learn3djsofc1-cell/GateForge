import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Bot,
  ArrowLeftRight,
  Wallet,
  KeyRound,
  Settings,
  ChevronLeft,
  ChevronRight,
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

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={twMerge(
        'hidden lg:flex flex-col h-screen border-r border-gray-200 bg-white transition-all duration-300',
        collapsed ? 'w-[72px]' : 'w-[240px]'
      )}
    >
      <div className={twMerge(
        'flex items-center h-16 border-b border-gray-200 px-4',
        collapsed ? 'justify-center' : 'gap-2.5'
      )}>
        <img src={logoSrc} alt="GateForge" className="h-7 w-7 object-contain rounded-sm shrink-0" />
        {!collapsed && (
          <span className="text-gray-900 font-bold tracking-widest text-xs uppercase">GateForge</span>
        )}
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              twMerge(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200',
                collapsed && 'justify-center px-2',
                isActive
                  ? 'bg-[#FF5550]/10 text-[#FF5550] border border-[#FF5550]/15'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50 border border-transparent'
              )
            }
          >
            <Icon className="h-[18px] w-[18px] shrink-0" />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="px-3 pb-4">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex items-center justify-center w-full rounded-xl border border-gray-200 py-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>
    </aside>
  );
}
