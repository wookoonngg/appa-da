import { useEffect } from 'react';
import { Globe2 } from 'lucide-react';
import { useLedgerStore } from '@/store/useLedgerStore';
import { shortHash, formatDateTime } from '@/utils/format';

export default function GovernancePage() {
  const { chain, init } = useLedgerStore();

  useEffect(() => {
    init();
  }, [init]);

  const rows = chain.flatMap((block) =>
    block.entries.map((entry) => ({ block, entry })),
  );

  return (
    <div className="space-y-6">
      <div className="panel flex items-start gap-3 p-5">
        <Globe2 className="mt-0.5 h-5 w-5 shrink-0 text-brass-400" />
        <p className="text-sm leading-relaxed text-mist-200">
          모든 확정 거래는 이 공개 원장(Public Ledger)에서 누구나 조회할 수 있습니다.
          선사·화주·항만·규제기관이 동일한 정보를 실시간으로 공유함으로써, 개발도상국과
          선진국 간 <span className="text-brass-400">정보 비대칭(Information Asymmetry)</span>
          문제를 완화하는 것이 이 원장의 목표입니다.
        </p>
      </div>

      <div className="panel overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-abyss-800/60 text-xs uppercase tracking-wider text-mist-300">
            <tr>
              <th className="px-4 py-3">블록</th>
              <th className="px-4 py-3">유형</th>
              <th className="px-4 py-3">요약</th>
              <th className="px-4 py-3">블록 해시</th>
              <th className="px-4 py-3">기록 시각</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {rows.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-mist-300">
                  아직 공개된 거래가 없습니다. 거래를 등록하고 블록을 채굴해보세요.
                </td>
              </tr>
            )}
            {rows.map(({ block, entry }) => (
              <tr key={entry.id} className="hover:bg-white/[0.03]">
                <td className="px-4 py-3 font-mono text-brass-400">#{block.index}</td>
                <td className="px-4 py-3 text-mist-200">
                  {'billOfLadingNo' in entry ? '화물(B/L)' : 'CER 거래'}
                </td>
                <td className="px-4 py-3 text-mist-200">
                  {'billOfLadingNo' in entry
                    ? `${entry.shipper} → ${entry.consignee} · ${entry.cargoDescription}`
                    : `${entry.company} · ${entry.type === 'BUY' ? '매수' : '매도'} ${entry.cerAmount} tCO₂e`}
                </td>
                <td className="px-4 py-3 font-mono text-xs text-mist-300">
                  {shortHash(block.hash, 6)}
                </td>
                <td className="px-4 py-3 text-mist-300">{formatDateTime(entry.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
