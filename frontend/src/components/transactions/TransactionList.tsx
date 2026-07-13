import { useLedgerStore } from '@/store/useLedgerStore';
import type { CargoTransaction } from '@/types/blockchain';
import { formatDateTime } from '@/utils/format';
import { Package } from 'lucide-react';

function isCargo(e: unknown): e is CargoTransaction {
  return typeof e === 'object' && e !== null && 'billOfLadingNo' in e;
}

export function TransactionList() {
  const { chain, pendingEntries } = useLedgerStore();

  const confirmed = chain.flatMap((b) => b.entries.filter(isCargo));
  const pending = pendingEntries.filter(isCargo);
  const all = [...pending, ...confirmed].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );

  if (all.length === 0) {
    return (
      <div className="panel flex flex-col items-center justify-center gap-2 p-10 text-center text-mist-300">
        <Package className="h-8 w-8 opacity-40" />
        <p className="text-sm">등록된 화물 거래가 없습니다. 좌측 폼에서 B/L을 등록해보세요.</p>
      </div>
    );
  }

  return (
    <div className="panel overflow-hidden">
      <table className="w-full text-left text-sm">
        <thead className="bg-abyss-800/60 text-xs uppercase tracking-wider text-mist-300">
          <tr>
            <th className="px-4 py-3">B/L 번호</th>
            <th className="px-4 py-3">경로</th>
            <th className="px-4 py-3">화물</th>
            <th className="px-4 py-3">상태</th>
            <th className="px-4 py-3">등록 시각</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {all.map((tx) => {
            const isPending = pending.includes(tx);
            return (
              <tr key={tx.id} className="hover:bg-white/[0.03]">
                <td className="px-4 py-3 font-mono text-brass-400">{tx.billOfLadingNo}</td>
                <td className="px-4 py-3 text-mist-200">
                  {tx.originPort || '—'} → {tx.destinationPort || '—'}
                </td>
                <td className="px-4 py-3 text-mist-200">
                  {tx.cargoDescription || '—'} ({tx.weightTon}톤)
                </td>
                <td className="px-4 py-3">
                  <span
                    className={
                      isPending
                        ? 'rounded-full bg-signal-amber/10 px-2 py-0.5 text-xs text-signal-amber'
                        : 'rounded-full bg-signal-teal/10 px-2 py-0.5 text-xs text-signal-teal'
                    }
                  >
                    {isPending ? '대기 중 (미채굴)' : '체인 기록 완료'}
                  </span>
                </td>
                <td className="px-4 py-3 text-mist-300">{formatDateTime(tx.createdAt)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
