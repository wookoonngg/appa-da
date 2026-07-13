import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Blocks, FileText, Leaf, ShieldCheck, Compass } from 'lucide-react';
import clsx from 'clsx';

const NAV_ITEMS = [
  { to: '/', label: '대시보드', icon: LayoutDashboard, end: true },
  { to: '/ledger', label: '블록체인 원장', icon: Blocks },
  { to: '/transactions', label: '화물 거래 (E)', icon: FileText },
  { to: '/cer-trading', label: '탄소배출권 거래 (S)', icon: Leaf },
  { to: '/governance', label: '공개 원장 조회 (G)', icon: ShieldCheck },
];

export function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-white/5 bg-abyss-900/60 px-4 py-6 lg:flex">
      <div className="mb-8 flex items-center gap-2 px-2">
        <Compass className="h-7 w-7 text-brass-500" strokeWidth={1.5} />
        <div>
          <p className="font-display text-lg font-semibold leading-none text-white">APPA-DA</p>
          <p className="mt-1 text-[11px] uppercase tracking-widest text-mist-300">
            Maritime Ledger
          </p>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-1">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              clsx(
                'group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors',
                isActive
                  ? 'bg-brass-500/10 text-brass-400'
                  : 'text-mist-300 hover:bg-white/5 hover:text-white',
              )
            }
          >
            <Icon className="h-4 w-4" strokeWidth={1.75} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-6 rounded-lg border border-white/5 bg-abyss-800/60 p-3 text-xs leading-relaxed text-mist-300">
        <p className="mb-1 font-medium text-brass-400">나침반이 가리키는 곳</p>
        <p>Safe · Secure · Efficient → Sustainability</p>
      </div>
    </aside>
  );
}
