import { useLedgerStore } from '@/store/useLedgerStore';
import { ShieldCheck, ShieldAlert, Loader2 } from 'lucide-react';

const TITLES: Record<string, { title: string; subtitle: string }> = {
  '/': { title: '대시보드', subtitle: '해운 물류 원장 현황 한눈에 보기' },
  '/ledger': { title: '블록체인 원장', subtitle: 'Hash · Proof-of-Work 기반 무결성 검증' },
  '/transactions': { title: '화물 거래 관리', subtitle: '선하증권 · 화물 문서를 체인에 기록' },
  '/cer-trading': { title: '탄소배출권(CER) 거래', subtitle: '스마트컨트랙트 기반 자동 모니터링' },
  '/governance': { title: '공개 원장 조회', subtitle: '정보 비대칭 해소를 위한 전체 공개' },
};

export function Header({ path }: { path: string }) {
  const { chain, isMining, lastValidation } = useLedgerStore();
  const meta = TITLES[path] ?? TITLES['/'];

  return (
    <header className="flex items-center justify-between border-b border-white/5 bg-abyss-950/70 px-6 py-4 backdrop-blur">
      <div>
        <h1 className="font-display text-xl font-semibold text-white">{meta.title}</h1>
        <p className="text-sm text-mist-300">{meta.subtitle}</p>
      </div>

      <div className="flex items-center gap-4 text-sm">
        {isMining && (
          <span className="flex items-center gap-1.5 text-signal-amber">
            <Loader2 className="h-4 w-4 animate-spin" /> 채굴 중…
          </span>
        )}
        {lastValidation && (
          <span
            className={
              lastValidation.valid
                ? 'flex items-center gap-1.5 text-signal-teal'
                : 'flex items-center gap-1.5 text-signal-coral'
            }
          >
            {lastValidation.valid ? (
              <ShieldCheck className="h-4 w-4" />
            ) : (
              <ShieldAlert className="h-4 w-4" />
            )}
            {lastValidation.valid ? '체인 무결성 정상' : '무결성 훼손 감지'}
          </span>
        )}
        <div className="rounded-full border border-white/10 bg-abyss-800 px-3 py-1 text-mist-200">
          블록 <span className="font-mono text-brass-400">{chain.length}</span>개
        </div>
      </div>
    </header>
  );
}
