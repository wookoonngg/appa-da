import type { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  label: string;
  value: string;
  hint?: string;
  icon: LucideIcon;
  accent?: 'teal' | 'amber' | 'coral';
}

const ACCENT_MAP = {
  teal: 'text-signal-teal bg-signal-teal/10',
  amber: 'text-brass-400 bg-brass-500/10',
  coral: 'text-signal-coral bg-signal-coral/10',
};

export function StatsCard({ label, value, hint, icon: Icon, accent = 'teal' }: StatsCardProps) {
  return (
    <div className="panel animate-rise p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs uppercase tracking-wider text-mist-300">{label}</p>
          <p className="mt-2 font-display text-3xl font-semibold text-white">{value}</p>
          {hint && <p className="mt-1 text-xs text-mist-300">{hint}</p>}
        </div>
        <div className={`rounded-lg p-2.5 ${ACCENT_MAP[accent]}`}>
          <Icon className="h-5 w-5" strokeWidth={1.75} />
        </div>
      </div>
    </div>
  );
}
