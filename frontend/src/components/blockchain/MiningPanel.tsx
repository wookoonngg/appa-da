import { Hammer, ShieldCheck, AlertTriangle } from 'lucide-react';
import { useLedgerStore } from '@/store/useLedgerStore';

export function MiningPanel() {
  const { pendingEntries, isMining, miningAttempts, minePendingBlock, validateChain, lastValidation } =
    useLedgerStore();

  return (
    <div className="panel p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-display text-base font-semibold text-white">채굴 대기열 (Mempool)</h3>
        <span className="rounded-full bg-abyss-800 px-2.5 py-1 text-xs text-mist-300">
          {pendingEntries.length}건 대기
        </span>
      </div>

      {pendingEntries.length === 0 ? (
        <p className="mb-4 text-sm text-mist-300">
          대기 중인 거래가 없습니다. 화물 거래나 CER 거래를 등록하면 여기에 표시됩니다.
        </p>
      ) : (
        <ul className="mb-4 max-h-40 space-y-1.5 overflow-y-auto text-xs text-mist-200">
          {pendingEntries.map((e) => (
            <li key={e.id} className="rounded-md bg-abyss-900/70 px-2.5 py-1.5">
              {'billOfLadingNo' in e ? `화물 · ${e.billOfLadingNo}` : `CER · ${e.company} (${e.type})`}
            </li>
          ))}
        </ul>
      )}

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => minePendingBlock()}
          disabled={pendingEntries.length === 0 || isMining}
          className="flex items-center gap-2 rounded-lg bg-brass-500 px-4 py-2 text-sm font-medium text-abyss-950 transition hover:bg-brass-400 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Hammer className="h-4 w-4" />
          {isMining ? `채굴 중… (${miningAttempts.toLocaleString()}회 시도)` : '새 블록 채굴하기'}
        </button>

        <button
          onClick={() => validateChain()}
          className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm font-medium text-mist-200 transition hover:bg-white/5"
        >
          <ShieldCheck className="h-4 w-4" /> 체인 무결성 검증
        </button>
      </div>

      {lastValidation && !lastValidation.valid && (
        <p className="mt-3 flex items-center gap-1.5 text-xs text-signal-coral">
          <AlertTriangle className="h-3.5 w-3.5" />
          {lastValidation.reason} (블록 #{lastValidation.brokenAtIndex})
        </p>
      )}
    </div>
  );
}
