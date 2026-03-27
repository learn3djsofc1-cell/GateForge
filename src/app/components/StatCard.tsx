import { type ReactNode } from 'react';
import Card from './Card';

interface StatCardProps {
  label: string;
  value: string | number;
  icon: ReactNode;
  trend?: string;
  accentColor?: string;
}

export default function StatCard({ label, value, icon, trend, accentColor }: StatCardProps) {
  return (
    <Card hover>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-medium text-gray-500 uppercase tracking-wider">{label}</p>
          <p className="mt-2 text-xl sm:text-3xl font-bold text-gray-900 tracking-tight truncate">{value}</p>
          {trend && (
            <p className="mt-1.5 text-xs text-gray-400 truncate">{trend}</p>
          )}
        </div>
        <div
          className="rounded-xl p-2 sm:p-2.5 shrink-0"
          style={{
            backgroundColor: accentColor ? `${accentColor}15` : '#f5f5f5',
            border: `1px solid ${accentColor ? `${accentColor}30` : '#e5e5e5'}`,
            color: accentColor || '#6b7280',
          }}
        >
          {icon}
        </div>
      </div>
    </Card>
  );
}
