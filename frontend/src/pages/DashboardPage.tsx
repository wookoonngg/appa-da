import { useEffect } from 'react';
import { Blocks, Package, Leaf, ShieldCheck } from 'lucide-react';
import { useLedgerStore } from '@/store/useLedgerStore';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { MiningPanel } from '@/components/blockchain/MiningPanel';
import { BlockCard } from '@/components/blockchain/BlockCard';

export default function DashboardPage() {
  const { chain, pendingEntries, init } = useLedgerStore();

  useEffect(() => {
    init();
  }, [init]);

  const cargoCount = chain.flatMap((b) => b.entries).filter((e) => 'billOfLadingNo' in e).length;
  const cerCount = chain.flatMap((b) => b.entries).filter((e) => 'cerAmount' in e).length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard label="전체 블록 수" value={String(chain.length)} icon={Blocks} accent="amber" />
        <StatsCard label="확정 화물 거래" value={String(cargoCount)} icon={Package} accent="teal" />
        <StatsCard label="확정 CER 거래" value={String(cerCount)} icon={Leaf} accent="teal" />
        <StatsCard
          label="채굴 대기열"
          value={String(pendingEntries.length)}
          hint="다음 블록에 포함될 거래"
          icon={ShieldCheck}
          accent="coral"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <MiningPanel />
        </div>
        <div className="lg:col-span-2">
          <h3 className="mb-4 font-display text-base font-semibold text-white">최근 블록</h3>
          <div className="max-h-[520px] overflow-y-auto pr-1">
            {[...chain]
              .slice(-3)
              .reverse()
              .map((block, i) => (
                <BlockCard key={block.hash} block={block} isLast={i === 0} />
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
