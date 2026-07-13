import { useEffect } from 'react';
import { FlaskConical } from 'lucide-react';
import { useLedgerStore } from '@/store/useLedgerStore';
import { BlockCard } from '@/components/blockchain/BlockCard';
import { MiningPanel } from '@/components/blockchain/MiningPanel';

export default function LedgerPage() {
  const { chain, init, tamperBlock, validateChain } = useLedgerStore();

  useEffect(() => {
    init();
  }, [init]);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-1">
        <MiningPanel />

        <div className="panel p-5">
          <div className="mb-2 flex items-center gap-2">
            <FlaskConical className="h-4 w-4 text-signal-coral" />
            <h3 className="font-display text-sm font-semibold text-white">
              변조 시뮬레이션 (교육용)
            </h3>
          </div>
          <p className="mb-3 text-xs text-mist-300">
            체인 중간 블록의 데이터를 강제로 바꿔본 뒤 무결성 검증을 실행하면, 해시 불일치로
            변조가 즉시 탐지되는 과정을 확인할 수 있습니다.
          </p>
          <button
            onClick={() => {
              if (chain.length > 1) {
                tamperBlock(1);
                validateChain();
              }
            }}
            disabled={chain.length <= 1}
            className="w-full rounded-lg border border-signal-coral/40 px-3 py-2 text-xs font-medium text-signal-coral transition hover:bg-signal-coral/10 disabled:cursor-not-allowed disabled:opacity-30"
          >
            블록 #1 데이터 변조 후 검증
          </button>
        </div>
      </div>

      <div className="lg:col-span-2">
        <h3 className="mb-4 font-display text-base font-semibold text-white">
          전체 체인 ({chain.length}개 블록)
        </h3>
        <div className="max-h-[70vh] overflow-y-auto pr-1">
          {[...chain].reverse().map((block, i) => (
            <BlockCard key={block.hash} block={block} isLast={i === 0} />
          ))}
        </div>
      </div>
    </div>
  );
}
