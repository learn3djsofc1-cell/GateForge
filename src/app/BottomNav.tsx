import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Bot,
  ArrowLeftRight,
  Wallet,
  Settings,
} from 'lucide-react';
import { twMerge } from 'tailwind-merge';

const navItems = [
  { to: '/app', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/app/agents', icon: Bot, label: 'Agents' },
  { to: '/app/transactions', icon: ArrowLeftRight, label: 'Transactions' },
  { to: '/app/budgets', icon: Wallet, label: 'Budgets' },
  { to: '/app/settings', icon: Settings, label: 'Settings' },
];

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-gray-200 bg-white/95 backdrop-blur-xl safe-area-bottom lg:hidden">
      <div className="mx-auto flex max-w-lg items-center justify-around px-2 py-1.5 sm:max-w-2xl">
        {navItems.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              twMerge(
                'flex flex-col items-center gap-0.5 rounded-xl px-2 py-1.5 sm:px-4 sm:py-2 text-center transition-all duration-200 min-w-0',
                isActive
                  ? 'text-[#FF5550]'
                  : 'text-gray-400 hover:text-gray-600'
              )
            }
          >
            {({ isActive }) => (
              <>
                <div className="relative">
                  <Icon className="h-5 w-5 sm:h-[22px] sm:w-[22px]" />
                  {isActive && (
                    <div className="absolute -top-1 left-1/2 -translate-x-1/2 h-0.5 w-4 rounded-full bg-[#FF5550]" />
                  )}
                </div>
                <span className="text-[10px] sm:text-xs font-medium leading-tight truncate max-w-full">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
